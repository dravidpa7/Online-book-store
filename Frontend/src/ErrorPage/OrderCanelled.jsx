import { useParams } from "react-router";
import NavBar from "../components/Navbar";
import { Link } from 'react-router-dom';


export const OrderCancelled = function(){
    let params = useParams();

    return(
        <>
        <NavBar/>
            <div >
                <h1>Order cancelled : {params.id}</h1>
                <Link to='/order' className="btn btn-success">Go to Orders</Link>
            </div>
        </>
    )
}
