import { Outlet,Navigate } from "react-router-dom";

const ProtectedRoutes = () =>{
    const user = localStorage.getItem('Token')
    return user ? <Outlet/> : <Navigate to = "/"/>
}

const SellerRoutes = () =>{
    const userRole =localStorage.getItem('role')
    if(userRole === 'seller' || userRole === 'admin'){
        return <Outlet/> 
    }
    else{   
        <Navigate to='/'/>
    }
}

const AdminRoutes = () =>{
    const userRole =localStorage.getItem('role')
    return userRole === 'admin' ? <Outlet/> : <Navigate to = "/"/>

}

export  {ProtectedRoutes,SellerRoutes,AdminRoutes}