import React, { useEffect, useState } from "react";
import "./PaymentPage.css";
import Cards from "react-credit-cards";
import "react-credit-cards/es/styles-compiled.css";
import { uid } from "uid";
import { auth } from "../../Firebase";
import { useCart } from "react-use-cart";
import { collection, getDocs, getFirestore, where } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { addDoc } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { query } from "firebase/database";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import Navbar from "./Navbar";
import check from "../Assets/check.png";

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

function PaymentPage() {
  const [detail, setDetail] = useState([]);
  const { cartTotal, emptyCart, items } = useCart();

  const [cardInfo, setCardInfo] = useState({
    cvc: "",
    expiry: "",
    focus: "",
    name: "",
    number: "",
  });
  const [cardErrors, setCardErrors] = useState({});
  const [selectedPayment, setSelectedPayment] = useState("");
  const orderId = uid();
  const navigate = useNavigate();
  const [paymentSuccess, setPaymentSuccess] = useState(false); // New state variable

  const getUID = () => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      return currentUser.uid;
    } else {
      // Handle the case where currentUser is null
      return null; // Or any default value you prefer
    }
  };

  const { id } = useParams();

  console.log("Id fetch", id);
  const [info, setInfo] = useState([]);

  const validateCard = () => {
    const errors = {};

    if (!cardInfo.number) {
      errors.number = "Card number is required";
    } else if (!/^[0-9]{16}$/.test(cardInfo.number)) {
      errors.number = "Invalid card number";
    }

    if (!cardInfo.name) {
      errors.name = "Card holder's name is required";
    } else if (!/^[A-Za-z\s]+$/.test(cardInfo.name)) {
      errors.name = "Invalid card holder's name";
    }

    if (!cardInfo.expiry) {
      errors.expiry = "Expiry date is required";
    } else if (!/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(cardInfo.expiry)) {
      errors.expiry = "Invalid expiry date (MM/YY)";
    }

    if (!cardInfo.cvc) {
      errors.cvc = "CVV is required";
    } else if (!/^[0-9]{3,4}$/.test(cardInfo.cvc)) {
      errors.cvc = "Invalid CVV";
    }

    return errors;
  };

  const handlePay = async () => {
    const errors = validateCard();
    setCardErrors(errors);
  
    if (Object.keys(errors).length === 0) {
      try {
        const order = {
          orderId: orderId,
          userId: getUID(),
          items: items,
          total: cartTotal,
          paymentMethod: selectedPayment,
          userDetails: detail,
        };
  
        const orderRef = collection(db, "orders");
        await addDoc(orderRef, order);
  
        setSelectedPayment("");
  
        setPaymentSuccess(true); // Set payment success to true
        emptyCart();
        setTimeout(() => {
          setPaymentSuccess(false);
          navigate("/Home");
        }, 5000);
      } catch (error) {
        console.log("error Placing Order:", error);
      }
    }
  };
  

  const fetchDetails = async () => {
    try {
      if (currentUID) {
        const View = collection(db, "Profile");
        const Query = query(View, where("profileId", "==", currentUID));
        const querySnapshot = await getDocs(Query);
        const Profile = querySnapshot.docs.map((doc) => doc.data());
        setDetail(Profile);
        console.log(currentUID);
      }
    } catch (error) {
      console.error("Error fetching Address and Contact details:", error);
    }
  };

  useEffect(() => {
    const cartDetails = auth.onAuthStateChanged((user) => {
      if (user) {
        fetchDetails();
      } else {
        setDetail();
      }
    });
    return () => cartDetails();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `https://chronomiles-cb0f0-default-rtdb.firebaseio.com/Product/${id}.json`
        );
        // Add id property to the response data
        const productData = {
          ...response.data,
          id: id,
          price: response.data.productPrice,
          pName: response.data.productName,
          mName: response.data.ModelName,
        };
        setInfo(productData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, [id]);

  const handleInputFocus = (event) => {
    setCardInfo({ ...cardInfo, focus: event.target.name });
  };
  const handleCardInputChange = (e) => {
    const { name, value } = e.target;

    setCardInfo((prevCardInfo) => ({
      ...prevCardInfo,
      [name]: value,
    }));
  };
  const currentUID = getUID();
  console.log(currentUID);

  const payment = async () => {
    try {
      const order = {
        orderId: orderId,
        userId: currentUID,
        items: items,
        total: cartTotal,
        paymentMethod: selectedPayment,
        userDetails: detail, // Include the user details here
      };
  
      const orderRef = collection(db, "orders");
      await addDoc(orderRef, order);
  
      setPaymentSuccess(true); // Set payment success to true
      emptyCart();
      setTimeout(() => {
        setPaymentSuccess(false);
        navigate("/Home");
      }, 5000);
    } catch (error) {
      console.log("error Placing Order:", error);
    }
  };
  

  const formatNumberWithCommas = (number) => {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <div>
      <Navbar />

      <div className="payment-page-container">
        <div className="payment-products-container-left">
          <h1 className="user-order-payment">Your Order</h1>
          <div className="payment-product-info-main">
            {items.map((item) => (
              <div className="payment-product-info" key={item.id}>
                <img src={item.productImg} alt="Product 1" />
                <div className="payment-product-details">
                  <div className="payment-product-brand">{item.ModelName}</div>
                  <div className="payment-product-title">
                    {item.productName}
                  </div>
                  <div className="payment-product-price">
                    ₹ {formatNumberWithCommas(item.productPrice)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="payment-products-container-right">
          <div className="pay-type">
            <div
              className="type"
              onClick={() => setSelectedPayment("Credit-Card")}
            >
              <h1 className="credit-debit-card-h2">Credit/Debit Card</h1>
            </div>
            <div className="type" onClick={() => setSelectedPayment("cod")}>
              <h1 className="credit-debit-card-he2">Cash on Delivery</h1>
            </div>
          </div>
          
          {selectedPayment === "Credit-Card" && (
            
            <div className="credit-card-form">
              <h1 className="credit-debit-card-h1">Credit Card Details</h1>
              <div className="form-group">
                <Cards
                  number={cardInfo.number}
                  name={cardInfo.name}
                  expiry={cardInfo.expiry}
                  cvc={cardInfo.cvc}
                  focused={cardInfo.focus}
                />
              </div>
              <form action="#" method="post">
                <label htmlFor="cardnumber">
                  Card Number
                  <span className="required">*</span>:
                </label>
                <input
                  type="number"
                  name="number"
                  value={cardInfo.number}
                  onChange={handleCardInputChange}
                  onFocus={handleInputFocus}
                  onKeyDown={(e) => {
                    if (e.target.value.length >= 16) {
                      e.preventDefault();
                    }
                  }}
                />
                {cardErrors.number && (
                  <span className="error">{cardErrors.number}</span>
                )}
                <label htmlFor="holdername">
                  Holder's Name<span className="required">*</span>:
                </label>
                <input
                  type="text"
                  name="name"
                  value={cardInfo.name}
                  onChange={handleCardInputChange}
                  onFocus={handleInputFocus}
                />
                <div className="input-row">
                  <label htmlFor="expirydate">
                    Expiry Date<span className="required">*</span>:
                  </label>

                  <label htmlFor="cvv" className="cc-cvv">
                    CVV<span className="required">*</span>:
                  </label>
                </div>
                <div className="input-row">
                  {cardErrors.name && (
                    <span className="error">{cardErrors.name}</span>
                  )}
                  <input
                    type="text"
                    name="expiry"
                    value={cardInfo.expiry}
                    onChange={handleCardInputChange}
                    onFocus={handleInputFocus}
                  />
                  {cardErrors.expiry && (
                    <span className="error">{cardErrors.expiry}</span>
                  )}
                  <input
                    type="number"
                    name="cvc"
                    value={cardInfo.cvc}
                    onChange={handleCardInputChange}
                    onFocus={handleInputFocus}
                    onKeyDown={(e) => {
                      if (e.target.value.length >= 3) {
                        e.preventDefault();
                      }
                    }}
                  />
                </div>

                {cardErrors.cvc && (
                  <span className="error">{cardErrors.cvc}</span>
                )}
                <button
                  type="button"
                  className="payment-page-btn"
                  onClick={handlePay}
                >
                  Pay
                </button>
                
              </form>
            </div>
          )}
          
          {paymentSuccess && ( // Conditionally render success message
                  <div className="payment-success-message">
                    <img src={check} alt="Successmsg" />
                    <p>Your order has been placed successfully!</p>
                  </div>
                )}

                
          {selectedPayment === "cod" && (
            <div className="Pay-Form">
               <h3 className="credit-debit-card-h3">
      Click on the Place Order to Proceed your Order
    </h3>
    <button className="placeorder-btn" onClick={payment}>
      Place Order
    </button>
              {paymentSuccess && ( // Conditionally render success message
                <div className="payment-success-message">
                  <img src={check} alt="Success" />
                  <p>Your order has been placed successfully!</p>
                </div>
              )}
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}

export default PaymentPage;
