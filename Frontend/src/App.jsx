
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Collection from './pages/Collection';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Order from './pages/Order';
import Placeorder from './pages/Placeorder';
import Navbar from './component/Navbar';
import Footer from './component/Footer';

// toast imp
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Loading from './component/Loading';


function App() {
  return (
    <div className='px-4 sm:px-4 md:px-7Vw lg:px-[9vw]'>
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/collection' element={<Collection />} />
        <Route path='/product/:productId' element={<Product />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
        <Route path='/place-order' element={<Placeorder />} />
        <Route path='/orders' element={<Order />} />
        <Route path='/loader' element={<Loading />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;