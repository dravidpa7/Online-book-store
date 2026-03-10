import NavBar from "../components/Navbar"
import Card from "../components/Card"

function Cart(){

    return(
        <>
            <NavBar/>
            <div className="mx-5 my-3">
                <h3 className="fw-bold">Your cart</h3>
                <p>5 items</p>
            </div>
            <div className="row">
                <div className="col-12 col-md-7">
                     <div className="row d-flex justify-content-center gap-4">
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName= " Remove "
                        condition= {false}
                        />
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName= " Remove "
                        condition= {false}
                        />
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName= " Remove "
                        condition= {false}
                        />
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName= " Remove "
                        condition= {false}
                        />
                    <Card
                        title= "Book title"
                        price="775"
                        descrption="Some quick example text to build on the card title and make up the bulk of the card’s content."
                        buttonName= " Remove "
                        condition= {false}
                        />

                </div>
                </div>  
                <div className="col-12 col-md-3 m-5">
                    <h3>Order summary</h3>
                    <table className="table">
                        <thead>
                            <tr>
                                <th scope="col">Name</th>
                                <th scope="col">Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Sub total</td>
                                <td className="fw-bold">$ 123.1</td>
                            </tr>
                            <tr>
                                <td>Shipping</td>
                                <td className="fw-bold">$ 123.1</td>
                            </tr>
                            <tr>
                                <td className="fw-bold display-h4">Total</td>
                                <td className="fw-bold">$ 123.1</td>
                            </tr>
                            <tr>
                                <td colSpan="2"><button className="btn btn-primary w-75 text-center">Pay</button></td> 
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}

export default Cart