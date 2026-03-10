import { Link } from 'react-router-dom';

function PageNotFound(){

    return (
        <div className="d-flex justify-content-center flex-column m-5">
            <div className=" container m-5">
                <p className="text-danger display-1 fw-bold">404</p>
                <h4>Page Not Found</h4>
                <p>
                    It seems like you've wandered off the path. The page you're looking for doesn't exist or has been moved.
                </p>
                <Link to='/'><button className="btn btn-primary">Back to home page</button></Link>
            </div>
        </div>
    )
}


export default PageNotFound