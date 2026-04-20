import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'; 
import { Loginsignup } from './Components/LoginSignup/Loginsignup.jsx';
import Home from './Components/Home/Home.jsx';
import About from './Components/Functional-Components/Aboutus.js';
import Contactus from './Components/Functional-Components/Contactus.js';
import Productdescription from './Components/Functional-Components/Productdescription.js';
import Cart from './Components/Functional-Components/Cart.js';
import Shop from './Components/Functional-Components/Shop.js';
import Dashboard from './Components/Admin/Dashboard.js';
import AddProduct from './Components/Admin/AddProduct.js';
import Login from './Components/Admin/Login.js';
import Productdetail from './Components/Admin/Productdetail.js';
import QuickView from './Components/Functional-Components/QuickView.js';
import Checkout from './Components/Functional-Components/Checkout.js';
import Orders from './Components/Admin/Orders.js';
import Wishlist from './Components/Functional-Components/Wishlist.js';
import Customer from './Components/Admin/Customer.js';
import ProductList from './Components/Admin/ProductList.js';
import PaymentPage from './Components/Functional-Components/PaymentPage.js';
import Orderhistory from './Components/Functional-Components/Orderhistory.js';
import Contact from './Components/Admin/Contact.js';

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Loginsignup />}></Route>
          <Route path="/Home" element={<Home />}></Route>
          <Route path="/About" element={<About />}></Route>
          <Route path="/ContactUs" element={<Contactus />}></Route> 
          <Route path="/Productdescription/:id" element={<Productdescription />}></Route>    
          <Route path="/Wishlist" element={<Wishlist />}></Route>
          <Route path="/Cart" element={<Cart />}></Route>
          <Route path="/Checkout" element={<Checkout />}></Route>
          <Route path="/Shop" element={<Shop />}></Route>
          <Route path="/Admin" element={<Dashboard />}></Route>
          <Route path="/Product" element={<AddProduct />}></Route>
          <Route path="/Productdetail" element={<Productdetail />}></Route>
          <Route path="/AdminLogin" element={<Login />}></Route>
          <Route path="/QuickView" element={<QuickView />}></Route>
          <Route path="/Orders" element={<Orders />}></Route>
          <Route path="/Customers" element={<Customer />}></Route>
          <Route path="/Productlisting" element={<ProductList />}></Route>
          <Route path="/PaymentPage" element={<PaymentPage />}></Route>
          <Route path="/OrderHistory" element={<Orderhistory />}></Route>
          <Route path="/Customercare" element={<Contact />}></Route>

        </Routes>

      </Router>
    </div>

    // <div>
    //   <Loginsignup/>
    // </div>
  );
}

export default App;
