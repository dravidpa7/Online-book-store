import NavBar from "../components/Navbar";
import bookImg from "../assets/Book.png";
import Card from "../components/Card";
import Footer from "../components/Footer";
import instance from "../config/axios.config";
import { useEffect } from "react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";


function Explore() {

  const [products, setProducts] = useState([]);
  const [searchParams,setSearchParams] = useSearchParams();
  const queryParamValue = searchParams.get('filter');
  console.log("🚀 ~ Explore ~ queryParamValue:", queryParamValue)

  
  async function fetchData(queryParamValue) {
   console.log("🚀 ~ fetchData ~ searchBookName:", queryParamValue)
   instance.get(`/user/search?filter=${queryParamValue}`)
          .then((response)=>{
              setProducts(response.data);
          })
          .catch((err) => {
              console.info("Error creating post",err.message);
          });
      }
  
  // async function fetchData() {
  //  instance.get(`/products`)
  //         .then((response)=>{
  //             setProducts(response.data);
  //         })
  //         .catch((err) => {
  //             console.info("Error creating post",err.message);
  //         });
  //     }

  useEffect(() => {  
      fetchData(queryParamValue)
    }
  , [queryParamValue]);

  

  return (
    <>
      <div style={{ backgroundColor: "#E9D5FF" }}>
        <NavBar />
        <div className="row d-flex justify-content-center align-items-center text-center">
          <div className="col my-5">
            <h2>Find Your Favorite — 1200+ Books Available</h2>
            <input type="search" className="mx-4 w-50 rounded-2 border-white " placeholder=" Search by book name "
              onChange={(e)=>setSearchParams({filter:e.target.value})}
            />
          </div>
          <div className="col">
            <img src={bookImg} alt="" />
          </div>
        </div>
      </div>
      <div className="section">
        <div className="row d-flex justify-content-center gap-4 my-5">
          {products.length === 0 ? (
            <p>Loading Products...</p>
          ) : (
            products.map((product) => (
              <Card
                key={product.bookId}
                bookId={product.bookId}
                bookName={product.bookName.substring(0, 35)+'...' }
                price={product.price}
                category={product.category}
                filePath={import.meta.env.VITE_FETCH_IMAGE+product.filePath}
                descrption={product.descrption.substring(0, 40)+'...'}
                buttonName=" View details"
                viweDetail={true}
                stock={product.stock}
                available = {product.available}
                show={true}
              />
            ))
          )}
        </div>
      </div>
      <Footer></Footer>
    </>
  );
}

export default Explore;
