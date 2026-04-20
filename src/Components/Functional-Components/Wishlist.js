import { useWishlist } from "react-use-wishlist";
import { useCart } from "react-use-cart";
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import "./Wishlist.css";
import { BsBagCheckFill } from "react-icons/bs";
import { MdDelete } from "react-icons/md";
import { Link, useParams } from "react-router-dom";
import emptywishlist from "../Assets/wishlist_empty.png";

import Navbar from "./Navbar";
function Wishlist() {
  
  const { addItem } = useCart();

  const { isWishlistEmpty, totalWishlistItems, items, removeWishlistItem } =
    useWishlist();

  const { id } = useParams();
  const searchRef = useRef();

  console.log("Id fetch", id);
  const [info, setInfo] = useState([]);

  const [message, setMessage] = useState("");
  const [messageColor, setMessageColor] = useState("");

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
        };
        setInfo(productData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, [id]);

  function searchHandle() {
    const search = searchRef.current.value.toLowerCase();
    const data = Object.values(info).filter((data) =>
      data.productName.toLowerCase().includes(search)
    );
    setInfo(data);
  }

  if (isWishlistEmpty)
    return (
      <div>
        <Navbar />
        <div className="Empty">
          <h1 className="wishlist-heading">My Wishlist</h1>
          <h1 className="wishlist-product-count">
            {totalWishlistItems} Products
          </h1>

          <img className="emptywishimg" src={emptywishlist} alt="" />
          <h1 className="empty-wish"> Your Wishlist Is Feeling Empty! </h1>
          <label className="empty-wish-lbl">
            Collect your favorites, review, and.
          </label>
          <label className="empty-wish-lbl1">
            seamlessly move them from wishlist to bag
          </label>
          <a className="backtoshopWish" href="/Shop">
            Continue shopping
          </a>
        </div>
      </div>
    );

  const handleMoveToCart = (product_details) => {
    // Ensure that the product_details object contains an `id` property
  
    addItem(product_details);
    removeWishlistItem(product_details.id)
  };
  // const handleMoveToCart = (product_details) => {
  //   setMessage(
  //     <>
  //       <BsBagCheckFill className='BsBagCheckFill' />
  //       <span>Product successfully Moved to cart</span>
  //     </>
  //   );
  //   if (!product_details.price) {
  //     console.error("Product price is missing.");
  //     return;
  //   }
  //   addItem(product_details)
  //   setMessageColor('green');

  //   // Add logic to move the product to the cart
  //   setTimeout(() => {
  //     setMessage('');
  //   }, 5000);
  // };

  const handleRemoveFromWishlist = (id) => {
    setMessage(
      <>
        <MdDelete className="MdDelete" />
        <span>Product has been removed from the wishlist</span>
      </>
    );
    removeWishlistItem(id);
    setMessageColor("red");
    // Add logic to remove the product from the wishlist
    setTimeout(() => {
      setMessage("");
    }, 5000);
  };

  return (
    <div>
      <Navbar />

      {message && (
        <div
          className={`wishlist-custom-message slide-in-from-top ${messageColor}`}
        >
          {message}
        </div>
      )}

      <h1 className="wishlist-heading">My Wishlist</h1>
      <h1 className="wishlist-product-count">{totalWishlistItems} Products</h1>

      <div class="wishlist-items-container">
        {items.map((item) => (
          <div class="wishlist-product-info" key={item.id}>
            <img src={item.productImg} alt="Product 1" />
            <div class="wishlist-product-details">
              <div class="wishlist-product-brand">{item.brandName}</div>
              <div class="wishlist-product-title">{item.ProductInfo}</div>
              <div class="wishlist-product-price">₹ {item.productPrice}</div>

              <div className="wishlist-product-Cart-Remove">
                <button
                  className="wishlist-product-move-Cart"
                  value={item.id}
                  onClick={() => handleMoveToCart(item)}
                >
                  Move to cart
                </button>
                <button
                  className="wishlist-product-remove"
                  onClick={() => handleRemoveFromWishlist(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wishlist;
