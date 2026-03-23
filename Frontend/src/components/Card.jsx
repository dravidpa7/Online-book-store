import axios from 'axios';
import { toast } from 'react-toastify';

function Card({ 
                bookId,
                bookName,
                price,
                filePath,
                descrption,
                access,
                buttonName,
                condition,
                count
              }) {
        
      const notify = () => toast.success("Added to cart");
      const notifyRemove = () => toast.success("Removed from cart");
      const ACCESS_TOKEN = localStorage.getItem('Token')
      
      function addToCart(data){
        notify()
        axios.post('http://localhost:3000/api/v1/user/cart',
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
        axios.post(`http://localhost:3000/api/v1/user/cart/${id.bookId}`,{},{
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
  
  return (
    <>
      <div className="card " style={{ width: "15rem" }}>
        <img
          src={filePath}
          className="my-2 mx-1 rounded-3"
          alt="..."
          height={200}
          width={200}
        />
        <div className="card-body">
          {price?(<h5 className="card-title fw-bold">${price}</h5>):('')}
          <p className="card-text fw-bold">{bookName}</p>
          {count?<p>count : {count}</p>:''}
          <p>{descrption}</p>
            {
              access?(
                condition?(
                  <button className="btn btn-primary"
                    onClick={()=>addToCart({bookId,bookName,price,filePath:removedPath,descrption,count:1})}
                  >
                    <i className="bi bi-cart" /> {buttonName}
                  </button>
                ):(
                  <button className="btn btn-danger"
                  onClick={()=>removeCart({bookId})}
                  >
                    <i className="bi bi-trash3" /> {buttonName}
                  </button>
                )    
              ):(" ")
            }
        </div>
        <p>{condition}</p>
      </div>
    </>
  );
}

export default Card;
