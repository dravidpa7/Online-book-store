import NavBar from "../components/Navbar"
import Card from "../components/Card"
import PageNotFound from "../ErrorPage/PageNotFound";
import useFetchAllData from "../customHook/useFetchAllData";
import { instance } from "../config/axios.config";
import { toast } from "react-toastify";

const notify = () => toast.success("Payment completed");

function Cart(){
    const _END_POINT = '/user/cart'
    const fetchProduct = useFetchAllData(_END_POINT);    
    console.log("🚀 ~ Cart ~ fetchProduct:", fetchProduct)

    let Shipping = 100
    let calculate = 0 
    fetchProduct.map((product)=>{
        calculate = calculate + product.price * product.count
    })
    let Total = calculate + Shipping
    const userRole = localStorage.getItem('role')

    function handlePay(){
        instance.post('http://localhost:3000/api/v1/user/order')
        .then((response)=>{
            notify()
            console.log(response); 
        })
        .catch((err) => {
            console.info("Error creating post",err.message);
        });
    }

    return (userRole=='buyer' || userRole=='seller' || userRole =='admin' )?(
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
                            filePath={import.meta.env.VITE_FETCH_IMAGE+product.filePath}
                            descrption={product.descrption}
                            removeCartBtn = {true}
                            buttonName=" Remove "
                            count={product.count}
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
                                <td colSpan="2"><button className="btn btn-primary w-75 text-center" onClick={handlePay} >Pay</button></td> 
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    ):<PageNotFound/>
}
export default Cart