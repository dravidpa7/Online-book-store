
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
                            <a className="nav-link active" aria-current="page" href="#">Home</a>
                        </li>
                        <li className="nav-item  mx-lg-4">
                            <a className="nav-link" href="#">Book of the Day</a>
                        </li>
                        <li className="nav-item  mx-lg-4">
                            <a className="nav-link" href="#">Explore</a>
                        </li>
                        <li className="nav-item  mx-lg-4">
                            <a className="nav-link" href="#">Shop</a>
                        </li>
                        <li className="nav-item  mx-lg-4">
                            <a className="nav-link" href="#">Sell your book</a>
                        </li>
                        <li className="nav-item  mx-lg-4">
                            <a className="nav-link" href="#"><i class="bi bi-cart"></i></a>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default NavBar