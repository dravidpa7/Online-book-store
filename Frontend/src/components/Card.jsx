import { useCart } from "../context/CartContext";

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
                    onClick={()=>addToCart({bookId,bookName,price,img,descrption,},console.log("ADDED :",bookId,bookName,price,img,descrption))}
                  >
                    <i className="bi bi-cart" /> {buttonName}
                  </button>
                ):(
                  <button className="btn btn-danger"
                  onClick={()=>removeCart({bookId,bookName,price,img,descrption,},console.log("DELET:",bookId,bookName,price,img,descrption))}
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
