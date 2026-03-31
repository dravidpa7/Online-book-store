import NavBar from "../components/Navbar"
import bookOfTheDay from "../assets/HeroSectionImg.png"
import PageNotFound from "../ErrorPage/PageNotFound"

function Bookofday(){
    const userRole = localStorage.getItem('role')
    return (userRole=='buyer' || userRole == 'seller' || userRole == 'admin')?(
        <>
            <NavBar/>
            <div className="row m-5">
                <div className='row d-flex justify-content-center shadow-lg align-content-center flex-wrap py-5 bg-body-tertiary rounded-5'> 
                    <div className='col-5 m-4 position-relative '>
                        <p className='display-3 fw-bold'>Book of the <span className='text-primary'>Day</span></p>
                        <p className="blockquote">When I look back to where I come from, I realize it is for a good reason that God changed my life.</p>
                        <button className='text-white bg-primary btn my-3 display-4'>Add to cart</button>
                    </div>
                    <div className='col d-flex justify-content-center align-content-center col-5'>
                        <img src={bookOfTheDay} alt="image" />
                    </div>    
                </div>  
            </div>
        </>
    ):<PageNotFound/>
}

export default Bookofday