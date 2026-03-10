import img from '../assets/HeroSectionImg.png'

function Card(prop){

    return(
        <>
            <div className="card col-12  col-sm-5 col-md-2" style={{"width":"15rem"}}>
                <img  src={img} className="w-100 object-cover my-2" alt="..."/>
                <div className="card-body">
                    <h5 className="card-title fw-bold">${prop.price}</h5>
                    <p className="card-text">{prop.title}</p>
                    <p >{prop.descrption}</p>
                    <a href="#" className="btn btn-primary"><i className="bi bi-cart"></i> Add to cart</a>
                </div>
            </div>
        </>
    )
}

export default Card