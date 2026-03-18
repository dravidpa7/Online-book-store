import logo from "../assets/HeroSectionImg.png";
import { Link } from "react-router-dom";

function Herosection() {

  const ACCESS_TOKEN = localStorage.getItem('Token')
  return (
    <>
      <div className="row d-flex justify-content-center align-content-center flex-wrap my-5">
        <div className="col-5 m-5 position-relative ">
          <p className="display-3 fw-bold">
            Buy and sell your books{" "}
            <span className="text-primary">for the best prices</span>
          </p>

          {
            !ACCESS_TOKEN?
            <Link to='/auth'>
              <button className="text-white bg-primary btn my-3 display-4">
                  Get Started
              </button>
            </Link>:''
          }
        </div>

        <div className="col d-flex justify-content-center align-content-center col-5">
          <img src={logo} alt="image" />
        </div>
      </div>
    </>
  );
}

export default Herosection;
