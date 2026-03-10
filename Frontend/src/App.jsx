import { BrowserRouter, Routes, Route } from 'react-router';
// import './App.css'
import Auth from './pages/Auth';
import Home from './pages/Home';
import Bookofday from './pages/BookOfTheDay';

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/bookofday" element={<Bookofday />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
