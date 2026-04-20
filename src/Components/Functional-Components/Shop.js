import React, { useEffect, useRef, useState } from "react";
import "./Shop.css";
import Navbar from "./Navbar";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import loader from "../Assets/hand-watch.png";

function Shop() {
  const searchRef = useRef();
  const [info, setInfo] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sortingOption, setSortingOption] = useState("default"); // State for sorting option
  const [filterOption, setFilterOption] = useState("Default"); // State for filtering option
  const [noResultFound, setNoResultFound] = useState(false); // State for showing no result found message
  const [genderFilterOption, setGenderFilterOption] = useState("Default"); // State for gender filtering option

  function fetchData() {
    setIsLoading(true);
    axios.get("https://chronomiles-cb0f0-default-rtdb.firebaseio.com/Product.json")
      .then(response => {
        setInfo(response.data);
      })
      .catch(error => {
        console.error("Error fetching data:", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }
  
  useEffect(() => {
    fetchData();
  }, []);
  
  function searchHandle() {
    const search = searchRef.current.value.trim().toLowerCase();
    if (search === "") {
      // If search is empty, reset the info state to original data
      fetchData();
      setNoResultFound(false); // Reset the noResultFound state
    } else {
      const data = Object.values(info).filter((data) =>
        data.productName.toLowerCase().includes(search)
      );
      setInfo(data);
      setNoResultFound(data.length === 0); // Set no result found state based on search result
    }
  }
  

  const filterProductsByGender = (products) => {
    switch (genderFilterOption) {
      case "Men's":
        // Filter products for men
        return products.filter((product) => product.Gender === "Men");
      case "Women's":
        // Filter products for women
        return products.filter((product) => product.Gender === "Women");
      case "Kid's":
        // Filter products for kids
        return products.filter((product) => product.Gender === "Kids");
      default:
        return products; // No gender filter
    }
  };


  const filterProductsByBrand = (products) => {
    if (filterOption !== "Default") {
      return products.filter((product) => product.brand === filterOption);
    } else {
      return products;
    }
  };

  const sortProducts = () => {
    switch (sortingOption) {
      case "price-low-high":
        return products.slice().sort((a, b) => a.price - b.price);
      case "price-high-low":
        return products.slice().sort((a, b) => b.price - a.price);
      case "newest":
        // Implement sorting by newest arrivals if applicable
        return products.slice();
      case "popularity":
        // Implement sorting by popularity if applicable
        return products.slice().sort((a, b) => a.popularity - b.popularity); // Reversed the sorting order
      case "bestseller":
        // Implement sorting by bestseller if applicable
        return products.slice().sort((a, b) => b.bestseller - a.bestseller);
      default:
        return products.slice(); // Default: no sorting
    }
  };

  const products = Object.entries(info).map(([id, product]) => ({
    ...product,
    id: product.uuid,
    productName: product.productName,
    description: product.productDesc,
    brand: product.brandName,
    price: product.productPrice,
    image: product.productImg,
  }));

  const handleViewDetails = (uuid) => {
    // Handle the view details action here
    console.log("View details for product with UUID:", uuid);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  const Navigate = useNavigate();
  const prodesc = (id) => {
    Navigate(`/Productdescription/${id}`);
  };

  const formatNumberWithCommas = (number) => {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <div>
      <Navbar />
      <div className="shop-container">
        <div className="shop-title-bar">
          <h1>
            Showing All {Object.keys(info).length} Results
          </h1>
          <div className="search-and-sort">
            <input
              type="text"
              ref={searchRef}
              onChange={searchHandle}
              placeholder="Search..."
            />
            <div className="custom-select-wrapper">
              <div className="custom-select">
                <span></span>
                <div className="custom-select-arrow"></div>
                <select
                  required
                  onChange={(e) => setSortingOption(e.target.value)}
                >
                  <option value="" disabled selected hidden>
                    Sort By
                  </option>
                  <option value="Default">Default</option>
                  <option value="price-low-high">Price: Low to High</option>
                  <option value="price-high-low">Price: High to Low</option>
                  <option value="newest">Newest Arrivals</option>
                  <option value="popularity">Popularity</option>
                  <option value="bestseller">Bestseller</option>
                </select>
              </div>
              <div className="custom-select-options">
                <div className="custom-select-option" data-value="default">
                  Default
                </div>
                <div
                  className="custom-select-option"
                  data-value="price-low-high"
                >
                  Price: Low to High
                </div>
                <div
                  className="custom-select-option"
                  data-value="price-high-low"
                >
                  Price: High to Low
                </div>
                <div className="custom-select-option" data-value="newest">
                  Newest Arrivals
                </div>
                <div className="custom-select-option" data-value="popularity">
                  Popularity
                </div>
                <div className="custom-select-option" data-value="bestseller">
                  Bestseller
                </div>
              </div>
            </div>

            <div className="custom-select-wrapper">
              <div className="custom-select">
                <span></span>
                <div className="custom-select-arrow"></div>
                <select
                  required
                  onChange={(e) => setGenderFilterOption(e.target.value)}
                >
                  <option value="" disabled selected hidden>
                    Filter By
                  </option>
                  <option value="Default">Default</option>
                  <option value="Men's">Men's</option>
                  <option value="Women's">Women's</option>
                  <option value="Kid's">Kid's</option>
                </select>
              </div>
              <div className="custom-select-options">
                <div className="custom-select-option" data-value="Default">
                  Default
                </div>
                <div className="custom-select-option" data-value="Men's">
                  Men's
                </div>
                <div className="custom-select-option" data-value="Women's">
                  Women's
                </div>
                <div className="custom-select-option" data-value="Kid's">
                  Kid's
                </div>
              </div>
            </div>

            <div className="custom-select-wrapper">
              <div className="custom-select">
                <span></span>
                <div className="custom-select-arrow"></div>
                <div className="custom-select-arrow"></div>
                <select
                  required
                  onChange={(e) => setFilterOption(e.target.value)}
                >
                  <option value="" disabled selected hidden>
                    Shop By Brands
                  </option>
                  <option value="Default">All</option>
                  <option value="Titan">Titan</option>
                  <option value="Timex">Timex</option>
                  <option value="Fossil">Fossil</option>
                  <option value="Casio">Casio</option>
                  <option value="Omega">Omega</option>
                  <option value="Movado">Movado</option>
                  <option value="Seiko">Seiko</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Alexandre Christie">Alexandre Christie</option>
                  <option value="Sylvi">Sylvi</option>
                  <option value="Tissot">Tissot</option>
                  <option value="Kenneth Cole">Kenneth Cole</option>
                  <option value="Amazfit">Amazfit</option>
                  <option value="Fastrack">Fastrack</option>
                  <option value="Sonata">Sonata</option>
                </select>
              </div>
              <div className="custom-select-options">
                <div className="custom-select-option" data-value="Default">
                  All
                </div>

                <div className="custom-select-option" data-value="Titan">
                  Titan
                </div>
                <div className="custom-select-option" data-value="Timex">
                  Timex
                </div>
                <div className="custom-select-option" data-value="Fossil">
                  Fossil
                </div>
                <div className="custom-select-option" data-value="Casio">
                  Casio
                </div>
                <div className="custom-select-option" data-value="Seiko">
                  Seiko
                </div>

                <div className="custom-select-option" data-value="Movado">
                  Movado
                </div>

                <div className="custom-select-option" data-value="Omega">
                  Omega
                </div>

                <div className="custom-select-option" data-value="Diesel">
                  Diesel
                </div>

                <div
                  className="custom-select-option"
                  data-value="Alexandre Christie"
                >
                  Alexandre Christie
                </div>

                <div className="custom-select-option" data-value="Sylvi">
                  Sylvi
                </div>

                <div className="custom-select-option" data-value="Tissot">
                  Tissot
                </div>

                <div className="custom-select-option" data-value="Kenneth Cole">
                  Kenneth Cole
                </div>

                <div className="custom-select-option" data-value="Amazfit">
                  Amazfit
                </div>

                <div className="custom-select-option" data-value="Fastrack">
                  Fastrack
                </div>

                <div className="custom-select-option" data-value="Sonata">
                  Sonata
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="shop-card-row">
        {filterProductsByGender(filterProductsByBrand(sortProducts(products))).length === 0 ? (
            <div className="no-result-message">No Result found</div>
          ) : (
            filterProductsByGender(filterProductsByBrand(sortProducts(products))).map((data, index) => (
    <div className="shop-card" key={index}>
      {sortingOption === "popularity" && (
        <label className="sorting-status">Popularity</label>
      )}
      {sortingOption === "bestseller" && (
        <label className="sorting-status">Bestseller</label>
      )}

      <img className="shop-image" src={data.image} alt="Product" />
      <div className="shop-details">
        <h1 className="product-brand-badge">
          Brand: {data.brand}
        </h1>
        <div className="shop-name">{data.productName}</div>
        <div className="shop-price">
          &#8377; {formatNumberWithCommas(data.price)}
        </div>
        <div className="shop-overlay">
          <div className="shop-p-name">{data.productName}</div>
          <div className="shop-p-price-gender">
  <div className="shop-p-price">
    <span>&#8377;</span> {formatNumberWithCommas(data.price)}
  </div>
  <h1 className="shop-g-name">
    Gender: <span className="gender">{data.Gender}</span>
  </h1>
</div>


          <div className="shop-description">{data.description}</div>
          <button
            onClick={() => prodesc(data.id)}
            className="shop-p-btn"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  ))
)}
          {isLoading && (
            <div className="loading-overlay">
              <div className="loading-animation">
                <img src={loader} alt="loading..." />
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Shop;
