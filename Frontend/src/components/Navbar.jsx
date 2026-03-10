import { Link } from 'react-router-dom';

function NavBar(){
     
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
                        <li className="nav-item  mx-lg-4">
                            <Link to="/bookofday" className="nav-link">Book of the Day</Link>
                        </li>
                        <li className="nav-item  mx-lg-4">
                            <Link to="/explore" className="nav-link">Explore</Link>
                        </li>
                        <li className="nav-item  mx-lg-4">
                            <a className="nav-link" href="#">Shop</a>
                        </li>
                        <li className="nav-item  mx-lg-4">
                            <a className="nav-link" href="#">Sell your book</a>
                        </li>
                        <li className="nav-item  mx-lg-4">
                            <Link to="/cart" className="nav-link"><i className="bi bi-cart"></i></Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default NavBar