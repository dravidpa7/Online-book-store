import Herosection from "../components/HeroSection";
import NavBar from "../components/Navbar";
import Card from "../components/Card";
import sectionImg from "../assets/about.png";
import Footer from "../components/Footer";
import { useState, useEffect } from "react";
import AboutSection from "../components/AboutSection";

function Home() {
  console.log(`${import.meta.env.VITE_URL}v1/user/products`);

  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const response = await fetch(
        `${import.meta.env.VITE_URL}v1/user/products`,
      );
      const data = await response.json();
      setProducts(data);
    }
    fetchData();
  }, []);

  return (
    <>
      <NavBar />
      <Herosection />
      <div className="section">
        <h1 className="text-center my-5">Best Seller Books</h1>

        <div className="row d-flex justify-content-center gap-4">
          {products.length === 0 ? (
            <p>Loading Products...</p>
          ) : (
            products.map((product) => (
              <Card
                key={product.bookId}
                title={product.bookName}
                price={product.price}
                img={product.filePath}
                descrption={product.descrption}
                access={false}
                buttonName=" Add to cart"
                condition={true}
              />
            ))
          )}
        </div>
      </div>
      <AboutSection img={sectionImg} />

      <Footer />
    </>
  );
}

export default Home;
