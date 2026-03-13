import { BrowserRouter, Routes, Route } from 'react-router';
import Auth from './pages/Auth';
import Home from './pages/Home';
import Bookofday from './pages/BookOfTheDay';
import Explore from './pages/Explore';
import Cart from './pages/Cart';
import PageNotFound from './ErrorPage/PageNotFound';
import {CartProvider} from './context/CartContext';

function App() {

  return (
    <>
      <BrowserRouter>
        <CartProvider>
          <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/bookofday" element={<Bookofday />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="*" element={<PageNotFound />} />
          </Routes>
        </CartProvider>
      </BrowserRouter>
    </>
  )
}

export default App
