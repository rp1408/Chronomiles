import React, { useState, useEffect } from "react";

import img from "../Assets/Formen.jpg";
import img5 from "../Assets/Forwomen.jpg";
import { CiSearch } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";
import loader from "../Assets/hand-watch.png";
import {
  getDocs,
  getFirestore,
  collection,
  query,
  where,
} from "firebase/firestore";
import { initializeApp } from "firebase/app";
import "./Productsrow.css";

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

function Productsrow() {
  const [showPopup, setShowPopup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [collections, setOrder] = useState([]);
  const [productDetail, setProductDetail] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const fetchCollection = async () => {
      const ACCollection = collection(db, "ACCollection");
      const querySnapshot = await getDocs(ACCollection);
      const collectionData = querySnapshot.docs.map((doc) => doc.data());
      setOrder(collectionData);
    };
    fetchCollection();
  }, []);

  const openPopup = (product) => {
    setSelectedProduct(product);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setShowPopup(true);
    }, 2000);
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <div>
      <div className="men-container">
        {/* Left Section */}
        <div className="left-product">
          <p>Watches for him</p>
          <img className="menimg" src={img} alt="" />
        </div>

        {/* Right Section */}

        <div className="right-product">
          <div className="top-product">
            {collections.slice(1, 5).filter((watch) => watch.PGender === "Men's Watch").map((collection, index) => (
              <div className="alldetails" key={index}>
                <div className="main-image-container">
                  <img
                    src={collection.ProductImg}
                    alt=""
                    className="main-image"
                  />
                  <div className="hover-images">
                    <div
                      className="tooltip-container"
                      onClick={() => openPopup(collection)}
                    >
                      <CiSearch className="hover-image" />
                      <span className="tooltip-text">Quick View</span>
                    </div>
                    <div className="tooltip-container">
                      <CiShoppingCart className="hover-image" />
                      <span className="tooltip-text">Wishlist</span>
                    </div>
                  </div>
                </div>
                <div className="product-brief">
                  <p className="m-brief">{collection.AddDesc}</p>
                  <p className="m-price">&#8377; {collection.PPrice}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="loading-overlay">
                <div className="loading-animation">
                  <img src={loader} alt="loading..." />
                </div>
              </div>
            )}

            {showPopup && selectedProduct && (
              <div className="Product-row-quickview-popup active">
                <button className="product-row-close-btn" onClick={closePopup}>
                  X
                </button>
                <div className="Product-row-row">
                  <div className="Product-row-left-section">
                    <img
                      src={selectedProduct.ProductImg}
                      alt=""
                      className="Product-row-popup-image"
                    />
                  </div>
                  <div className="Product-row-right-section">
                    <h1 className="Product-row-popup-model-no">
                      Model No: <span>{selectedProduct.ModelName}</span>
                    </h1>
                    <div className="product-row-quickview-underline"></div>
                    <h1 className="Product-row-popup-model-name">
                      Model Name: <span>{selectedProduct.ProductInfos}</span>
                    </h1>
                    <h1 className="Product-row-popup-description">
                      Description: <span>{selectedProduct.AddDesc}</span>
                    </h1>
                    <div className="product-row-quickview-option">
                      <h1 className="Product-row-popup-color">
                        Color:- <span>{selectedProduct.DColor}</span>
                      </h1>
                      <h1 className="Product-row-popup-badge">
                        Badge:- <span>{selectedProduct.PBadge}</span>
                      </h1>
                    </div>

                    <div className="product-row-quickview-underline-bottom"></div>
                    <h1 className="Product-row-explore-btn">
                      Price:- <span>{selectedProduct.PPrice}</span>
                    </h1>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="bottom-product">
            {collections.slice(0,2).filter((watch) => watch.PGender === "Men's Watch").map((collection, index) => (
              <div className="alldetails" key={index}>
                <div className="main-image-container">
                  <img
                    src={collection.ProductImg}
                    alt=""
                    className="main-image"
                  />
                  <div className="hover-images">
                    <div
                      className="tooltip-container"
                      onClick={() => openPopup(collection)}
                    >
                      <CiSearch className="hover-image" />
                      <span className="tooltip-text">Quick View</span>
                    </div>
                    <div className="tooltip-container">
                      <CiShoppingCart className="hover-image" />
                      <span className="tooltip-text">Wishlist</span>
                    </div>
                  </div>
                </div>
                <div className="product-brief">
                  <p className="m-brief">{collection.AddDesc}</p>
                  <p className="m-price">&#8377; {collection.PPrice}</p>
                </div>
              </div>
            ))}
          </div>

          {isLoading && (
            <div className="loading-overlay">
              <div className="loading-animation">
                <img src={loader} alt="loading..." />
              </div>
            </div>
          )}

          {showPopup && selectedProduct && (
            <div className="Product-row-quickview-popup active">
              <button className="product-row-close-btn" onClick={closePopup}>
                X
              </button>
              <div className="Product-row-row">
                <div className="Product-row-left-section">
                  <img
                    src={selectedProduct.ProductImg}
                    alt=""
                    className="Product-row-popup-image"
                  />
                </div>
                <div className="Product-row-right-section">
                  <h1 className="Product-row-popup-model-no">
                    Model No: <span>{selectedProduct.ModelName}</span>
                  </h1>
                  <div className="product-row-quickview-underline"></div>
                  <h1 className="Product-row-popup-model-name">
                    Model Name: <span>{selectedProduct.ProductInfos}</span>
                  </h1>
                  <h1 className="Product-row-popup-description">
                    Description: <span>{selectedProduct.AddDesc}</span>
                  </h1>
                  <div className="product-row-quickview-option">
                    <h1 className="Product-row-popup-color">
                      Color:- <span>{selectedProduct.DColor}</span>
                    </h1>
                    <h1 className="Product-row-popup-badge">
                      Badge:- <span>{selectedProduct.PBadge}</span>
                    </h1>
                  </div>
                  <div className="product-row-quickview-underline-bottom"></div>
                  <h1 className="Product-row-explore-btn">
                    Price:- <span>{selectedProduct.PPrice}</span>
                  </h1>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* banner-2 */}

      <div className="men-container">
        {/* Left Section */}

        <div className="right-product">
          <div className="top-product">
            {collections.slice(0,5).filter((watch) => watch.PGender === "Women's Watch").map((collection, index) => (
              <div className="alldetails" key={index}>
                <div className="main-image-container">
                  <img
                    src={collection.ProductImg}
                    alt=""
                    className="main-image"
                  />
                  <div className="hover-images">
                    <div
                      className="tooltip-container"
                      onClick={() => openPopup(collection)}
                    >
                      <CiSearch className="hover-image" />
                      <span className="tooltip-text">Quick View</span>
                    </div>
                    <div className="tooltip-container">
                      <CiShoppingCart className="hover-image" />
                      <span className="tooltip-text">Wishlist</span>
                    </div>
                  </div>
                </div>
                <div className="product-brief">
                  <p className="m-brief">{collection.AddDesc}</p>
                  <p className="m-price">&#8377; {collection.PPrice}</p>
                </div>
              </div>
            ))}
          </div>

          {isLoading && (
            <div className="loading-overlay">
              <div className="loading-animation">
                <img src={loader} alt="loading..." />
              </div>
            </div>
          )}

          {showPopup && selectedProduct && (
            <div className="Product-row-quickview-popup active">
              <button className="product-row-close-btn" onClick={closePopup}>
                X
              </button>
              <div className="Product-row-row">
                <div className="Product-row-left-section">
                  <img
                    src={selectedProduct.ProductImg}
                    alt=""
                    className="Product-row-popup-image"
                  />
                </div>
                <div className="Product-row-right-section">
                  <h1 className="Product-row-popup-model-no">
                    Model No: <span>{selectedProduct.ModelName}</span>
                  </h1>
                  <div className="product-row-quickview-underline"></div>
                  <h1 className="Product-row-popup-model-name">
                    Model Name: <span>{selectedProduct.ProductInfos}</span>
                  </h1>
                  <h1 className="Product-row-popup-description">
                    Description: <span>{selectedProduct.AddDesc}</span>
                  </h1>
                  <div className="product-row-quickview-option">
                    <h1 className="Product-row-popup-color">
                      Color:- <span>{selectedProduct.DColor}</span>
                    </h1>
                    <h1 className="Product-row-popup-badge">
                      Badge:- <span>{selectedProduct.PBadge}</span>
                    </h1>
                  </div>
                  <div className="product-row-quickview-underline-bottom"></div>
                  <h1 className="Product-row-explore-btn">
                    Price:- <span>{selectedProduct.PPrice}</span>
                  </h1>
                </div>
              </div>
            </div>
          )}

          <div className="bottom-product">
            {collections.slice(5,8).filter((watch) => watch.PGender === "Women's Watch").map((collection, index) => (
              <div className="alldetails" key={index}>
                <div className="main-image-container">
                  <img
                    src={collection.ProductImg}
                    alt=""
                    className="main-image"
                  />
                  <div className="hover-images">
                    <div
                      className="tooltip-container"
                      onClick={() => openPopup(collection)}
                    >
                      <CiSearch className="hover-image" />
                      <span className="tooltip-text">Quick View</span>
                    </div>
                    <div className="tooltip-container">
                      <CiShoppingCart className="hover-image" />
                      <span className="tooltip-text">Wishlist</span>
                    </div>
                  </div>
                </div>
                <div className="product-brief">
                  <p className="m-brief">{collection.AddDesc}</p>
                  <p className="m-price">&#8377; {collection.PPrice}</p>
                </div>
              </div>
            ))}
          </div>

          {isLoading && (
            <div className="loading-overlay">
              <div className="loading-animation">
                <img src={loader} alt="loading..." />
              </div>
            </div>
          )}

          {showPopup && selectedProduct && (
            <div className="Product-row-quickview-popup active">
              <button className="product-row-close-btn" onClick={closePopup}>
                X
              </button>
              <div className="Product-row-row">
                <div className="Product-row-left-section">
                  <img
                    src={selectedProduct.ProductImg}
                    alt=""
                    className="Product-row-popup-image"
                  />
                </div>
                <div className="Product-row-right-section">
                  <h1 className="Product-row-popup-model-no">
                    Model No: <span>{selectedProduct.ModelName}</span>
                  </h1>
                  <div className="product-row-quickview-underline"></div>
                  <h1 className="Product-row-popup-model-name">
                    Model Name: <span>{selectedProduct.ProductInfos}</span>
                  </h1>
                  <h1 className="Product-row-popup-description">
                    Description: <span>{selectedProduct.AddDesc}</span>
                  </h1>
                  <div className="product-row-quickview-option">
                    <h1 className="Product-row-popup-color">
                      Color:- <span>{selectedProduct.DColor}</span>
                    </h1>
                    <h1 className="Product-row-popup-badge">
                      Badge:- <span>{selectedProduct.PBadge}</span>
                    </h1>
                  </div>
                  <div className="product-row-quickview-underline-bottom"></div>
                  <h1 className="Product-row-explore-btn">
                    Price:- <span>{selectedProduct.PPrice}</span>
                  </h1>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Section */}
        <div className="left-product">
          <p>Watches for her</p>
          <img className="menimg" src={img5} alt="" />
        </div>
      </div>
    </div>
  );
}

export default Productsrow;
