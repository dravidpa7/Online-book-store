import { BrowserRouter, Routes, Route } from 'react-router';
import Auth from './pages/Auth';
import Home from './pages/Home';
import Bookofday from './pages/BookOfTheDay';
import Explore from './pages/Explore';
import Cart from './pages/Cart';
import PageNotFound from './ErrorPage/PageNotFound';
import SellBook from './pages/SellBook';
import Personalization from './pages/Personalization';
import {CartProvider} from './context/CartContext';
import { ToastContainer } from 'react-toastify';


function App() {

  return (
    <>
      <BrowserRouter>
        <CartProvider>
          <ToastContainer position="top-left" autoClose={1000}/>
          <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/bookofday" element={<Bookofday />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/personalization" element={<Personalization/>}/>
              <Route path="/sellbook" element={<SellBook/>}/>
              <Route path="*" element={<PageNotFound />} />
          </Routes>
        </CartProvider>
      </BrowserRouter>
    </>
  )
}

export default App
