import { useEffect, useState } from "react";
import instance from "../config/axios.config";
import NavBar from "../components/Navbar";

export const AdminDashBoard = function () {
  const [adminData, setAdminData] = useState([])
  const imagePath = import.meta.env.VITE_FETCH_IMAGE
  console.log("🚀 ~ AdminDashBoard ~ adminData:", adminData)
  const book = adminData.findTopSellingBook
  async function fetchData() {
     instance.get(`/admin/dashboard`)
            .then((response)=>{
                setAdminData(response.data);
            })
            .catch((err) => {
                console.info("Error creating post",err.message);
            });
  }

  useEffect(()=>{
    fetchData()
  },[])

  return (
    <>
      <NavBar />
      {
        (adminData.length == 0)?(
          <p>Loading Products...</p>
        ):((adminData!= null)
      && <div className="h-100 w-100">
        <div className="row shadow-lg p-3 bg-primary w-100 d-flex  justify-content-center algin-items-center">
          <div className="col-6 col-md-4 m-2 bg-white p-2 rounded">
            <div className="p-4">
                <h1>Top Selling book</h1>
                <img height={100} width={100} src={imagePath+adminData.findTopSellingBook.filePath} alt="image" />
                <p>{adminData.findTopSellingBook.bookName}</p>
            </div>
          </div>
          <div className="col-6 col-md-4 bg-white m-2 p-2 rounded">
            <div className="p-4">
                <h1>No of users</h1>
                <h3>{adminData.noOfUsers}</h3>
                <div className="d-flex">
                  <div>
                    <h3>No of sellers</h3>
                    <h5>{adminData.noOfSellers}</h5>
                  </div>
                  <div>
                    <h3>No of buyers</h3>
                    <h5>{adminData.noOfBuyer}</h5>
                  </div>
                </div>
            </div>
          </div>
          <div className="col-6 col-md-4 bg-white m-2 p-2 rounded">
            <div className="p-4">
                <h1>No of books</h1>
                <h3>{adminData.noOfAvailableBook}</h3>
                <h4>sold : {adminData.noOfBookSold}</h4>
            </div>
          </div>
        </div>
      </div>)
      }
    </>
  );
};
