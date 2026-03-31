import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import instance from '../config/axios.config';

function NavBar(){
    
    const userRole = localStorage.getItem('role')
    const ACCESS_TOKEN = localStorage.getItem('Token')
    let ADMIN_ACCESS = false
    let SELLER_ACCESS = false
    const [user, setUser] = useState({
        userId:"",
        name:"",
        mail:"",
        password:"",
        role:"",
        status:"",
    })

    if(userRole=='seller' || userRole=='admin'){
        SELLER_ACCESS = true
    }
    if(userRole=='admin'){
        ADMIN_ACCESS = true
    }
    const navigate = useNavigate();

    function removeToken(){
        instance.post('/user/logout')
            .then((res)=>{
                console.log(res);
                localStorage.removeItem('Token')
                localStorage.removeItem('role')
                navigate('/')
                location.reload()   
            })
            .catch((err) => {
                    console.info("Error creating post",err.message);
                });
    }

    async function fetchData() {
        if (ACCESS_TOKEN) {
            instance.get(`/user/profileinfo`)
                .then((response)=>{
                    setUser(response.data);
                })
                .catch((err) => {
                    console.info("Error creating post",err.message);
                });
        }
    } 
    useEffect(()=>{
        fetchData()
    },[])
     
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
                            ACCESS_TOKEN?<li className="nav-item  mx-lg-4">
                            <Link to="/bookofday" className="nav-link">Book of the Day</Link>
                            </li>:''
                        }
                        <li className="nav-item  mx-lg-4">
                            <Link to="/explore?filter=" className="nav-link">Explore</Link>
                        </li>
                        {/* {
                            ACCESS_TOKEN ?
                            <li className="nav-item  mx-lg-4">
                            <Link  to="/personalization" className="nav-link" >Personalization</Link>
                            </li>:''
                        } */}
                        {
                            SELLER_ACCESS? <li className="nav-item  mx-lg-4">
                            <Link to='/sellbook' className="nav-link">Sell your book</Link>
                            </li>:''    
                        }
                        {
                            ADMIN_ACCESS? <li className="nav-item  mx-lg-4">
                            <Link to='/admin' className="nav-link">Admin panel</Link>
                            </li>:''    
                        }
                        {
                            ADMIN_ACCESS? <li className="nav-item  mx-lg-4">
                            <Link to='/dashboard' className="nav-link">Admin dashboard</Link>
                            </li>:''    
                        }
                        {
                            ACCESS_TOKEN ?<li className="nav-item  mx-lg-4">
                            <Link to="/cart" className="nav-link"><i className="bi bi-cart"></i></Link>
                            </li>:''
                        }
                        {
                            ACCESS_TOKEN ?<li className="nav-item  mx-lg-4">
                            <Link to="/order" className="nav-link">order</Link>
                            </li>:''
                        }
                        {
                            ACCESS_TOKEN ?<li className="nav-item  mx-lg-4">
                            <button className="btn"
                                data-bs-toggle="modal" 
                                data-bs-target="#profile"
                            ><i className=" bi bi-person-circle"></i></button>
                            </li>:''
                        }
                    </ul>
                </div>
            </div>
            <div className="modal fade " id="profile"  tabIndex="-1">
                <div className="modal-dialog position-absolute top-50 start-50 translate-middle">
                    <div className="modal-content">
                    <div className="modal-header">
                        <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div className="modal-body">
                        <div className="d-flex flex-row justify-content-evenly">
                            <span>Status</span>
                            <span className={user.status?"text-danger":"text-success"}>
                            {user.status?"deactive": "active"}</span>
                        </div>
                        <div className="d-flex flex-column">
                            <label htmlFor="">User name</label>
                            <input type="text" value={user.name} disabled/>
                        </div>
                        <div className="d-flex flex-column">
                            <label htmlFor="">Email Id</label>
                            <input type="text" value={user.mail} disabled/>
                        </div>
                        <div className="d-flex flex-column">
                            <label htmlFor="">Password</label>
                            <input type="text" value={"******"} disabled/>
                        </div>
                        <div className="d-flex flex-column">
                            <label htmlFor="">Role</label>
                            <input type="text" value={user.role} disabled/>
                        </div>
                        <div className='py-2'>
                            <Link to='/' onClick={removeToken} className="nav-link">
                                <button className='btn btn-danger'>Sign out <i className="bi bi-box-arrow-right"/></button>
                            </Link>
                        </div>
                    </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default NavBar