import { BrowserRouter, Routes, Route } from 'react-router';
import Auth from './pages/Auth';
import Home from './pages/Home';
import Bookofday from './pages/BookOfTheDay';
import Explore from './pages/Explore';
import ProductDescrption from './pages/ProductDescrption';
import Cart from './pages/Cart';
import PageNotFound from './ErrorPage/PageNotFound';
import SellBook from './pages/SellBook';
import Personalization from './pages/Personalization';
import { ToastContainer } from 'react-toastify';
import Orders from './pages/Order';
import { OrderCancelled } from './ErrorPage/OrderCanelled';
import { AdminPanel } from './pages/Admin';
import { AdminDashBoard } from './pages/AdminDashBoard';

function App() {
  const userRole = localStorage.getItem('role')
  let SELLER_ACCESS = false
  let ADMIN_ACCESS = false

  if (userRole == 'seller' || userRole == 'admin'){
    SELLER_ACCESS =true
    ADMIN_ACCESS =true

  }
  if (userRole == 'admin'){
    ADMIN_ACCESS =true
  }
  return (
    <>
      <BrowserRouter>
          <ToastContainer position="top-right" autoClose={1000}/>
          <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/bookofday" element={<Bookofday />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/explore/:id" element={<ProductDescrption />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/personalization" element={<Personalization/>}/>
              <Route path='/order' element={<Orders/>}/>
              <Route path='/order/:id' element={<OrderCancelled/>}/>
              {SELLER_ACCESS && <Route path="/sellbook" element={<SellBook/>}/>}
              {ADMIN_ACCESS && <Route path="/admin" element={<AdminPanel/>}/>}
              {ADMIN_ACCESS && <Route path="/dashboard" element={<AdminDashBoard/>}/>}
              <Route path="*" element={<PageNotFound />} />
          </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
