import { useCart } from "react-use-cart";
import React from "react";
import "./Cart.css";
import Navbar from "./Navbar";
import { RxCross1 } from "react-icons/rx";
import { CiHeart } from "react-icons/ci";
import { useState } from "react";
import { FaMinus } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import Summary from "../Assets/summary.png";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";
import emptybag from "../Assets/emptybag.png";

function Cart() {
  const { isEmpty, items, updateItemQuantity, removeItem, cartTotal } =
    useCart();

  const { totalItems: count } = useCart();

  const navigate = useNavigate();

  const [showPopup, setShowPopup] = useState(false);

  const removecartitem = (id) => {
    setShowPopup(false);
    removeItem(id);
  };

  const openPopup = () => {
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  const formatNumberWithCommas = (number) => {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  if (isEmpty)
    return (
      <div>
        <Navbar />
        <div className="Empty">
          <img className="emptybagimg" src={emptybag} alt="" />
          <h1 className="empty-cart"> Your Cart is Empty. </h1>
          <label className="empty-cart-lbl">
            There is nothing in your bag.
          </label>
          <label className="empty-cart-lbl1">
            Let's add something new to your collection
          </label>
          <a className="backtoshop" href="/Shop">
            Back to shopping
          </a>
        </div>
      </div>
    );

  const onCheckout = () => {
    navigate("/Checkout");
  };

  return (
    <div>
      <Navbar />

      <div className="cart-container">
        <div className="cart-steps">
          <h2 className="step-1">
            SHOPPING CART <span> ---------- </span>{" "}
          </h2>
          <h2 className="step-2">
            DELIVERY & BILLING ADDRESS <span> ---------- </span>
          </h2>
          <h2 className="step-3">REVIEW & PAYMENTS</h2>
        </div>

        <h1 className="cart-title">Cart({count} Items)</h1>

        <div className="main-cart">
          <div className="main-cart-left">
            <div className="cart-heading">
              <h1 className="heading-1">Product Name</h1>

              <h1 className="heading-2">QTY</h1>

              <h1 className="heading-3">SUBTOTAL</h1>
            </div>
            {items.map((item) => (
              <div className="cart-details" key={item.id}>
                <div className="cart-product-detail">
                  <img src={item.productImg} alt="" />

                  <div className="cartdet">
                    <h1 className="prodetails">{item.brandName}</h1>
                    <h1 className="prodetails-2">{item.Gender}</h1>
                    <h1 className="prodetails-3">{item.ModelName}</h1>
                    <h1 className="prodetails-4">
                      &#8377; {formatNumberWithCommas(item.productPrice)}
                    </h1>

                    <div class="rem-list">
                      {/* <div class="item">
                        <CiHeart class="prodetails-7"></CiHeart>
                        <h1 class="prodetails-5">Move to Wishlist</h1>
                      </div> */}
                      <div class="item">
                        <RxCross1 class="prodetails-8"></RxCross1>
                        <h1
                          class="prodetails-6"
                          onClick={() => {
                            setShowPopup(true);
                          }}
                        >
                          Remove
                        </h1>

                        {showPopup && (
                          <div className="popup-overlay">
                            <div className="popup-container">
                              <label>Delete Item?</label>
                              <div className="del-underline"></div>
                              <h1>
                                Are you sure you want to delete this item from
                                the cart?
                              </h1>
                              <div className="popup-buttons">
                                <button
                                  className="cancel-button"
                                  onClick={closePopup}
                                >
                                  No
                                </button>
                                <button
                                  className="delete-button"
                                  onClick={() => removecartitem(item.id)}
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* QUANTITY */}

                  <div className="qty">
                    <FaMinus
                      className="del-btn"
                      onClick={() => {
                        updateItemQuantity(item.id, item.quantity - 1);
                      }}
                    />
                    <h1 type="text" className="input-txt" readOnly>
                      {item.quantity}{" "}
                    </h1>
                    <FaPlus
                      className="quantity-btn"
                      onClick={() => {
                        updateItemQuantity(item.id, item.quantity + 1);
                      }}
                    />
                  </div>
                  {/* SUBTOTAL */}
                  <div className="subtot">
                    <h1>&#8377; {formatNumberWithCommas(item.productPrice)}</h1>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="main-cart-right">
            <div className="cart-checkout">
              <div className="summ">
                <h1>Order Summary</h1>
                <img src={Summary} alt="" />
              </div>
              <div className="cart-underline"></div>

              <div className="ordersumm">
                <label>Order Value</label>
                <label className="order-price">
                  &#8377; {formatNumberWithCommas(cartTotal)}
                </label>

                {/* {formatNumberWithCommas(orderPrice.toFixed(2))} */}
              </div>

              <div className="ordersumm-1">
                <label>Shipping</label>
                <label className="shipping">FREE</label>
              </div>

              {/* <div className="ordersumm-2">
              <label>Discount</label>
              <label className="dis-price">&#8377;</label>

              {formatNumberWithCommas(discountPrice.toFixed(2))}
            </div> */}

              <div className="cart-underline-bottom"></div>

              <div className="ordersumm-3">
                <label>Grand Total</label>
                <label className="tot-price">
                  &#8377; {formatNumberWithCommas(cartTotal)}
                </label>

                {/* {formatNumberWithCommas((orderPrice - discountPrice).toFixed(2))} */}
              </div>

              <button className="checkout-btn" onClick={() => onCheckout()}>
                Proceed to checkout
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Cart;
