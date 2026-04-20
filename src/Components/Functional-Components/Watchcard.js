import React, { useEffect, useRef } from "react";
import { useState } from "react";

import "./Watchcard.css";

import fossil from "../Assets/Fossil.jpg";
import loader from "../Assets/hand-watch.png";
import axios from "axios";

function Watchcard() {
  const [showPopup, setShowPopup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [bottomProducts, setBottomProducts] = useState([]);
  const searchRef = useRef();
  const [info, setInfo] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(
          "https://chronomiles-cb0f0-default-rtdb.firebaseio.com/Product.json"
        );
        const productsData = response.data;
        const productsArray = Object.values(productsData);
        const top3Products = productsArray.slice(0, 3);
        const bottom3Products = productsArray.slice(-3);
        setTopProducts(top3Products);
        setBottomProducts(bottom3Products);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  function searchHandle() {
    const search = searchRef.current.value.toLowerCase();
    const data = products.filter((product) =>
      product.productName.toLowerCase().includes(search)
    );
    setProducts(data);
  }

  // const openPopup = (data) => {
  //   setIsLoading(true);
  //   setTimeout(() => {
  //     setIsLoading(false);
  //     setShowPopup(data);
  //   }, 2000);
  // };

  const openPopup = (data) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    setShowPopup(data);
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  const formatNumberWithCommas = (number) => {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <div>
      <h2>Explore Chronomile's</h2>

      <div className="card-row">
      {topProducts.map((data, index) => (
          
          <div className="product-card" key={index}>
            <div className="border">
              <img src={data.productImg} alt="" className="product-image" />
              <span className="badge">{data.badge}</span>
              <div className="buttons">
                <button className="quick-view" onClick={() => openPopup(data)}>
                  Quick View
                </button>
              </div>
            </div>
            <div className="product-details">
              <p className="product-name">{data.ProductInfo}</p>
              <p className="product-price">
                &#8377; {formatNumberWithCommas(data.productPrice)}
              </p>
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

        {showPopup && (
          <div className="Product-row-quickview-popup active">
            <button className="product-row-close-btn" onClick={closePopup}>
              X
            </button>
            <div className="Product-row-row">
              <div className="Product-row-left-section">
                <img
                  src={showPopup.productImg}
                  alt=""
                  className="Product-row-popup-image"
                />
              </div>
              <div className="Product-row-right-section">
                <h1 className="Product-row-popup-model-no">
                  Model No: <span>{showPopup.ModelName}</span>
                </h1>
                <div className="product-row-quickview-underline"></div>
                <h1 className="Product-row-popup-model-name">
                  Brand Name: <span>{showPopup.brandName}</span>
                </h1>
                <h1 className="Product-row-popup-description">
                  Description: <span>{showPopup.ProductInfo}</span>
                </h1>
                <div className="product-row-quickview-option">
                  <h1 className="Product-row-popup-color">
                    Color:- <span>{showPopup.Color}</span>
                  </h1>
                  <h1 className="Product-row-popup-badge">
                    Badge:- <span>{showPopup.badge}</span>
                  </h1>
                </div>
                <div className="product-row-quickview-underline-bottom"></div>
                <h1 className="Product-row-exploreh1">
                  Price:- &#8377; {showPopup.productPrice}
                </h1>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="fossil-banner">
        <img className="fossil-img" src={fossil} alt="Fossil" />
        <label className="fossil-txt">
          From vintage-inspired designs to modern smartwatches, there's a Fossil
          style for everyone..
        </label>
        <button className="fossil-btn">Explore Fossil</button>
      </div>

      {/* Product-section-2 */}

      <h2 className="productheading">More to Love</h2>

      <div className="card-row">
      {bottomProducts.map((data, index) => (
          <div className="product-card" key={index}>
            {" "}
            {/* Remember to add key attribute */}
            <div className="border">
              <img src={data.productImg} alt="" className="product-image" />
              <span className="badge">{data.badge}</span>
              <div className="buttons">
                <button className="quick-view" onClick={() => openPopup(data)}>
                  Quick View
                </button>
              </div>
            </div>
            <div className="product-details">
              <p className="product-name">{data.ProductInfo}</p>
              <p className="product-price">
                &#8377; {formatNumberWithCommas(data.productPrice)}
              </p>
            </div>
          </div>
        ))}

        {showPopup && (
          <div className="Product-row-quickview-popup active">
            <button className="product-row-close-btn" onClick={closePopup}>
              X
            </button>
            <div className="Product-row-row">
              <div className="Product-row-left-section">
                <img
                  src={showPopup.productImg}
                  alt=""
                  className="Product-row-popup-image"
                />
              </div>
              <div className="Product-row-right-section">
                <h1 className="Product-row-popup-model-no">
                  Model No: <span>{showPopup.ModelName}</span>
                </h1>
                <div className="product-row-quickview-underline"></div>
                <h1 className="Product-row-popup-model-name">
                  Brand Name: <span>{showPopup.brandName}</span>
                </h1>
                <h1 className="Product-row-popup-description">
                  Description: <span>{showPopup.ProductInfo}</span>
                </h1>
                <div className="product-row-quickview-option">
                  <h1 className="Product-row-popup-color">
                    Color:- <span>{showPopup.Color}</span>
                  </h1>
                  <h1 className="Product-row-popup-badge">
                    Badge:- <span>{showPopup.badge}</span>
                  </h1>
                </div>
                <div className="product-row-quickview-underline-bottom"></div>
                <h1 className="Product-row-exploreh1">
                  Price:- &#8377; {showPopup.productPrice}
                </h1>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Watchcard;
