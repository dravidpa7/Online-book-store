function Card({ 
                title,
                price,
                img,
                descrption,
                access,
                buttonName,
                condition,
                setCart}) {
  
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
          <p className="card-text fw-bold">{title}</p>
          <p>{descrption}</p>
          {access ? (
            <button
              href="#"
              className={condition ? "btn btn-primary" : "btn btn-danger"}
              onClick={()=>setCart(prev=>[...prev,{title,price,img,descrption,}])}
            >
              {condition ? (
                <i className="bi bi-cart" ></i>
              ) : (
                <i className="bi bi-trash3"></i>
              )}
              {buttonName}
            </button>) : ("")}
        </div>
        <p>{condition}</p>
      </div>
    </>
  );
}

export default Card;
