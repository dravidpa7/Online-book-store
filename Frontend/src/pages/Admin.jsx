import NavBar from "../components/Navbar"
import { OrderCard } from "../components/OrderCard"
import { instance } from "../config/axios.config"
import { useState, useEffect } from "react"
import { UserCard } from "../components/UserCard"
import { ProductCard } from "../components/ProductCard"

export const AdminPanel = () =>{

    const [orders, setOrders] = useState([]);
    const [users,setUsers] = useState([])
    const [activeTab, setActivetab] = useState('orders')
    const [products,setProducts] = useState([])

    function handleTabs(value){
        setActivetab(value)
    }   

    async function fetchData() {
        
        instance.get(`${import.meta.env.VITE_BASE_URL}/admin/order`)
                .then((response)=>{
                    setOrders(response.data);
                })
                .catch((err) => {
                    console.info("Error creating post",err.message);
                });

        instance.get(`${import.meta.env.VITE_BASE_URL}/admin/users`)
            .then((response)=>{
                setUsers(response.data);
            })
            .catch((err) => {
                console.info("Error creating post",err.message);
            });
        
            // http://localhost:3000/api/v1/admin/products
        
        instance.get(`${import.meta.env.VITE_BASE_URL}/admin/products`)
            .then((response)=>{
                setProducts(response.data);
            })
            .catch((err) => {
                console.info("Error creating post",err.message);
            });
                
    }

     useEffect(() => {  
        fetchData()
        }
    , [])

        
    return (
        
        <>
            <NavBar/>
            <div className="card text-center">
                <div className="card-header">
                    <ul className="nav nav-tabs card-header-tabs">
                    <li className="nav-item">
                        <button className="nav-link" onClick={()=>handleTabs('orders')}>Orders</button>
                    </li>
                    <li className="nav-item">
                        <button className="nav-link" onClick={()=>handleTabs('users')}>Users</button>
                    </li>
                    <li className="nav-item">
                        <button className="nav-link" onClick={()=>handleTabs('products')}>Products</button>
                    </li>
                    </ul>
                </div>
            </div>
            {
                {
                    'orders':<OrderCard orders = {orders}/>,
                    'users':<UserCard users={users}/>,
                    'products':<ProductCard products={products}/>
                }[activeTab]
            }
        </>
    )
}