import { BrowserRouter, Routes, Route } from 'react-router';
// import './App.css'
import Auth from './pages/Auth';
import Home from './pages/Home';
import Bookofday from './pages/BookOfTheDay';
import Explore from './pages/Explore';
import Cart from './pages/Cart';
import PageNotFound from './ErrorPage/PageNotFound';
import { useState } from 'react';
import { CartContext } from './context/CartContext';

function App() {
  const [cart, setCart] = useState([]);

  return (
    <>
      <BrowserRouter>
        <CartContext.Provider value={{cart,setCart}}>
          <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/bookofday" element={<Bookofday />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="*" element={<PageNotFound />} />
          </Routes>
        </CartContext.Provider>
      </BrowserRouter>
    </>
  )
}

export default App
