import NavBar from "../components/Navbar"
import Card from "../components/Card"
import { useCart } from "../context/CartContext";
import PageNotFound from "../ErrorPage/PageNotFound";

function Cart(){
    const seletedProducts = useCart()
    const fetchProduct = seletedProducts.cart
    console.log("🚀 ~ Cart ~ fetchProduct:", fetchProduct)

    let Shipping = 100
    let calculate = 0 
    fetchProduct.map((product)=>{
        calculate = calculate + product.price
    })
    let Total = calculate + Shipping
    const userRole = localStorage.getItem('role')

    return (userRole=='buyer')?(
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
                            bookId={product.bookId}
                            bookName={product.bookName}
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
    ):<PageNotFound/>
}
export default Cart