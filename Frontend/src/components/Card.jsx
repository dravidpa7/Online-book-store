import { useCart } from "../context/CartContext";
// import axios from 'axios';
// import { toast } from 'react-toastify';

function Card({ 
                bookId,
                bookName,
                price,
                img,
                descrption,
                access,
                buttonName,
                condition,
              }) {
  
  const {addToCart,removeCart} = useCart()
      // const notify = () => toast.success("Added to cart");
      // const notifyRemove = () => toast.error("Removed from cart");

  // function addToCart(){
  //   notify()
  //   axios.post('')
  // }

  // function removeCart(){
  //   notifyRemove()
  // }
  
  return (
    <>
      <div className="card " style={{ width: "15rem" }}>
        <img
          src={img}
          className="my-2 mx-1 rounded-3"
          alt="..."
          height={200}
          width={200}
        />
        <div className="card-body">
          {price?(<h5 className="card-title fw-bold">${price}</h5>):('')}
          <p className="card-text fw-bold">{bookName}</p>
          <p>{descrption}</p>
            {
              access?(
                condition?(
                  <button className="btn btn-primary"
                    onClick={()=>addToCart({bookId,bookName,price,img,descrption})}
                  >
                    <i className="bi bi-cart" /> {buttonName}
                  </button>
                ):(
                  <button className="btn btn-danger"
                  onClick={()=>removeCart({bookId,bookName,price,img,descrption})}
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
