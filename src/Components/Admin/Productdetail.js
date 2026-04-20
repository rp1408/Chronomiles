import React, { useState } from "react";
import "./Productdetail.css";

import logo from "../Assets/Brand-logo/BB.png";
import icon from "../Assets/Brand-logo/bar-chart.png";
import icon1 from "../Assets/Brand-logo/clipboard.png";
import icon2 from "../Assets/Brand-logo/delivery-truck.png";
import icon3 from "../Assets/Brand-logo/user-i.png";
import icon4 from "../Assets/Brand-logo/logout-i.png";
import icon8 from "../Assets/customer-care.png";
import { useNavigate } from "react-router-dom";
import { initializeApp } from "firebase/app";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { v4 as uuidv4 } from "uuid";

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
const db = getFirestore(app);

function Productdetail() {
  const [showPopup, setShowPopup] = useState(false);
  const [addressSaved, setAddressSaved] = useState(false);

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

  const navigateonclickevent = () => {
    Navigate("/Productdetail");
  };

  const navigateonclicklogout = () => {
    Navigate("/AdminLogin");
  };

  const navigateonclickcustomer = () => {
    Navigate("/Customers");
  };

  const navigateonclickcontactus = () => {
    Navigate("/Customercare");
  };

  const [ACCollectionData, setACCollectionData] = useState({
    ModelName: "",
    ProductInfos: "",
    AddDesc: "",
    PPrice: "",
    DColor: "",
    PBadge: "",
    PGender: "",
    ProductImg: null,
    ACCollection: "",
  });

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    setACCollectionData((prevData) => ({
      ...prevData,
      [name]: files ? files[0] : value, // Use files[0] for file input
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const storageRef = ref(storage, `product_images/${uuidv4()}`);
      await uploadBytes(storageRef, ACCollectionData.ProductImg);

      const downloadURL = await getDownloadURL(storageRef);

      await addDoc(collection(db, "ACCollection"), {
        ...ACCollectionData,
        ModelName: ACCollectionData.ModelName,
        ProductInfos: ACCollectionData.ProductInfos,
        AddDesc: ACCollectionData.AddDesc,
        PPrice: ACCollectionData.PPrice,
        DColor: ACCollectionData.DColor,
        PBadge: ACCollectionData.PBadge,
        PGender: ACCollectionData.PGender,
        ProductImg: downloadURL,
        ACCollection: ACCollectionData.ACCollection,
      });
      setAddressSaved(true); // Set state to indicate address saved
      setTimeout(() => {
        setAddressSaved(false); // Hide message after 5 seconds
      }, 3000);
    } catch (error) {
      alert("Error in saving your profile", error);
    }
  };

  return (
    <div>
      <div
        className="add-saved-custom-message"
        style={{ visibility: addressSaved ? "visible" : "hidden" }}
      >
        <p>AC Collection saved successfully!</p>
      </div>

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
            <div className="admin-name">
              <img src={icon3} alt="" /> <span>Krunal Trivedi</span>
            </div>
          </div>

          <div className="product-heading-row">
            <h1 className="producthead">AC - Collection</h1>
          </div>

          <div className="add-productdetail-form">
            <h3>Fill all below information</h3>
            <h3>AC Collection</h3>

            <div className="productdetail-form-row">
              <div
                className="productdetail-form-group"
                style={{ marginRight: "10px" }}
              >
                <label htmlFor="productName">Model Name:</label>
                <input
                  className="productdetail-productsfield"
                  type="text"
                  placeholder="Model Name"
                  name="ModelName"
                  value={ACCollectionData.ModelName}
                  onChange={handleChange}
                />
              </div>
              <div
                className="productdetail-form-group"
                style={{ width: "50%", marginRight: "10px" }}
              >
                <label htmlFor="productBadge">Product Info:</label>
                <input
                  className="productdetail-productsfield"
                  type="text"
                  placeholder="Product Info"
                  name="ProductInfos"
                  value={ACCollectionData.ProductInfos}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="productdetail-form-row">
              <div
                className="productdetail-form-group"
                style={{ width: "97%", marginRight: "10px" }}
              >
                <label htmlFor="productDescription">
                  Additional Description:
                </label>
                <textarea
                  className="productdetail-productstarea"
                  placeholder="Additional Description"
                  name="AddDesc"
                  value={ACCollectionData.AddDesc}
                  onChange={handleChange}
                ></textarea>
              </div>
            </div>

            <div className="productdetail-form-row">
              <div
                className="productdetail-form-group"
                style={{ marginRight: "10px" }}
              >
                <label htmlFor="productName">Product Price:</label>
                <input
                  className="productdetail-productsfield"
                  type="text"
                  placeholder="Product Price"
                  name="PPrice"
                  value={ACCollectionData.PPrice}
                  onChange={handleChange}
                />
              </div>

              <div
                className="productdetail-form-group"
                style={{ marginRight: "10px" }}
              >
                <label htmlFor="ProductImg">Product Img:</label>
                <input
                  className="productsimgchooser"
                  type="file"
                  name="ProductImg"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="productdetail-form-row">
              <div
                className="productdetail-form-group"
                style={{ marginRight: "10px" }}
              >
                <label htmlFor="productName">Dial Color:</label>
                <select
                  className="selectoption-1"
                  id="Warranty-period"
                  name="DColor"
                  value={ACCollectionData.DColor}
                  onChange={handleChange}
                >
                  <option value="category1">Select Dial Color</option>
                  <option>-----------</option>
                  <option value="Classic White">Classic White</option>
                  <option value="Deep Blue">Deep Blue</option>
                  <option value="Elegant Silver">Elegant Silver</option>
                  <option value="Altantic Blue">Altantic Blue</option>
                  <option value="Rich Burgundy">Rich Burgundy</option>
                  <option value="Royal Gold">Royal Gold</option>
                  <option value="Charcoal Gray">Charcoal Gray</option>
                  <option value="Rose Gold">Rose Gold</option>
                  <option value="Navy Blue">Navy Blue</option>
                  <option value="Emerald Green">Emerald Green</option>
                  <option value="Midnight Black">Midnight Black</option>

                  <option>-----------</option>
                </select>
              </div>
              <div
                className="productdetail-form-group"
                style={{ width: "50%", marginRight: "10px" }}
              >
                <label htmlFor="productBadge">Badge:</label>
                <select
                  className="selectoption-1"
                  id="product-category"
                  name="PBadge"
                  value={ACCollectionData.PBadge}
                  onChange={handleChange}
                >
                  <option value="category1">Select Badge</option>
                  <option>----------------------</option>
                  <option value="Precision Craftsmanship">
                    Precision Craftsmanship
                  </option>
                  <option value="Timeless Elegance">Timeless Elegance</option>
                  <option value="Swiss Movement">Swiss Movement</option>
                  <option value="Durability Champion">
                    Durability Champion
                  </option>
                  <option value="Fashion Icon">Fashion Icon</option>
                  <option value="Environmental Responsibility">
                    Environmental Responsibility
                  </option>
                  <option value="Limited Edition">Limited Edition</option>
                  <option value="Innovation Leader">Innovation Leader</option>
                  <option value="Innovation Leader">Innovation Leader</option>
                  <option>----------------------</option>
                </select>
              </div>
            </div>

            <div className="productdetail-form-row">
              <div
                className="productdetail-form-group"
                style={{ marginRight: "10px" }}
              >
                <label htmlFor="productName">Gender:</label>
                <select
                  className="selectoption-1"
                  id="Warranty-period"
                  name="PGender"
                  value={ACCollectionData.PGender}
                  onChange={handleChange}
                >
                  <option value="category1">Select Gender</option>
                  <option>-----------</option>
                  <option value="Men's Watch">Men's Watch</option>
                  <option value="Women's Watch">Women's Watch</option>
                  <option value="Couple">Couple</option>
                  <option>-----------</option>
                </select>
              </div>
              <div
                className="productdetail-form-group"
                style={{ width: "50%", marginRight: "10px" }}
              >
                <label htmlFor="productBadge">Collection:</label>
                <select
                  className="selectoption-1"
                  id="product-category"
                  name="ACCollection"
                  value={ACCollectionData.ACCollection}
                  onChange={handleChange}
                >
                  <option value="Select Collection">Select Collection</option>
                  <option value="AC Collection">AC Collection</option>
                </select>
              </div>
            </div>

            <div className="productdetail-form-row">
              <button
                className="productdetail-addproducts"
                onClick={handleSubmit}
              >
                Publish
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Productdetail;
