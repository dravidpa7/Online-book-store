import NavBar from "../components/Navbar"
import Card from "../components/Card"
// import { useContext } from "react";
// import  {CartContext}  from "../customHook/useCart";
import { useCart } from "../context/CartContext";

function Cart(){
    const seletedProducts = useCart()
    const fetchProduct = seletedProducts.cart

    let Shipping = 100
    let calculate = 0 
    fetchProduct.map((product)=>{
        calculate = calculate + product.price
    })
    let Total = calculate + Shipping

    return(
        <>
            <NavBar/>
            <div className="mx-5 my-3">
                <h3 className="fw-bold">Your cart</h3>
                <p>{fetchProduct.length} items</p>
            </div>
            <div className="row">
                <div className="col-12 col-md-7">
                     <div className="row d-flex justify-content-center gap-4">
            
                    {fetchProduct.length === 0 ? (
                        <p className="p-5">Cart is Empty ...</p>
                    ) : (
                        fetchProduct.map((product) => (
                        <Card
                            key={product.bookId}
                            title={product.bookName}
                            price={product.price}
                            img={product.img}
                            descrption={product.descrption}
                            access={true}
                            buttonName=" Remove "
                            condition={false}
                        />
                        ))
                    )}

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
                                <td className="fw-bold">$ {calculate}</td>
                            </tr>
                            <tr>
                                <td>Shipping</td>
                                <td className="fw-bold">$ {Shipping}</td>
                            </tr>
                            <tr>
                                <td className="fw-bold display-h4">Total</td>
                                <td className="fw-bold">$ {Total}</td>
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