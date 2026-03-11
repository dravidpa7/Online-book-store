import { Link } from "react-router-dom";

function AboutSection(prop) {
  return (
    <section className="row m-5 d-flex justify-content-center  ">
      <div className="col-12 col-md-4 row-sm m-2">
        <img src={prop.img} className="w-100 object-cover my-2" alt="" />
      </div>
      <div className="col-12 col-md-4 m-4 d-flex justify-content-center flex-column">
        <h3 className="fw-bold">
          Find Your favorite <span>Book here!</span>
        </h3>
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quo ad non
          reprehenderit. Reiciendis illo iusto incidunt distinctio
          exercitationem officiis dicta dolores dolorem ea! Non saepe,
          voluptatum cupiditate beatae in dolore!
        </p>
        <div className="row ">
          <div className="col">
            <h4 className="fw-bold">800+</h4>
            <p>Booking list</p>
          </div>
          <div className="col">
            <h4 className="fw-bold">800+</h4>
            <p>Register user</p>
          </div>
          <div className="col">
            <h4 className="fw-bold">800+</h4>
            <p>Block sold</p>
          </div>
          <Link to="/explore">
            <button className="btn bg-primary text-white">Explore now</button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
