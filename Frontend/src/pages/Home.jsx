import Herosection from "../components/HeroSection";
import NavBar from "../components/Navbar";
import Card from "../components/Card";
import sectionImg from "../assets/about.png";
import Footer from "../components/Footer";
import AboutSection from "../components/AboutSection";
import useFetchAllData from "../customHook/useFetchAllData";




function Home() {
  const _END_POINT = '/user/products'
  const fetchProduct = useFetchAllData(_END_POINT);
  console.log("🚀 ~ Home ~ fetchProduct:", fetchProduct)



  return (
    <>
      <NavBar />
      <Herosection />
      <div className="section">
        <h1 className="text-center my-5">Best Seller Books</h1>

        <div className="row d-flex justify-content-center gap-4">
          {fetchProduct.length === 0 ? (
            <p>Loading Products...</p>
          ) : (
            fetchProduct.map((product) => (
              <Card
                  key={product.bookId}
                  bookId={product.bookId}
                  bookName={product.bookName.substring(0, 30)+'...'}
                  price={product.price}
                  filePath={import.meta.env.VITE_FETCH_IMAGE+product.filePath}
                  descrption={product.descrption.substring(0, 40)+'...'}
                  access={true}
                  buttonName=" View Details"
                  condition={true}
                  stock={product.stock}
                  available = {product.available}
                  show={true}
                  viweDetail={true}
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
