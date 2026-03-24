import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const notify = () => toast.success("Added to cart");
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
                buttonName,
                viweDetail,
                removeCartBtn,
                addToCartBtn,
                count,
                setProducts,
                products,
                available,
                show,
                stock
              }) {
                
      const navigate = useNavigate();
      
      function addToCart(data){
        notify()
        axios.post(`${import.meta.env.VITE_BASE_URL}/user/cart`,
            data,
            {
            headers:{
              Authorization:ACCESS_TOKEN
            }
          })
            .then((resposne)=>{
              console.log(resposne);
            })
            .catch((err)=>{
              console.log(err)
            })
        }

      const removedPath = filePath.split('http://localhost:3000').pop()

      function removeCart(id){
        notifyRemove()
        filterfunction(id,setProducts,products)
        axios.delete(`http://localhost:3000/api/v1/user/cart/${id.bookId}`,{
          headers:{
            Authorization:ACCESS_TOKEN
          }
        })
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
          {price && <h5 className="card-title fw-bold">${price}</h5>}
          {show && available ? <p className='text-success'>In stock - {stock}</p> :  <p className='text-danger'>out of stock</p>}
          <p className="card-text fw-bold">{bookName}</p>
          {count && <p>count : {count}</p> }
          <p>{descrption}</p>
            {
              addToCartBtn &&   
                <button className="btn btn-primary"
                  onClick={()=>addToCart({bookId,bookName,price,filePath:removedPath,descrption,count:1})}
                >
                  <i className="bi bi-cart" /> {buttonName}
                </button>
            }
            {
              removeCartBtn &&
                <button className="btn btn-danger"
                  onClick={()=>removeCart({bookId})}
                >
                  <i className="bi bi-trash3" /> {buttonName}
                </button>
            }
            {
              viweDetail && 
              <button className="btn btn-primary"
                  onClick={()=>getProduct(bookId)}
                 > {buttonName}
                </button>
            }
        </div>
      </div>
    </>
  );
}

export default Card;
