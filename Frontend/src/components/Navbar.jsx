import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

function NavBar(){
    
    const userRole = localStorage.getItem('role')

    let SELLER_ACCESS = false
    let BUYER_ACCESS = false

    if(userRole=='buyer'){
        BUYER_ACCESS = true
    }

    if(userRole=='seller'){
        SELLER_ACCESS = true
    }
    const navigate = useNavigate();

    function removeToken(){
        localStorage.removeItem('Token')
        localStorage.removeItem('role')
        location.reload()
        navigate('/')
    }
     
    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <a className="navbar-brand" href="#">Book store</a>
                <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navbarText">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse justify-content-end" id="navbarText">
                    <ul className="navbar-nav">
                        <li className="nav-item mx-lg-4">
                            <Link to="/" className="nav-link active">Home</Link>
                        </li>
                        {
                            BUYER_ACCESS?<li className="nav-item  mx-lg-4">
                            <Link to="/bookofday" className="nav-link">Book of the Day</Link>
                            </li>:''
                        }
                        <li className="nav-item  mx-lg-4">
                            <Link to="/explore" className="nav-link">Explore</Link>
                        </li>
                        {
                            BUYER_ACCESS ?
                            <li className="nav-item  mx-lg-4">
                            <Link  to="/personalization" className="nav-link" >Personalization</Link>
                            </li>:''
                        }
                        {
                            SELLER_ACCESS? <li className="nav-item  mx-lg-4">
                            <Link to='/sellbook' className="nav-link">Sell your book</Link>
                            </li>:''    
                        }
                        {
                            BUYER_ACCESS ?<li className="nav-item  mx-lg-4">
                            <Link to="/cart" className="nav-link"><i className="bi bi-cart"></i></Link>
                            </li>:''
                        }
                        {
                            userRole ?<li className="nav-item  mx-lg-4">
                            <Link to='/' onClick={removeToken} className="nav-link"><i className="bi bi-box-arrow-right"></i></Link>
                            </li>:''
                        }
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default NavBar