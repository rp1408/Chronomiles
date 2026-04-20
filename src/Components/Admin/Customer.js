import React, { useState } from "react";
import "./Customer.css";
import logo from "../Assets/Brand-logo/BB.png";

import icon from "../Assets/Brand-logo/bar-chart.png";
import icon1 from "../Assets/Brand-logo/clipboard.png";
import icon2 from "../Assets/Brand-logo/delivery-truck.png";
import icon3 from "../Assets/Brand-logo/user-i.png";
import icon4 from "../Assets/Brand-logo/logout-i.png";
import icon8 from "../Assets/customer-care.png";
import edit from "../Assets/pen.png";
import remove from "../Assets/delete.png";
import check from "../Assets/check.png";

import { useNavigate } from "react-router-dom";

function Customer() {
  const [showPopup, setShowPopup] = useState(false);
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [showDeleteSuccessPopup, setShowDeleteSuccessPopup] = useState(false);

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

  const handleDelete = () => {
    setShowDeletePopup(true);
  };

  const handleConfirmDelete = () => {
    // Perform delete operation here
    setShowDeletePopup(false);
    // Optionally, show a success message or perform any other action
    setShowDeleteSuccessPopup(true);
  };

  const handleCancelDelete = () => {
    setShowDeletePopup(false);
  };

  const handleCloseDelete = () => {
    setShowDeleteSuccessPopup(false);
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

          <div class="product-view-table">
            <div>
              <h1 className="product-order-table-h1">Customer Table</h1>
              <h5 className="product-order-table-h5">
                View all the Customers Details Here.
              </h5>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Customer Name</th>
                  <th>Email</th>
                  <th>Password</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Krunal Trivedi</td>
                  <td>Krunaltrvd@gmail.com</td>
                  <td>KT@123</td>
                 
                  </tr>

                <tr>
                  <td>Darsh Patel</td>
                  <td>DarshPatel@gmail.com</td>
                  <td>DP@123</td>
                </tr>

                <tr>
                  <td>Ronak Patel</td>
                  <td>Ronakpatel@gmail.com</td>
                  <td>RP@123</td>           
                </tr>

                <tr>
                  <td>Vishu Patel</td>
                  <td>VishuPatel@gmail.com</td>
                  <td>VP@123</td>               
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Customer;
