import NavBar from "../components/Navbar";
import bookImg from "../assets/Book.png";
import Card from "../components/Card";
import Footer from "../components/Footer";
import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";


function Explore() {
  const _END_POINT = '/user/products'
  const ACCESS_TOKEN = localStorage.getItem('Token')
  const [products, setProducts] = useState([]);
  console.log("🚀 ~ Explore ~ products:", products)
  
  async function fetchData() {
    axios.get(import.meta.env.VITE_BASE_URL+_END_POINT,{
            headers:{
                'Authorization':ACCESS_TOKEN
            }
        })
        .then((response)=>{
            setProducts(response.data);
        })
        .catch((err) => {
            console.info("Error creating post",err.message);
        });

      }

  useEffect(() => {  
      fetchData()
    }
  , []);

  

  return (
    <>
      <div style={{ backgroundColor: "#E9D5FF" }}>
        <NavBar />
        <div className="row d-flex justify-content-center align-items-center text-center">
          <div className="col my-5">
            <h2>Find Your Favorite — 1200+ Books Available</h2>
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
