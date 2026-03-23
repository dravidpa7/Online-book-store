import NavBar from "../components/Navbar"
import PageNotFound from "../ErrorPage/PageNotFound"

function Personalization(){
    const userRole = localStorage.getItem('role')
    return (userRole=='buyer'|| userRole=='seller')?(
        <>
            <NavBar/>
            <h1>Personalization</h1>
        </>
    ):<PageNotFound/>
}

export default Personalization