import React, { useEffect, useRef, useState } from "react";
import "./Productdescription.css";
import Navbar from "./Navbar";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { CiHeart } from "react-icons/ci";
import Footer from "./Footer";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { useCart } from "react-use-cart";
import { useWishlist } from "react-use-wishlist";
import loader from "../Assets/hand-watch.png";

function Productdescription() {
  const { addItem } = useCart();

  const { addWishlistItem, isInWishlist } = useWishlist(); // Added isInWishlist function

  const [cartSaved, setCartSaved] = useState(false);
  const [wishlistSaved, setWishlistSaved] = useState(false);

  const { id } = useParams();

  console.log("Id fetch", id);

  const searchRef = useRef();
  const [info, setInfo] = useState([]);
  const [addedToWishlist, setAddedToWishlist] = useState(false); // Added state to track if product is added to wishlist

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
        setAddedToWishlist(isInWishlist(id)); // Check if product is already in wishlist
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, [id, isInWishlist]);

  function searchHandle() {
    const search = searchRef.current.value.toLowerCase();
    const data = Object.values(info).filter((data) =>
      data.productName.toLowerCase().includes(search)
    );
    setInfo(data);
  }

  const handleAddToCart = (product_details) => {
    // Ensure that the product_details object contains an `id` property
    if (!product_details.price) {
      console.error("Product price is missing.");
      return;
    }
    addItem(product_details);
    setCartSaved(true);
    setTimeout(() => {
      setCartSaved(false);
    }, 3000);
  };

  const handleAddToWishlist = (product_details) => {
    // Ensure that the product_details object contains an `id` property
    if (!product_details.price) {
      console.error("Product price is missing.");
      return;
    }
    addWishlistItem(product_details);
    setWishlistSaved(true);
    setTimeout(() => {
      setWishlistSaved(false);
    }, 3000);
    setAddedToWishlist(true); // Set addedToWishlist to true when product is added
  };

  const formatNumberWithCommas = (number) => {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <div>
      <Navbar />

      <div className="desc-row">
        <div className="desc-slider">
          <AliceCarousel
            autoPlay={false}
            infinite={false}
            animationType="slide"
            autoPlayInterval={3000}
            disableButtonsControls={true}
          >
            {/* Banner-1 */}
            <div className="image-container">
              <img src={info.productImg1} alt="" />
            </div>

            {/* Banner-2 */}
            <div className="image-container">
              <img src={info.productImg2} alt="" />
            </div>

            {/* Banner-3 */}
            <div className="image-container">
              <img src={info.productImg3} alt="" />
            </div>

            {/* Banner-3 */}
            <div className="image-container">
              <img src={info.productImg4} alt="" />
            </div>

            {/* Banner-4 */}
            <div className="image-container">
              <img src={info.productImg5} alt="" />
            </div>
          </AliceCarousel>
        </div>

        <div className="desc-box">
          <h5 className="model-name">Model-Name:- {info.ModelName}</h5>
          <div className="model-underline"></div>

          <h1 className="model-desc">{info.ProductInfo}</h1>

          <div className="det-row">
            <h3 className="gender-desc">{info.Suitablefor}</h3>
            <h3 className="color-desc">
              Color:- <span>{info.Color}</span>
            </h3>
          </div>

          <h1 className="desc-price">
            &#x20B9; {info.productPrice}{" "}
            <span className="desc-dis">&#x20B9; {info.DiscountPrice}</span>
          </h1>

          <div className="colour-desc">
            <h4 className="input-id">COLOURS AVAILABLE:</h4>
            <img className="color-image" src={info.ColorAvail} alt="" />
          </div>

          <div className="btns-row">
            <CiHeart
              className={`wishlist-btn ${
                addedToWishlist ? "added-to-wishlist" : ""
              }`}
              onClick={() => handleAddToWishlist(info)}
            />
            <div
              className="cart-wishlist-saved-custom-message"
              style={{ visibility: wishlistSaved ? "visible" : "hidden" }}
            >
              <p>Item Moved to your Wishlist!</p>
            </div>
            <button
              className="desc-btn"
              value={info.id}
              onClick={() => handleAddToCart(info)}
            >
              Add to Cart
            </button>
          </div>

          <div
            className="cart-wishlist-saved-custom-message"
            style={{ visibility: cartSaved ? "visible" : "hidden" }}
          >
            <p>Item added to your Cart!</p>
          </div>
        </div>
      </div>

      <div className="left-desc">
        <img src={info.productImg1} alt="" />
        <img src={info.productImg2} alt="" />
        <img src={info.productImg3} alt="" />
      </div>
      <div className="middle-desc">
        <img src={info.productImg4} alt="" />
        <img src={info.productImg5} alt="" />
      </div>

      <div className="product-description">
        <h1 className="description">Product Description</h1>

        <div className="productunderline"></div>

        <h3 className="prodesc">{info.ProDescription}</h3>
      </div>

      <h1 className="description">Product Details</h1>

      <div className="productunderline"></div>

      {/* Description-1 */}

      <div className="prodetail-row">
        <div className="top-1">
          <h1 className="main-heading">Display Brand</h1>
          <h3 className="brand-name-h3">{info.brandName}</h3>
        </div>

        <div className="top-2">
          <h1 className="main-heading">Name</h1>
          <h3 className="brand-name-h3">{info.Name}</h3>
        </div>

        <div className="top-3">
          <h1 className="main-heading">Gender</h1>
          <h3 className="brand-name-h3">{info.Gender}</h3>
        </div>

        <div className="top-4">
          <h1 className="main-heading">Glass Material</h1>
          <h3 className="brand-name-h3">{info.GlassMaterial}</h3>
        </div>
      </div>

      {/* Description-2 */}

      <div className="prodetail-row">
        <div className="top-1">
          <h1 className="main-heading">Warranty Period</h1>
          <h3 className="brand-name-h3">{info.WarrantyP}</h3>
        </div>

        <div className="top-2">
          <h1 className="main-heading">Warranty Detail</h1>
          <h3 className="brand-name-h3">{info.WarrantyD}</h3>
        </div>

        <div className="top-3">
          <h1 className="main-heading">Strap Material</h1>
          <h3 className="brand-name-h3">{info.StrapMaterial}</h3>
        </div>

        <div className="top-4">
          <h1 className="main-heading">Strap Color</h1>
          <h3 className="brand-name-h3">{info.StrapColor}</h3>
        </div>
      </div>

      {/* Description-3 */}

      <div className="prodetail-row">
        <div className="top-1">
          <h1 className="main-heading">Function</h1>
          <h3 className="brand-name-h3">{info.WFunction}</h3>
        </div>

        <div className="top-2">
          <h1 className="main-heading">Lock Mechanism</h1>
          <h3 className="brand-name-h3">{info.LockMechanism}</h3>
        </div>

        <div className="top-3">
          <h1 className="main-heading">Movement</h1>
          <h3 className="brand-name-h3">{info.Movement}</h3>
        </div>

        <div className="top-4">
          <h1 className="main-heading">Collection</h1>
          <h3 className="brand-name-h3">{info.Collection}</h3>
        </div>
      </div>

      <h3 className="prodesc">{info.AdditionalDesc}</h3>

      <div className="productunderline"></div>

      <Footer />
    </div>
  );
}

export default Productdescription;
