import img from '../assets/HeroSectionImg.png'

function Card(prop){
    

    return(
        <>
            <div className="card " style={{"width":"15rem"}}>
                <img  src={img} className="my-2" alt="..."/>
                <div className="card-body">
                    <h5 className="card-title fw-bold">${prop.price}</h5>
                    <p className="card-text">{prop.title}</p>
                    <p >{prop.descrption}</p>
                    <a href="#"  className={prop.condition ? "btn btn-primary":"btn btn-danger"}>
                        {prop.condition?
                        <i className="bi bi-cart"></i>
                        : <i className="bi bi-trash3"></i>}
                        {prop.buttonName}</a>
                </div>
                <p>{prop.condition}</p>
            </div>
        </>
    )
}

export default Card