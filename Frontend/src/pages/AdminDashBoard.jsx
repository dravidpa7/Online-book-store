import NavBar from "../components/Navbar";

export const AdminDashBoard = function () {
  return (
    <>
      <NavBar />
      <div className="h-100 w-100">
        <div className="row shadow-lg p-3 bg-primary w-100 d-flex  justify-content-center algin-items-center">
          <div className="col-6 col-md-4 m-2 bg-white p-2 rounded">
            <div className="p-4">
                <h1>Top Selling book</h1>
                <img src="\" alt="image" />
                <h3>Icon</h3>
            </div>
          </div>
          <div className="col-6 col-md-4 bg-white m-2 p-2 rounded">
            <div className="p-4">
                <h1>No of books</h1>
                <h3>12</h3>
                <h4>sold : Number</h4>
            </div>
          </div>
          <div className="col-6 col-md-4 bg-white m-2 p-2 rounded">
            <div className="p-4">
                <h1>No of users</h1>
                <h3>user</h3>
                <h1>No of sellers</h1>
                <h3>seller count</h3>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
