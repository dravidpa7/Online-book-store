import NavBar from "../components/Navbar";
import bookImg from "../assets/Book.png";
import Card from "../components/Card";
import Footer from "../components/Footer";
import useFetchAllData from "../customHook/useFetchAllData";
import { useCart } from "../context/CartContext";

function Explore() {
  const _END_POINT = import.meta.env.VITE_URL
  const fetchProduct = useFetchAllData(_END_POINT);

  const {addToCart} = useCart()
  // console.log("🚀 ~ Explore ~ cart:", cartData)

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
          {fetchProduct.length === 0 ? (
            <p>Loading Products...</p>
          ) : (
            fetchProduct.map((product) => (
              <Card
                key={product.bookId}
                title={product.bookName}
                price={product.price}
                img={product.filePath}
                descrption={product.descrption}
                access={true}
                buttonName=" Add to cart"
                condition={true}
                setCart={addToCart}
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
