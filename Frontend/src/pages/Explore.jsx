import NavBar from "../components/Navbar"
import bookImg from '../assets/Book.png'
import Card from "../components/Card"
import Footer from "../components/Footer"

function Explore(){

    return(
        <>
            <div style={{"backgroundColor":"#E9D5FF"}}>
                <NavBar/>
                <div className="row d-flex justify-content-center align-items-center text-center">
                    <div className="col my-5">
                        <h2>Find Your Favorite — 1200+ Books Available</h2>
                    </div>
                    <div className="col">
                        <img src={bookImg} alt="" />
                    </div>
                </div>
            </div>
            <div className="section">
                <h1 className="text-center my-5">Best Seller Books</h1>

                <div className="row d-flex justify-content-center gap-4">
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName=" Add to cart"
                        condition= {true}
                        />
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName=" Add to cart"
                        condition= {true}
                        />
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName=" Add to cart"
                        condition= {true}
                        />
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName=" Add to cart"
                        condition= {true}
                        />
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName=" Add to cart"
                        condition= {true}
                        />

                </div>
            </div>
            <div className="section">
                <h1 className="text-center my-5">Top Seller Books</h1>

                <div className="row d-flex justify-content-center gap-4">
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName=" Add to cart"
                        condition= {true}
                        />
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName=" Add to cart"
                        condition= {true}
                        />
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName=" Add to cart"
                        condition= {true}
                        />
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName=" Add to cart"
                        condition= {true}
                        />
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName=" Add to cart"
                        condition= {true}
                        />
                </div>
            </div>
            <Footer></Footer>
        </>
    )
}

export default Explore