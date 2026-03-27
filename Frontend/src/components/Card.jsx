import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import instance from '../config/axios.config';

const notifyRemove = () => toast.success("Removed from cart");
const ACCESS_TOKEN = localStorage.getItem('Token')

const filterfunction = (id,setProducts,products) =>{

   function removeID(ele){
    if(id.bookId == ele.bookId){
      return false
    }
    return true
   }

   const result = products.filter(removeID)
   setProducts(result)
}

function Card({ 
                bookId,
                bookName,
                price,
                filePath,
                descrption,
                viweDetail,
                removeCartBtn,
                addToCartBtn,
                count,
                setProducts,
                products,
                available,
                show,
                stock,
                addToCart,
                display=true,
                deleteBook,
                sellerActions
                ,
              }) {
      console.log("🚀 ~ Card ~ show:", show)
                
      const navigate = useNavigate();

      const removedPath = filePath.split('http://localhost:3000').pop()

      function removeCart(id){
        notifyRemove()
        filterfunction(id,setProducts,products)
        instance.delete(`/user/cart/${id.bookId}`)
          .then((resposne)=>{
            console.log(resposne);

          })
          .catch((err)=>{
            console.log(err)
          })
      }
      
      function getProduct(bookId){
        navigate(`/explore/${bookId}`)
      }
      
  return (
    <>
      <div className="card p-3 rounded-3" style={{ width: "15rem" }}>
        <img
          src={filePath}
          className="my-1 mx-1 rounded-3"
          alt="..."
          height={200}
          width={200}
        />
        <div className="card-body">
          {price && <h5 className="card-title fw-bold">{bookName}</h5>}
          {show && (available ? <p className='text-success'>In stock - {stock}</p> :  <p className='text-danger'>out of stock</p>)}
          <p className="card-text fw-bold">${price}</p>
          {count && <p>count : {count}</p> }
          <p>{descrption}</p>
            {
             (addToCartBtn &&   
                <button className="btn btn-primary" disabled={!display}
                  onClick={()=>addToCart({bookId,bookName,price,filePath:removedPath,descrption,count:1})}
                >
                  <i className="bi bi-cart" /> Add to cart
                </button>)
            }
            {
              removeCartBtn &&
                <button className="btn btn-danger"
                  onClick={()=>removeCart({bookId})}
                >
                  <i className="bi bi-trash3" /> Remove Cart
                </button>
            }
            {
              viweDetail && 
              <button className="btn btn-primary"
                  onClick={()=>getProduct(bookId)}
                 > viweDetail
                </button>
            }
            {
              sellerActions &&
                <div className='d-flex '>
                  <button className="btn btn-danger m-1"
                    onClick={()=>deleteBook(bookId)}> Remove product
                  </button>
                  <button className="btn btn-primary m-1"
                  
                  > update stock </button>
                </div>
            }
        </div>
      </div>
    </>
  );
}

export default Card;
