import React, { useState, useEffect } from "react";
import "./Checkout.css";
import Footer from "./Footer";
import fossil from "../Assets/FOS-001.png";
import { GiRotaryPhone } from "react-icons/gi";
import { useCart } from "react-use-cart";
import { initializeApp } from "firebase/app";
import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
} from "@firebase/storage";
import { uid } from "uid";
import { useNavigate } from "react-router-dom";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDWXFVkeBOBqvaCmX4DvMaFtpAa-9fA4L8",
  authDomain: "chronomiles-cb0f0.firebaseapp.com",
  projectId: "chronomiles-cb0f0",
  storageBucket: "chronomiles-cb0f0.appspot.com",
  messagingSenderId: "102752199493",
  appId: "1:102752199493:web:1a80bcb9046baff0ab142c",
};

const app = initializeApp(firebaseConfig);
const storage = getStorage(app);
const auth = getAuth();
const db = getFirestore(app);

function Checkout() {
  const { cartTotal, emptyCart, items } = useCart();
  const { totalItems: count } = useCart();

  const [index, setIndex] = useState(0);
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [total, setTotal] = useState(cartTotal);
  const [originalPrice] = useState(cartTotal); // Original product price
  const [showPopup, setShowPopup] = useState(false);
  const [invalidPromoCode, setInvalidPromoCode] = useState(false);
  const [redeemedPromoCode, setRedeemedPromoCode] = useState("");
  const [redeemedDiscount, setRedeemedDiscount] = useState(0);
  const [emptyPromoCode, setEmptyPromoCode] = useState(false); // State for empty promo code message
  const [profileId, setProfileId] = useState("");
  const [addressSaved, setAddressSaved] = useState(false);

  const offers = [
    "Free Shipping on All Orders",
    "Get Additional 6 Months extra Warranty on Any Watches From CHRONOMILE",
  ];
  const calculate = () => {
    if (count === 0) {
      return 0; // Avoid division by zero
    }
    return discount / count;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % offers.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [offers.length]);

  const [showForm, setShowForm] = useState(false);

  const toggleForm = () => {
    setShowForm(!showForm);
  };

  const stopPropagation = (e) => {
    e.stopPropagation();
  };

  const [index1, setIndex1] = useState(0);
  const coupon = [
    "Promo-Code: CHRONOMILES2024SAVE",
    "Promo-Code: CHROMI15",
    "Promo-Code: CHRONOMILES10OFF",
    "Promo-Code: CHRONO25MILES",
    "Promo-Code: MILESC20",
    "Promo-Code: EXTRA20",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex1((prevIndex) => (prevIndex + 1) % coupon.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [coupon.length]);

  const applyPromoCode = () => {
    if (!promoCode.trim()) {
      // Show popup for empty promo code field
      setEmptyPromoCode(true);
      return;
    }
    // Assuming promo codes and corresponding discounts are stored somewhere
    const promoCodes = {
      CHRONOMILES2024SAVE: 1500,
      CHROMI15: 500,
      CHRONOMILES10OFF: 1000,
      CHRONO25MILES: 250,
      MILESC20: 200,
      EXTRA20: 0.02,
    };

    if (promoCode in promoCodes) {
      const discountAmount = promoCodes[promoCode];
      let discountedTotal = originalPrice;
      let appliedDiscount = 0;

      if (promoCode === "EXTRA20") {
        // For "EXTRA20" promo code, calculate 20% discount
        appliedDiscount = originalPrice * 0.02; // 20% discount
        discountedTotal -= appliedDiscount;
      } else {
        // For other promo codes, apply the discount normally
        if (typeof discountAmount === "number") {
          appliedDiscount = discountAmount;
          discountedTotal -= discountAmount;
        } else {
          appliedDiscount = originalPrice * discountAmount; // Assuming discount amount is a percentage
          discountedTotal *= 1 - discountAmount;
        }
      }

      setDiscount(appliedDiscount);
      setTotal(discountedTotal);

      setRedeemedPromoCode(promoCode);
      setRedeemedDiscount(appliedDiscount);

      setShowPopup(true);
    } else {
      setInvalidPromoCode(true);
    }
  };

  const handlePromoCodeChange = (e) => {
    setPromoCode(e.target.value);
  };

  const closePopup = () => {
    // Close the popup
    setShowPopup(false);
    setInvalidPromoCode(false);
    setEmptyPromoCode(false);
  };

  const formatNumberWithCommas = (number) => {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const fetchProfile = async () => {
    onAuthStateChanged(auth, (user) => {
      try {
        if (user) {
          setProfileId(user.uid);
        }
      } catch (error) {
        console.error("Can not fetch the profile ID.", error);
      }
    });
  };
  useEffect(() => {
    fetchProfile();
  }, []);

  const [billingData, setBillingData] = useState({
    fName: "",
    lName: "",
    streetAdd1: "",
    streetAdd2: "",
    landmark: "",
    city: "",
    state: "",
    postalcode: "",
    phnumber: "",
    uuid: profileId,
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setBillingData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      addDoc(collection(db, "Profile"), {
        profileId: profileId,
        fName: billingData.fName,
        lName: billingData.lName,
        streetAdd1: billingData.streetAdd1,
        streetAdd2: billingData.streetAdd2,
        landmark: billingData.landmark,
        state: billingData.state,
        city: billingData.city,
        postalcode: billingData.postalcode,
        phnumber: billingData.phnumber,
      });
      setAddressSaved(true); // Set state to indicate address saved
      setTimeout(() => {
        setAddressSaved(false); // Hide message after 5 seconds
      }, 3000);
    } catch (error) {
      alert("Error in saving your profile", error);
    }
  };

  const navigate = useNavigate();
  const [formError, setFormError] = useState("");

  const onPaypage = () => {
    const {
      fName,
      lName,
      streetAdd1,
      landmark,
      city,
      state,
      postalcode,
      phnumber,
    } = billingData;

    // Check if any required field is empty
    if (
      !fName.trim() ||
      !lName.trim() ||
      !streetAdd1.trim() ||
      !landmark.trim() ||
      !city.trim() ||
      state === "State" ||
      !postalcode.trim() ||
      !phnumber.trim()
    ) {
      setFormError("Please fill out above fields.");
      return;
    }

    setFormError(""); // Clear any previous error message
    navigate("/PaymentPage");
  };

  return (
    <div>
      <div
        className="add-saved-custom-message"
        style={{ visibility: addressSaved ? "visible" : "hidden" }}
      >
        <p>Address saved successfully!</p>
      </div>

      <div className="offers">
        <h1 className="offers-h1">{offers[index]}</h1>
      </div>

      <div className="brand-name">
        <h1 className="brand-name-h1">CHRONOMILE's</h1>
        <a className="backtoshop" href="/Shop">
          Back to Shopping
        </a>
      </div>
      <div className="brand-name-underline"></div>

      <div className="Checkout-heading">
        <h1 className="Checkout-heading-h1">Checkout</h1>
      </div>

      <div className="shipping-delivery-heading">
        <h1 className="shipping-delivery-heading-h1">Shipping & Delivery</h1>
        <div className="shipping-delivery-underline"></div>
      </div>

      <div class="Checkout-container">
        <div class="Checkout-left-section">
          <div class="Checkout-form-container">
            <div class="Checkout-form-row">
              <div class="Checkout-form-group">
                <label className="Checkout-form-group-label">First Name</label>
                <input
                  className="Checkout-form-group-field"
                  type="text"
                  placeholder="First Name*"
                  name="fName"
                  value={billingData.fName}
                  onChange={handleChange}
                />
              </div>
              <div class="Checkout-form-group">
                <label className="Checkout-form-group-label">Last Name</label>
                <input
                  className="Checkout-form-group-field"
                  type="text"
                  placeholder="Last Name*"
                  name="lName"
                  value={billingData.lName}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div class="Checkout-form-row">
              <div class="Checkout-form-group">
                <label className="Checkout-form-group-label">
                  Street Address
                </label>
                <input
                  className="Checkout-form-group-field"
                  type="text"
                  placeholder="Street Address*"
                  name="streetAdd1"
                  value={billingData.streetAdd1}
                  onChange={handleChange}
                />
              </div>
              <div class="Checkout-form-group">
                <label className="Checkout-form-group-label">
                  Street Address 2
                </label>
                <input
                  className="Checkout-form-group-field"
                  type="text"
                  placeholder="Street Address line 2 (Apt, Suite, etc..)*"
                  name="streetAdd2"
                  value={billingData.streetAdd2}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div class="Checkout-form-row">
              <div class="Checkout-form-group">
                <label className="Checkout-form-group-label">Landmark</label>
                <input
                  className="Checkout-form-group-fieldmark"
                  type="text"
                  placeholder="Landmark*"
                  name="landmark"
                  value={billingData.landmark}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div class="Checkout-form-row">
              <div class="Checkout-form-group">
                <label className="Checkout-form-group-label">State</label>
                <select
                  className="Checkout-form-group-option"
                  id="state"
                  name="state"
                  value={billingData.state}
                  onChange={handleChange}
                >
                  <option value="State">State*</option>
                  <option value="Andaman and Nicobar Islands">
                    Andaman and Nicobar Islands
                  </option>
                  <option value="Andhra Pradesh">Andhra Pradesh</option>
                  <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                  <option value="Assam">Assam</option>
                  <option value="Bihar">Bihar</option>
                  <option value="Chandigarh">Chandigarh</option>
                  <option value="Chattisgarh">Chattisgarh</option>
                  <option value="Dadra and Nagar Haveli">
                    Dadra and Nagar Haveli
                  </option>
                  <option value="Daman and Diu">Daman and Diu</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Goa">Goa</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Haryana">Haryana</option>
                  <option value="Himachal Pradesh">Himachal Pradesh</option>
                  <option value="Jammu and Kashmir">Jammu and Kashmir</option>
                  <option value="Jharkhand">Jharkhand</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Kerala">Kerala</option>
                  <option value="Ladakh">Ladakh</option>
                  <option value="Lakshadweep">Lakshadweep</option>
                  <option value="Madhya Pradesh">Madhya Pradesh</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Manipur">Manipur</option>
                  <option value="Meghalaya">Meghalaya</option>
                  <option value="Mizoram">Mizoram</option>
                  <option value="Nagaland">Nagaland</option>
                  <option value="Odisha">Odisha</option>
                  <option value="Puducherry">Puducherry</option>
                  <option value="Punjab">Punjab</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Sikkim">Sikkim</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Telangana">Telangana</option>
                  <option value="Tripura">Tripura</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                  <option value="Uttarakhand">Uttarakhand</option>
                  <option value="West Bengal">West Bengal</option>
                </select>
              </div>
              <div class="Checkout-form-group">
                <label className="Checkout-form-group-label">City</label>
                <input
                  className="Checkout-form-group-field"
                  type="text"
                  placeholder="City*"
                  name="city"
                  value={billingData.city}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div class="Checkout-form-row">
              <div class="Checkout-form-group">
                <label className="Checkout-form-group-label">Postal Code</label>
                <input
                  className="Checkout-form-group-field"
                  type="text"
                  placeholder="Postal Code*"
                  name="postalcode"
                  value={billingData.postalcode}
                  onChange={handleChange}
                />
              </div>
              <div class="Checkout-form-group">
                <label className="Checkout-form-group-label">
                  Phone Number
                </label>
                <input
                  className="Checkout-form-group-field"
                  type="text"
                  placeholder="Phone Number*"
                  name="phnumber"
                  value={billingData.phnumber}
                  onChange={handleChange}
                />
              </div>
            </div>
            {formError && <div className="form-error-message">{formError}</div>}


            <button
              className="address-save-group-button"
              onClick={handleSubmit}
            >
              Save Address
            </button>

            <div className="Checkout-form-shipping-detail">
              <h1 className="Checkout-form-shipping-info">
                Shipping Method
                <span className="shipping-info-msg">?</span>
                <span className="shipping-info-tooltip">
                  Shipping Method Will be Standard
                </span>
              </h1>
            </div>

            <div className="Checkout-form-delivery-detail">
              <h1 className="shipping-info-delivery">Standard Delivery</h1>
              <p className="shipping-info-estimatedays">(5-7 Business days)</p>
              <h1 className="shipping-info-charges">&#8377;0.00</h1>
            </div>

            <button className="Checkout-form-group-button" onClick={onPaypage}>
              Continue to Billing
            </button>
          </div>
        </div>
        <div class="Checkout-right-section">
          <div className="Checkout-form-order">
            <h1 className="Checkout-form-order-summ">Order Summary</h1>

            <div className="Checkout-form-order-detail">
              <h1 className="Checkout-form-detail-order-summ">Order Summary</h1>
              <h1 className="Checkout-form-detail-order-price">
                &#8377; {formatNumberWithCommas(cartTotal.toFixed(2))}
              </h1>
            </div>

            <div className="Checkout-form-order-detail">
              <h1 className="Checkout-form-detail-order-shipping">Shipping</h1>
              <h1 className="Checkout-form-detail-order-fee">Free</h1>
            </div>

            <div className="Checkout-form-order-detail">
              <h1 className="Checkout-form-detail-order-discount">Discount</h1>
              <h1 className="Checkout-form-detail-order-discountp">
                &#8377; {formatNumberWithCommas(discount.toFixed(2))}
              </h1>
            </div>

            <div className="Checkout-form-detail-bottomb"></div>

            <div className="Checkout-form-order-total">
              <h1 className="Checkout-form-order-tot">Total</h1>
              <h1 className="Checkout-form-detail-order-tot">
                &#8377; {formatNumberWithCommas(total.toFixed(2))}
              </h1>
            </div>
            <p className="Checkout-form-order-gst">(Price Inclusive of GST)</p>
          </div>

          <div className="couponcodes">
            <h1 className="couponcode-h1">{coupon[index1]}</h1>
          </div>

          <div>
            <div className="Checkout-promo-code" onClick={toggleForm}>
              <h1 className="Checkout-promo-code-head">
                Enter Promo Code <span>{showForm ? "\u25B2" : "\u25BC"}</span>
              </h1>
              {showForm && (
                <div className="promo-code-form" onClick={stopPropagation}>
                  <input
                    type="text"
                    placeholder="Enter promo code"
                    className="promo-code-input"
                    onClick={stopPropagation}
                    onChange={handlePromoCodeChange}
                  />
                  <button className="submit-button" onClick={applyPromoCode}>
                    Submit
                  </button>
                </div>
              )}
            </div>

            {showPopup && (
              <div className="coupon-popup-overlay">
                <div className="coupon-popup-container">
                  <label>Congratulations!!</label>
                  <div className="coupon-del-underline"></div>
                  <h1>
                    Your Coupon <span>{redeemedPromoCode}</span> Has been
                    Redeemed Successfully
                  </h1>
                  <h1>
                    Discount: <span>&#8377;{redeemedDiscount}</span>
                  </h1>
                  <div className="coupon-popup-buttons">
                    <button
                      className="coupon-cancel-button"
                      onClick={closePopup}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}

            {invalidPromoCode && (
              <div className="coupon-error-popup-overlay">
                <div className="coupon-error-popup-container">
                  <label>OOPS!!</label>
                  <div className="coupon-error-del-underline"></div>
                  <h1>
                    OOPS!! Looks Like You Have Entered a Invalid Promo code.
                  </h1>
                  <div className="coupon-error-popup-buttons">
                    <button
                      className="coupon-error-cancel-button"
                      onClick={closePopup}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}

            {emptyPromoCode && (
              <div className="coupon-error-popup-overlay">
                <div className="coupon-error-popup-container">
                  <label>OOPS!!</label>
                  <div className="coupon-error-del-underline"></div>
                  <h1>
                    Please ensure that the promo code is entered in the field.
                    Thank you.
                  </h1>
                  <div className="coupon-error-popup-buttons">
                    <button
                      className="coupon-error-cancel-button"
                      onClick={closePopup}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="Checkout-form-product-detail">
            {items.map((item) => (
              <div key={item.id}>
                <h1 className="Checkout-form-product-name">
                  {item.productName}
                </h1>
                <div className="Checkout-form-productinfo">
                  <img
                    className="checkout-form-product-img"
                    src={item.productImg}
                    alt=""
                  />
                  <h1 className="checkout-form-product-mn">
                    Item :- <span>{item.ModelName}</span>
                  </h1>
                </div>
                <div className="checkout-form-product-adddetails">
                  <h1 className="checkout-form-product-Each">Each</h1>
                  <h1 className="checkout-form-product-qty">Qty</h1>
                  <h1 className="checkout-form-product-ptotal">Total</h1>
                </div>

                <div className="checkout-form-product-adddetails">
                  <h1 className="checkout-form-product-Each">
                    &#8377; {formatNumberWithCommas(item.productPrice)}
                  </h1>
                  <h1 className="checkout-form-product-nqty">
                    {item.quantity}
                  </h1>
                  <h1 className="checkout-form-product-tprice">
                    &#8377;{" "}
                    {formatNumberWithCommas(
                      (
                        item.productPrice * item.quantity -
                        item.quantity * calculate()
                      ).toFixed(2)
                    )}
                  </h1>
                </div>

                <div className="checkout-form-product-underliness"></div>
              </div>
            ))}
          </div>

          <div className="Checkout-form-order-contactus">
            <div className="Checkout-form-order-telephone">
              <GiRotaryPhone></GiRotaryPhone>
            </div>
            <h1 className="Checkout-form-order-contact">
              Need Help? <span>Call</span> <a href="##">0008009190951</a>
            </h1>
          </div>
        </div>
      </div>

      <div className="Checkout-form-footer-underline"></div>

      <Footer />
    </div>
  );
}

export default Checkout;
