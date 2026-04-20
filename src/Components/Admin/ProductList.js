import React, { useState } from 'react';
import './ProductList.css';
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
import { MdAdd } from "react-icons/md";

import { useNavigate } from "react-router-dom";

function ProductList() {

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
  }

  const navigateonclickorder = () => {
    Navigate("/Orders");
  }

  const navigateonclickeve = () => {
    Navigate("/Product");
  }

  const navigateonclicklogout = () => {
    Navigate("/AdminLogin");
  }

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
  }

  return (
    <div>
        
        <div className="admin-dashboard">
            <div className="admin-sidebar">
                <div className="admin-logo-container">
                    <img src={logo} alt="Logo" className="logo" />
                    <div className="admin-underline"></div>
                </div>
                <ul className="admin-menu">
                    <li className='menu-items' onClick={navigateonclick}><img src={icon} alt=''/>Dashboard &#8594;</li>
                    <li className='menu-items' onClick={navigateonclickorder}><img src={icon1} alt=''/> Orders &#8594;</li>
                    <li className='menu-items-p' style={{ cursor: 'pointer', position: 'relative' }}>
                        <img src={icon2} alt=''/> Products &#8594;
                            <div className="product-dropdown">
                                <ul className="admin-submenu">
                                    <li className='submenu-items-1' onClick={navigateonclickeve}>&#8226; Add Products &#8594;</li>
                                    <li className='submenu-items'>&#8226; Products List &#8594;</li>
                                </ul>
                            </div>
                    </li>
                    <li className='menu-items'><img src={icon3} alt=''/> Customers &#8594;</li>
                    <li className="menu-items">
              <img src={icon8} alt="" /> Customers care &#8594;
            </li>
            <div className='sidebar-underlines'></div>
            <li className='menu-items-logout' onClick={handleLogout}>
          <img src={icon4} alt=''/> Logout &#8594;
        </li>
                        </ul>

                        {showPopup && (
        <div className="logout-popup-overlay">
          <div className="logout-popup-content">
            <h1 className='logout-popup-h1'>Are you sure you want to logout?</h1>
            <div className="logout-popup-buttons">
              <button className="logout-popup-btn-cancel" onClick={handleClosePopup}>Cancel</button>
              <button className="logout-popup-btn-confirm" onClick={navigateonclicklogout}>Logout</button>
            </div>
          </div>
        </div>
      )}
            </div>

            <div className="admin-main-content">
                <div className="admin-header">
                    <h1>Overview</h1>
                    <input type="text" placeholder="Search..." className="admin-search-bar" />
                    <div className="dash-admin-name">
                      
                    </div>
                    <span className='dashboard-admin-name'>Krunal Trivedi</span>
                </div>
            {/* <div className='main-product-view-div'></div> */}
                <div class="product-view-table">

                          <div>
                            <h1 className='product-listing-table-h1'>Product Listing</h1>
                            <h5 className='product-listing-table-h5'>View all the Products.</h5>
                          </div>

                          <div>
                          <button class="product-listing-btn"><MdAdd name="ios-add" class="add-icon"></MdAdd>Add Product</button>
                          </div>

        <table>
            <thead>
                <tr>
                    <th>Product</th>
                    <th>ID</th>
                    <th>Category</th>
                    <th>Stock</th>
                    <th>Qty</th>
                    <th>Edit</th>
                    <th>Delete</th>
                </tr>
            </thead>
            <tbody>
            <tr>
      <td>Titan Quartz Multifunction Blue Dial Leather Strap</td>
      <td>#14032024</td>
      <td><h1 class="styled-cell">Men's</h1></td>
      <td><h1 class="styled-stock">Out of Stock</h1></td>
      <td><h1 class="styled-qty">23</h1></td>
      <td><img src={edit} alt="Edit"/></td>
      <td><img src={remove} alt="Delete" onClick={handleDelete}/></td>

      {/* Delete Confirmation Popup */}
      {showDeletePopup && (
        <div className="Order-delete-modal">
          <div className="Order-delete-modal-content">
            <p>Are you sure you want to delete this Product?</p>
            <div className="Order-button-container">
              <button onClick={handleConfirmDelete}>Yes</button>
              <button onClick={handleCancelDelete}>No</button>
            </div>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {showDeleteSuccessPopup && (
        <div className="Order-delete-modal">
          <div className="Order-delete-modal-content">
            <div className='check-model-image'><img src={check} alt=''/></div>
            <p>Product deleted successfully!!</p>
            <div className="Order-button-close-container">
            <button onClick={handleCloseDelete}>Close</button>
            </div>
          </div>
        </div>
      )}
    </tr>


    <tr>
        <td>Waterbury Classic Day/Date 40mm Leather Strap Watch</td>
        <td>#15032024</td>
        <td><h1 class="styled-cell">Men's</h1></td>
        <td><h1 class="styled-stock">In Stock</h1></td>
        <td><h1 class="styled-qty">59</h1></td>
        <td><img src={edit} alt="Edit"/></td>
        <td><img src={remove} alt="Delete"/></td>

    </tr>

    <tr>
        <td>Alexandre Christie Chronograph For Men</td>
        <td>#16032024</td>
        <td><h1 class="styled-cell">Men's</h1></td>
        <td><h1 class="styled-stock">Out of Stock</h1></td>
        <td><h1 class="styled-qty">55</h1></td>
        <td><img src={edit} alt="Edit"/></td>
        <td><img src={remove} alt="Delete"/></td>

    </tr>  

    <tr>
        <td>MEGA CHIEF BROWN WATCH DZ1206</td>
        <td>#17032024</td>
        <td><h1 class="styled-cell">Men's</h1></td>
        <td><h1 class="styled-stock">In Stock</h1></td>
        <td><h1 class="styled-qty">95</h1></td>
        <td><img src={edit} alt="Edit"/></td>
        <td><img src={remove} alt="Delete"/></td>
    </tr>

    <tr>
        <td>Grant Sport Chronograph Blue Leather Watch</td>
        <td>#18032024</td>
        <td><h1 class="styled-cell">Men's</h1></td>
        <td><h1 class="styled-stock">In Stock</h1></td>
        <td><h1 class="styled-qty">20</h1></td>
        <td><img src={edit} alt="Edit"/></td>
        <td><img src={remove} alt="Delete"/></td>
    </tr>


    </tbody>
        </table>
    </div>
    
            </div>
        </div>


    </div>
  )
}

export default ProductList