import React, { useState, useEffect } from "react";
import "./Dashboard.css";
import logo from "../Assets/Brand-logo/BB.png";

import icon from "../Assets/Brand-logo/bar-chart.png";
import icon1 from "../Assets/Brand-logo/clipboard.png";
import icon2 from "../Assets/Brand-logo/delivery-truck.png";
import icon3 from "../Assets/Brand-logo/user-i.png";
import icon8 from "../Assets/customer-care.png";
import icon4 from "../Assets/Brand-logo/logout-i.png";
import icon5 from "../Assets/Brand-logo/people.png";
import icon6 from "../Assets/Brand-logo/box.png";
import icon7 from "../Assets/Brand-logo/product.png";
import star from "../Assets/star.png";
import wstar from "../Assets/white-star.png";
import watch1 from "../Assets/SKU-001.png";
import loader from "../Assets/hand-watch.png";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Dashboard() {
  const [showPopup, setShowPopup] = useState(false);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [totalItems, setTotalItems] = useState(0); // State to hold total items count
  const [totalOrders, setTotalOrders] = useState(0); // State to hold total items count

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const productResponse = await axios.get(
          "https://chronomiles-cb0f0-default-rtdb.firebaseio.com/Product.json"
        );
        const ordersResponse = await axios.get(
          "https://chronomiles-cb0f0-default-rtdb.firebaseio.com/orders.json"
        );

        const productsData = productResponse.data;
        const productsArray = Object.values(productsData);
        productsArray.sort((a, b) => b.productPrice - a.productPrice);
        const top5Products = productsArray.slice(0, 5);
        setProducts(top5Products);
        const totalCount = productsArray.length;
        setTotalItems(totalCount);

        // Assuming orders data structure is an array
        const ordersArray = Object.values(ordersResponse.data);
        const totalOrdersCount = ordersArray.length;
        setTotalOrders(totalOrdersCount);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    setShowPopup(true);
    // Handle logout logic here
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  const Navigate = useNavigate();
  const navigateonclick = () => {
    Navigate("/Admin");
  };

  const navigateonclickorder = () => {
    Navigate("/Orders");
  };

  const navigateonclickeve = () => {
    Navigate("/Product");
  };

  const navigateonclickevent = () => {
    Navigate("/Productdetail");
  };

  const navigateonclicklogout = () => {
    Navigate("/AdminLogin");
  };

  const navigateonclickcustomer = () => {
    Navigate("/Customers");
  };

  const navigateonclickcontactus = () => {
    Navigate("/Customercare");
  };

  const formatNumberWithCommas = (number) => {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <div>
      <div className="admin-dashboard">
        <div className="admin-sidebar">
          <div className="admin-logo-container">
            <img src={logo} alt="Logo" className="logo" />
            <div className="admin-underline"></div>
          </div>
          <ul className="admin-menu">
            <li className="menu-items" onClick={navigateonclick}>
              <img src={icon} alt="" /> Dashboard &#8594;
            </li>
            <li className="menu-items" onClick={navigateonclickorder}>
              <img src={icon1} alt="" /> Orders &#8594;
            </li>
            <li
              className="menu-items-p"
              style={{ cursor: "pointer", position: "relative" }}
            >
              <img src={icon2} alt="" /> Products &#8594;
              <div className="product-dropdown">
                <ul className="admin-submenu">
                  <li className="submenu-items-1" onClick={navigateonclickeve}>
                    &#8226; Add Products &#8594;
                  </li>
                  <li className="submenu-items" onClick={navigateonclickevent}>
                    &#8226; AC Collection &#8594;
                  </li>
                </ul>
              </div>
            </li>
            <li className="menu-items" onClick={navigateonclickcustomer}>
              <img src={icon3} alt="" /> Users &#8594;
            </li>
            <li className="menu-items" onClick={navigateonclickcontactus}>
              <img src={icon8} alt="" /> Customer Care &#8594;
            </li>
            <div className="admin-sidebar-underlines"></div>
            <li className="menu-items-logout" onClick={handleLogout}>
              <img src={icon4} alt="" /> Logout &#8594;
            </li>
          </ul>

          {showPopup && (
            <div className="logout-popup-overlay">
              <div className="logout-popup-content">
                <h1 className="logout-popup-h1">
                  Are you sure you want to logout?
                </h1>
                <div className="logout-popup-buttons">
                  <button
                    className="logout-popup-btn-cancel"
                    onClick={handleClosePopup}
                  >
                    Cancel
                  </button>
                  <button
                    className="logout-popup-btn-confirm"
                    onClick={navigateonclicklogout}
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="admin-main-content">
          <div className="admin-header">
            <h1>Overview</h1>
            <input
              type="text"
              placeholder="Search..."
              className="admin-search-bar"
            />
            <div className="dash-admin-name"></div>
            <span className="dashboard-admin-name">Krunal Trivedi</span>
          </div>

          <div class="dash-item">
            <img src={icon1} alt="Image1" />
            <div class="dash-text">
              <h3>Orders</h3>
              <p>Total Orders: 6</p>
            </div>
          </div>

          <div class="dash-item">
            <img src={icon6} alt="Image2" />
            <div class="dash-text">
              <h3>Items</h3>
              <p>Total Items: {totalItems}</p>
            </div>
          </div>

          <div class="dash-item">
            <img src={icon7} alt="Image3" />
            <div class="dash-text">
              <h3>Product Sold</h3>
              <p>Total Sales: 7</p>
            </div>
          </div>

          <div class="dashboard-item">
            <img src={icon5} alt="Image4" />
            <div class="dashboard-text-1">
              <div class="admin-dashboard-rating">
                <span class="admin-dashboard-star">
                  <img src={star} alt="" />
                </span>
                <span class="admin-dashboard-star">
                  <img src={star} alt="" />
                </span>
                <span class="admin-dashboard-star">
                  <img src={star} alt="" />
                </span>
                <span class="admin-dashboard-star">
                  <img src={star} alt="" />
                </span>
                <span class="admin-dashboard-star">
                  <img src={wstar} alt="" />
                </span>
              </div>
              <h3>Avg Customer Ratings: 4.0</h3>
            </div>
          </div>

          <div class="recent-products">
            <h1>Recent Products</h1>
            <table>
              <thead>
                <tr>
                  <th>Product Image</th>
                  <th>Product Name</th>
                  <th>Product Stock</th>
                  <th>Product Price</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product, index) => (
                  <tr key={index}>
                    <td>
                      <img
                        src={product.productImg}
                        alt={`Product ${index + 1}`}
                      />
                    </td>
                    <td>{product.ProductInfo}</td>
                    <td>
                      <h3 className="recent-product-stock-status">
                        {product.Quantity > 0 ? "In Stock" : "Out of Stock"}
                      </h3>
                    </td>

                    <td>&#8377; {formatNumberWithCommas(product.productPrice)}</td>
                  </tr>
                ))}

                {/* <h3 className="recent-product-stock-status">In Stock</h3> */}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
