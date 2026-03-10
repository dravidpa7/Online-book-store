import Herosection from "../components/HeroSection"
import NavBar from "../components/Navbar"
import Card from "../components/Card"
import sectionImg from '../assets/about.png'
import Footer from "../components/Footer"

function Home(){

    return (
        <>
            <NavBar/>
            <Herosection/>
            <div className="section">
                <h1 className="text-center my-5">Best Seller Books</h1>

                <div className="row d-flex justify-content-center gap-4">
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName=" Add to cart"
                        condition={true}
                        />
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName=" Add to cart"
                        condition={true}
                        />
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName=" Add to cart"
                        condition={true}
                        />
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName=" Add to cart"
                        condition={true}
                        />
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName=" Add to cart"
                        condition={true}
                        />

                </div>
            </div>
            <section className="row m-5 d-flex justify-content-center  ">
                <div className="col-12 col-md-4 row-sm m-2">
                    <img src={sectionImg} className="w-100 object-cover my-2" alt="" />
                </div>
                <div className="col-12 col-md-4 m-4 d-flex justify-content-center flex-column"> 
                    <h3 className="fw-bold">
                        Find Your favorite <span>Book here!</span>
                    </h3>
                    <p>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quo ad non reprehenderit. Reiciendis 
                        illo iusto incidunt distinctio exercitationem officiis dicta dolores dolorem ea! Non saepe, 
                        voluptatum cupiditate beatae in dolore!
                    </p>
                    <div className="row ">
                        <div className="col">
                            <h4 className="fw-bold">800+</h4>
                            <p>Booking list</p>
                        </div> 
                        <div className="col">
                            <h4 className="fw-bold">800+</h4>
                            <p>Register user</p>
                        </div> 
                        <div className="col">
                            <h4 className="fw-bold">800+</h4>  
                            <p>Block sold</p> 
                        </div> 
                        <button className="btn bg-primary text-white">Explore now</button>
                    </div>
                </div>
            </section>

            <Footer/>
        </>
    )
}

export default Home