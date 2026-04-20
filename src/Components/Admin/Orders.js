import React, { useEffect, useState } from "react";
import "./Orders.css";
import logo from "../Assets/Brand-logo/BB.png";
import {
  getFirestore,
  collection,
  getDocs,
  doc,
  deleteDoc,
} from "firebase/firestore";
import { initializeApp } from "firebase/app";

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

const firebaseConfig = {
  apiKey: "AIzaSyDWXFVkeBOBqvaCmX4DvMaFtpAa-9fA4L8",
  authDomain: "chronomiles-cb0f0.firebaseapp.com",
  projectId: "chronomiles-cb0f0",
  storageBucket: "chronomiles-cb0f0.appspot.com",
  messagingSenderId: "102752199493",
  appId: "1:102752199493:web:1a80bcb9046baff0ab142c",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

function Orders() {
  const [orders, setOrder] = useState([]);
  const [productDetail, setProductDetail] = useState(null);
  const [orderStatus, setOrderStatus] = useState({});
  const [selectedStatus, setSelectedStatus] = useState("Packaging");

  const [showPopup, setShowPopup] = useState(false);
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [showDeleteSuccessPopup, setShowDeleteSuccessPopup] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      const ordersCollection = collection(db, "orders");
      const querySnapshot = await getDocs(ordersCollection);
      const ordersData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setOrder(ordersData);

      const initialOrderStatus = {};
      ordersData.forEach((order) => {
        const savedStatus = localStorage.getItem(
          `orderStatus_${order.orderId}`
        );
        initialOrderStatus[order.orderId] = savedStatus || "Packaging";
      });
      setOrderStatus(initialOrderStatus);
    };
    fetchOrders();
  }, []);

  const productViewHandler = (orders) => {
    setProductDetail(orders);
    console.log("click");
  };

  const closeProductView = () => {
    setProductDetail(null);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrderStatus((prevStatus) => ({
      ...prevStatus,
      [orderId]: newStatus,
    }));
  };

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

  const navigateonclicklogout = () => {
    Navigate("/AdminLogin");
  };

  const navigateonclickevent = () => {
    Navigate("/Productdetail");
  };

  const navigateonclickcustomer = () => {
    Navigate("/Customers");
  };

  const navigateonclickcontactus = () => {
    Navigate("/Customercare");
  };

  const handleDelete = (order) => {
    setOrderToDelete(order);
    setShowDeletePopup(true);
  };

  const handleConfirmDelete = async () => {
    if (orderToDelete) {
      try {
        await deleteDoc(doc(db, "orders", orderToDelete.id));
        setOrder((prevOrders) =>
          prevOrders.filter((order) => order.id !== orderToDelete.id)
        );
        setShowDeletePopup(false);
        setShowDeleteSuccessPopup(true);
      } catch (error) {
        console.error("Error deleting order: ", error);
      }
    }
  };

  const handleCancelDelete = () => {
    setShowDeletePopup(false);
  };

  const handleCloseDelete = () => {
    setShowDeleteSuccessPopup(false);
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
          {/* <div className='main-product-view-div'></div> */}

          <div class="product-view-table">
            <div>
              <h1 className="product-order-table-h1">Order Table</h1>
              <h5 className="product-order-table-h5">
                View all the orders from the previous year.
              </h5>
            </div>

            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Billing Name</th>
                  <th>Product</th>
                  <th>Total</th>
                  <th>Payment Status</th>
                  <th>Payment Method</th>
                  <th>Delete</th>
                </tr>
              </thead>
              {orders.length > 0 &&
                orders.map((order, orderIndex) => (
                  <tbody key={orderIndex}>
                    {order.items.map((items, itemIndex) => (
                      <tr key={itemIndex}>
                        <td>{items.ModelName}</td>
                        <td>
                          {order.userDetails[itemIndex] &&
                            `${order.userDetails[itemIndex].fName} ${order.userDetails[itemIndex].lName}`}
                        </td>{" "}
                        <td>{items.productName}</td>
                        <td>₹ {formatNumberWithCommas(order.total)}</td>
                        <td>
                          <h1
                            style={{
                              width: "100px",
                              color: "white",
                              backgroundColor:
                                order.paymentMethod === "cod" ? "#E72929" : "green",
                              textAlign: "center",
                            }}
                          >
                            {order.paymentMethod === "cod" ? "Pending" : "Paid"}
                          </h1>
                        </td>
                        <td>
                          <h1 className="payment-method-mode">
                            {order.paymentMethod}
                          </h1>
                        </td>
                        <td>
                          <img
                            src={remove}
                            alt="Delete"
                            onClick={() => handleDelete(order)}
                          />
                        </td>
                        {/* Delete Confirmation Popup */}
                        {showDeletePopup && (
                          <div className="Order-delete-modal">
                            <div className="Order-delete-modal-content">
                              <p>Are you sure you want to delete this Order?</p>
                              <div className="Order-button-container">
                                <button onClick={handleConfirmDelete}>
                                  Yes
                                </button>
                                <button onClick={handleCancelDelete}>No</button>
                              </div>
                            </div>
                          </div>
                        )}
                        {/* Success Popup */}
                        {showDeleteSuccessPopup && (
                          <div className="Order-delete-modal">
                            <div className="Order-delete-modal-content">
                              <div className="check-model-image">
                                <img src={check} alt="" />
                              </div>
                              <p>Order deleted successfully!!</p>
                              <div className="Order-button-close-container">
                                <button onClick={handleCloseDelete}>
                                  Close
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </tr>
                    ))}
                  </tbody>
                ))}
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Orders;
