import React from "react";
import { auth } from "../../Firebase";
import {
  getDocs,
  getFirestore,
  collection,
  query,
  where,
} from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { useState } from "react";
import { useEffect } from "react";
import "./Orderhistory.css";
import Navbar from "./Navbar";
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

function Orderhistory() {
  const [userOrders, setUserOrders] = useState([]);
  const Navigate = useNavigate();

  const getCurrentUserUid = () => {
    return auth.currentUser.uid;
  };
  const fetchOrders = async () => {
    try {
      const currentUserUid = getCurrentUserUid();

      if (currentUserUid) {
        const ordersRef = collection(db, "orders");
        const q = query(ordersRef, where("userId", "==", currentUserUid));
        const querySnapshot = await getDocs(q);
        const orders = querySnapshot.docs.map((doc) => doc.data());
        setUserOrders(orders);
      }
    } catch (error) {
      console.error("Error Fetching User Orders:", error);
    }
  };

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        fetchOrders();
      } else {
        setUserOrders([]);
      }
    });
    return () => unsubscribe();
  }, []);

  const loggedin = localStorage.getItem("log_in");

  const [showPopup, setShowPopup] = useState(false);

  const handleLogout = () => {
    setShowPopup(true);
    // Handle logout logic here
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  const logout = () => {
    localStorage.clear();
    Navigate("/");
  };

  const formatNumberWithCommas = (number) => {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <div>
      <Navbar />
      <div className="Account-details-container">
        <div className="Account-details-left">
          <h1 className="Account-details-left-h1">Your Account</h1>
          <div className="Account-details-left-a-section">
            <a href="/" className="Account-details-left-a1">
              Profile
            </a>
            <a href="/Wishlist" className="Account-details-left-a2">
              Wishlist
            </a>
            <a href="/OrderHistory" className="Account-details-left-a2">
              Order History
            </a>
          </div>
          <button className="user-logout-btn" onClick={handleLogout}>
            Logout
          </button>
          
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
                        onClick={logout}
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              )}

        </div>
        <div className="Account-details-right">
          <h1 className="Account-details-right-h1">
            Your Previous Orders With Chronomiles
          </h1>
          <h1 className="Account-details-right-h4">Order Information</h1>

          {userOrders.map((order, index) => (
            <div className="main-order-left">
              <div className="order-heading"></div>
              {order.items.map((orderDetail, index) => (
                <div key={index} className="user-order-details">
                  <div className="user-order-product-detail">
                    <img src={orderDetail.productImg} alt="" />
                    <div class="user-order-det">
                      <h1 class="userorderdetails">{orderDetail.brandName}</h1>
                      <h1 class="userorderdetails1">
                        {orderDetail.productName}
                      </h1>
                      <div class="userorderdet-2-3">
                        <h1 className="ordergendername">{orderDetail.Gender}'s Watch</h1>
                        <div className="order-middle-border"></div>
                        <h1 className="ordermodelname">{orderDetail.ModelName}</h1>
                      </div>
                      <h1 class="userorderdet-4">
                        &#8377; {formatNumberWithCommas(orderDetail.productPrice)}
                      </h1>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
          <div className="Account-details-right-mbottom"></div>
        </div>
      </div>
    </div>
  );
}

export default Orderhistory;
