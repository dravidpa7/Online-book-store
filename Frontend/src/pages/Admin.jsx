import NavBar from "../components/Navbar"
import { OrderCard } from "../components/OrderCard"
import  instance  from "../config/axios.config"
import { useState, useEffect } from "react"
import { UserCard } from "../components/UserCard"
import { ProductCard } from "../components/ProductCard"

export const AdminPanel = () =>{

    const [orders, setOrders] = useState([]);
    const [users,setUsers] = useState([])
    const [activeTab, setActivetab] = useState('orders')
    const [products,setProducts] = useState([])
    const defaultActive = {
        order: false,
        user: false,
        product: false,
    };
    const [active, setActive] = useState({ ...defaultActive, order: true });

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


    function deleteOrder(orderId){
        instance.delete(`${import.meta.env.VITE_BASE_URL}/admin/order/${orderId}`)
        .then(()=>{
                fetchData()
            })
            .catch((err) => {
                console.info("Error creating post",err.message);
            });
    }

    function updateOrder(data){
        instance.patch(`${import.meta.env.VITE_BASE_URL}/admin/order`,data)
        .then(()=>{
                fetchData()
            })
            .catch((err) => {
                console.info("Error creating post",err.message);
            });
    }

    function updateBoook(data){
        instance.post(`${import.meta.env.VITE_BASE_URL}/admin/products`,data)
        .then(()=>{
                fetchData()
            })
            .catch((err) => {
                console.info("Error creating post",err.message);
            });
    }

    function deleteBook(bookId){
        instance.delete(`${import.meta.env.VITE_BASE_URL}/admin/products/${bookId}`)
        .then(()=>{
                fetchData()
            })
            .catch((err) => {
                console.info("Error creating post",err.message);
            });
    }

    function updateUserDetails(data){
        instance.patch(`${import.meta.env.VITE_BASE_URL}/admin/edituser`,data)
        .then(()=>{
                fetchData()
            })
            .catch((err) => {
                console.info("Error creating post",err.message);
            });
    }

    function deleteUser(userId){
        instance.delete(`${import.meta.env.VITE_BASE_URL}/admin/deleteuser/${userId}`)
        .then(()=>{
                fetchData()
            })
            .catch((err) => {
                console.info("Error creating post",err.message);
            });
    }

    return (
        
        <>
            <NavBar/>
            <div className="card text-center">
                <div className="card-header">
                    <ul className="nav nav-tabs card-header-tabs">
                    <li className="nav-item">
                        <button
                        className={active.order ? "nav-link active" : "nav-link "}
                        onClick={()=>{
                            handleTabs('orders')
                            setActive({ ...defaultActive, order: true })
                        }}>Orders</button>
                    </li>
                    <li className="nav-item">
                        <button 
                        className={active.product ? "nav-link active" : "nav-link "} 
                        onClick={()=>{
                            handleTabs('products')
                            setActive({ ...defaultActive, product: true })
                        }}>Products</button>
                    </li>
                    <li className="nav-item">
                        <button 
                        className={active.user ? "nav-link active" : "nav-link "} 
                        onClick={()=>{
                            handleTabs('users')
                            setActive({ ...defaultActive, user: true })
                            }}>Users</button>
                    </li>
                    </ul>
                </div>
            </div>
            {
                {
                    'orders':<OrderCard orders = {orders} deleteOrder={deleteOrder} updateOrder={updateOrder}/>,
                    'users':<UserCard users={users} updateUserDetails={updateUserDetails} deleteUser={deleteUser}/>,
                    'products':<ProductCard products={products} updateBoook={updateBoook} deleteBook={deleteBook}/>
                }[activeTab]
            }
        </>
    )
}