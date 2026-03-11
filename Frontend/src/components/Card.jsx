import { Link } from "react-router-dom";

function Card(prop) {
  return (
    <>
      <div className="card " style={{ width: "15rem" }}>
        <img
          src={prop.img}
          className="my-2 mx-1 rounded-3"
          alt="..."
          height={200}
          width={200}
        />
        <div className="card-body">
          <h5 className="card-title fw-bold">${prop.price}</h5>
          <p className="card-text fw-bold">{prop.title}</p>
          <p>{prop.descrption}</p>
          {prop.access ? (
            <button
              href="#"
              className={prop.condition ? "btn btn-primary" : "btn btn-danger"}
            >
              {prop.condition ? (
                <i className="bi bi-cart"></i>
              ) : (
                <i className="bi bi-trash3"></i>
              )}
              {prop.buttonName}
            </button>
          ) : (
            ""
          )}
        </div>
        <p>{prop.condition}</p>
      </div>
    </>
  );
}

export default Card;
