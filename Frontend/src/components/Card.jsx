import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import instance from '../config/axios.config';

const notifyRemove = () => toast.success("Removed from cart");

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
                category,
                addToCart,
                display=true,
                deleteBook,
                sellerActions,
                setUpdateStockCount,
                updateStockfunc,
                updateStockCount
              }) {
                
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
          {show && <p className='badge text-center bg-primary text-white '>category : {category}</p>}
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
                 > Viwe Details
                </button>
            }
            {
              sellerActions &&
                <div className='d-flex '>
                  <button className="btn btn-danger m-1"
                    onClick={()=>deleteBook(bookId)}> Remove product
                  </button>
                  <button className="btn btn-primary m-1"
                  data-bs-toggle="modal" 
                  data-bs-target="#deleteOrder"
                  > update stock </button>
                </div>
            }
        </div>
      </div>
      <div className="modal fade " id="deleteOrder"  tabIndex="-1">
            <div className="modal-dialog position-absolute top-50 start-50 translate-middle">
                <div className="modal-content">
                <div className="modal-header">
                    <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                    <input type="number" onChange={(e)=>{
                      if(e.target.value > 0){
                        setUpdateStockCount({bookId:bookId, updateCount:Number(e.target.value)})
                      }
                    }
                    }/>
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" className="btn btn-primary" data-bs-dismiss="modal" 
                    onClick={()=>{
                      updateStockfunc(updateStockCount)
                      setUpdateStockCount({
                        bookId:"",
                        updateCount:0
                      })
                    }}>save</button>
                </div>
                </div>
            </div>
        </div>

    </>
  );
}

export default Card;
