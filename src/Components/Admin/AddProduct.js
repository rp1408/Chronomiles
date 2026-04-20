import React, { useState } from "react";
import { initializeApp } from "firebase/app";
import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
} from "@firebase/storage";
import "./AddProduct.css";
import logo from "../Assets/Brand-logo/BB.png";
import icon from "../Assets/Brand-logo/bar-chart.png";
import icon1 from "../Assets/Brand-logo/clipboard.png";
import icon2 from "../Assets/Brand-logo/delivery-truck.png";
import icon3 from "../Assets/Brand-logo/user-i.png";
import icon4 from "../Assets/Brand-logo/logout-i.png";
import icon8 from "../Assets/customer-care.png";
import { uid } from "uid";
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
const storage = getStorage(app);

function AddProduct() {

  const [productSaved, setProductSaved] = useState(false);


  const Uid = uid();
  const [productdata, setProductdata] = useState({
    productName: "",
    brandName: "",
    productDesc: "",
    productPrice: "",
    productImg: null,
    badge: "",
    Quantity: "",
    ModelName: "",
    ProductInfo: "",
    Suitablefor: "",
    Color: "",
    DiscountPrice: "",
    ColorAvail: null,
    productImg1: null,
    productImg2: null,
    productImg3: null,
    productImg4: null,
    productImg5: null,
    ProDescription: "",
    DisplayBrand: "",
    Name: "",
    Gender: "",
    GlassMaterial: "",
    WarrantyP: "",
    WarrantyD: "",
    StrapMaterial: "",
    StrapColor: "",
    WFunction: "",
    LockMechanism: "",
    Movement: "",
    Collection: "",
    AdditionalDesc: "",
    uuid: Uid,
  });

  const [showPopup, setShowPopup] = useState(false);

  const postProduct = (event) => {
    const { name, value } = event.target;
    setProductdata({ ...productdata, [name]: value });
  };

  const handleImageChange = (event, imageField) => {
    const file = event.target.files[0];
    setProductdata({ ...productdata, [imageField]: file });
  };

  const handleLogout = () => {
    setShowPopup(true);
    // Handle logout logic here
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  const addProduct = async (event) => {
    event.preventDefault();
    const {
      productName,
      brandName,
      productDesc,
      productPrice,
      productImg,
      badge,
      Quantity,
      ModelName,
      ProductInfo,
      Suitablefor,
      Color,
      DiscountPrice,
      ColorAvail,
      productImg1,
      productImg2,
      productImg3,
      productImg4,
      productImg5,
      ProDescription,
      DisplayBrand,
      Name,
      Gender,
      GlassMaterial,
      WarrantyP,
      WarrantyD,
      StrapMaterial,
      StrapColor,
      WFunction,
      LockMechanism,
      Movement,
      Collection,
      AdditionalDesc,
      uuid,
    } = productdata;

    const storageRef = ref(storage, `${uuid}-${productImg.name}`);
    await uploadBytes(storageRef, productImg);
    const downloadURL = await getDownloadURL(storageRef);

    const storageRef1 = ref(storage, `${uuid}-${ColorAvail.name}`);
    await uploadBytes(storageRef1, ColorAvail);
    const downloadURL1 = await getDownloadURL(storageRef1);

    const storageRef2 = ref(storage, `${uuid}-${productImg1.name}`);
    await uploadBytes(storageRef2, productImg1);
    const downloadURL2 = await getDownloadURL(storageRef2);

    const storageRef3 = ref(storage, `${uuid}-${productImg2.name}`);
    await uploadBytes(storageRef3, productImg2);
    const downloadURL3 = await getDownloadURL(storageRef3);

    const storageRef4 = ref(storage, `${uuid}-${productImg3.name}`);
    await uploadBytes(storageRef4, productImg3);
    const downloadURL4 = await getDownloadURL(storageRef4);

    const storageRef5 = ref(storage, `${uuid}-${productImg4.name}`);
    await uploadBytes(storageRef5, productImg4);
    const downloadURL5 = await getDownloadURL(storageRef5);

    const storageRef6 = ref(storage, `${uuid}-${productImg5.name}`);
    await uploadBytes(storageRef6, productImg5);
    const downloadURL6 = await getDownloadURL(storageRef6);

    const res = await fetch(
      `https://chronomiles-cb0f0-default-rtdb.firebaseio.com/Product/${uuid}.json`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productName,
          brandName,
          productDesc,
          productPrice,
          productImg: downloadURL,
          badge,
          Quantity,
          ModelName,
          ProductInfo,
          Suitablefor,
          Color,
          DiscountPrice,
          ColorAvail: downloadURL1,
          productImg1: downloadURL2,
          productImg2: downloadURL3,
          productImg3: downloadURL4,
          productImg4: downloadURL5,
          productImg5: downloadURL6,
          ProDescription,
          DisplayBrand,
          Name,
          Gender,
          GlassMaterial,
          WarrantyP,
          WarrantyD,
          StrapMaterial,
          StrapColor,
          WFunction,
          LockMechanism,
          Movement,
          Collection,
          AdditionalDesc,
          uuid,
        }),
      }
    );

    if (res.ok) {
      setProductdata({
        productName: "",
        brandName: "",
        productDesc: "",
        productPrice: "",
        productImg: null,
        badge: "",
        Quantity: "",
        ModelName: "",
        ProductInfo: "",
        Suitablefor: "",
        Color: "",
        DiscountPrice: "",
        ColorAvail: null,
        productImg1: null,
        productImg2: null,
        productImg3: null,
        productImg4: null,
        productImg5: null,
        ProDescription: "",
        DisplayBrand: "",
        Name: "",
        Gender: "",
        GlassMaterial: "",
        WarrantyP: "",
        WarrantyD: "",
        StrapMaterial: "",
        StrapColor: "",
        WFunction: "",
        LockMechanism: "",
        Movement: "",
        Collection: "",
        AdditionalDesc: "",
        uuid: Uid,
      });
      setProductSaved(true); // Set state to indicate address saved
      setTimeout(() => {
        setProductSaved(false); // Hide message after 5 seconds
      }, 3000);    } else {
      const errorResponse = await res.json();
      console.error("Error:", errorResponse);
      alert("ERROR: Check the fields you entered");
    }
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

  const navigateonclicklogout = () => {
    Navigate("/AdminLogin");
  };

  const navigateonclickevent = () => {
    Navigate("/Productdetail");
  };

  const navigateonclickcustomer = () => {
    Navigate("/Customers");
  };

  const navigateonclickcontactus = () => {
    Navigate("/Customercare");
  };



  return (
    <div>
      
      <div className="add-saved-custom-message" style={{ visibility: productSaved ? 'visible' : 'hidden' }}>
      <p>Product Added successfully!</p>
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
            <h1 className="producthead">Products / Add Product</h1>
          </div>

          <form onSubmit={addProduct}>
            <div className="add-product-form">
              <h1>Basic Information</h1>
              <h3>Fill all information below</h3>

              <div className="form-row">
                <div className="form-group" style={{ marginRight: "10px" }}>
                  <label htmlFor="productName">Product Name:</label>
                  <input
                    className="productsfield"
                    type="text"
                    name="productName"
                    value={productdata.productName}
                    placeholder="Product Name"
                    onChange={postProduct}
                  />
                </div>
                <div
                  className="form-group"
                  style={{ width: "50%", marginRight: "10px" }}
                >
                  <label htmlFor="productBadge">Brand Name:</label>
                  <input
                    className="productsfield"
                    name="brandName"
                    value={productdata.brandName}
                    type="text"
                    placeholder="Brand Name"
                    onChange={postProduct}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ marginRight: "10px" }}>
                  <label htmlFor="productBadge">Product Badge:</label>
                  <input
                    className="productsfield"
                    type="text"
                    name="badge"
                    value={productdata.badge}
                    placeholder="Product Badge"
                    onChange={postProduct}
                  />
                </div>
                <div
                  className="form-group"
                  style={{ width: "50%", marginRight: "10px" }}
                >
                  <label htmlFor="productBadge">Quantity:</label>
                  <input
                    className="productsfield"
                    name="Quantity"
                    value={productdata.Quantity}
                    type="text"
                    placeholder="Quantity"
                    onChange={postProduct}
                  />
                </div>
              </div>

              <div className="form-row">
                <div
                  className="form-group"
                  style={{ width: "97%", marginRight: "10px" }}
                >
                  <label htmlFor="productDescription">
                    Product Description:
                  </label>
                  <textarea
                    className="productstarea"
                    name="productDesc"
                    placeholder="Product Description"
                    value={productdata.productDesc}
                    onChange={postProduct}
                  ></textarea>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ marginRight: "10px" }}>
                  <label htmlFor="productPrice">Product Price:</label>
                  <input
                    className="productsfield"
                    type="text"
                    name="productPrice"
                    value={productdata.productPrice}
                    placeholder="Product Price"
                    onChange={postProduct}
                  />
                </div>
                <div className="form-group" style={{ width: "50%" }}>
                  <label htmlFor="productImage">Product Image:</label>
                  <input
                    className="productsfield"
                    type="file"
                    onChange={(event) => handleImageChange(event, "productImg")}
                  />
                </div>
              </div>

              <h1 className="additional-details-heading">Additional Details</h1>
              <h3>Fill all information below</h3>

              {/* Suitablefor,
        WarrantyP, 
        WFunction,
        LockMechanism,
        Collection */}

              <div className="form-row">
                <div className="form-group" style={{ marginRight: "10px" }}>
                  <label htmlFor="ModelName">Model Name:</label>
                  <input
                    className="productsfield"
                    type="text"
                    name="ModelName"
                    value={productdata.ModelName}
                    placeholder="Model Name"
                    onChange={postProduct}
                  />
                </div>
                <div
                  className="form-group"
                  style={{ width: "50%", marginRight: "10px" }}
                >
                  <label htmlFor="Productinfo">Product info:</label>
                  <input
                    className="productsfield"
                    name="ProductInfo"
                    value={productdata.ProductInfo}
                    type="text"
                    placeholder="Product info"
                    onChange={postProduct}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ marginRight: "10px" }}>
                  <label htmlFor="productName">Suitable For:</label>
                  <select
                    className="selectoption"
                    id="product-category"
                    name="Suitablefor"
                    value={productdata.Suitablefor}
                    onChange={postProduct}
                  >
                    <option value="">Select Category</option>
                    <option value="Men's Watch">Men's Watch</option>
                    <option value="Women's Watch">Women's Watch</option>
                    <option value="Kid's Watch">Kid's Watch</option>
                  </select>
                  {/* <input
                    className="productsfield"
                    type="text"
                    name="productName"
                    value={productdata.productName}
                    placeholder="Product Name"
                    onChange={postProduct}
                  /> */}
                </div>
                <div
                  className="form-group"
                  style={{ width: "50%", marginRight: "10px" }}
                >
                  <label htmlFor="productBadge">Color:</label>
                  <input
                    className="productsfield"
                    name="Color"
                    value={productdata.Color}
                    type="text"
                    placeholder="Color"
                    onChange={postProduct}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ marginRight: "10px" }}>
                  <label htmlFor="productName">Discount Price:</label>
                  <input
                    className="productsfield"
                    type="text"
                    name="DiscountPrice"
                    value={productdata.DiscountPrice}
                    placeholder="Discount Price"
                    onChange={postProduct}
                  />
                </div>
                <div
                  className="form-group"
                  style={{ width: "50%", marginRight: "10px" }}
                >
                  <label htmlFor="productImage">Color Available:</label>
                  <input
                    className="productsfield"
                    type="file"
                    onChange={(event) => handleImageChange(event, "ColorAvail")}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ marginRight: "10px" }}>
                  <label htmlFor="productImage">productImage-1:</label>
                  <input
                    className="productsfield"
                    type="file"
                    onChange={(event) =>
                      handleImageChange(event, "productImg1")
                    }
                  />
                </div>
                <div
                  className="form-group"
                  style={{ width: "50%", marginRight: "10px" }}
                >
                  <label htmlFor="productImage">productImage-2:</label>
                  <input
                    className="productsfield"
                    type="file"
                    onChange={(event) =>
                      handleImageChange(event, "productImg2")
                    }
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ marginRight: "10px" }}>
                  <label htmlFor="productName">productImage-3:</label>
                  <input
                    className="productsfield"
                    type="file"
                    onChange={(event) =>
                      handleImageChange(event, "productImg3")
                    }
                  />
                </div>
                <div
                  className="form-group"
                  style={{ width: "50%", marginRight: "10px" }}
                >
                  <label htmlFor="productImage">productImage-4:</label>
                  <input
                    className="productsfield"
                    type="file"
                    onChange={(event) =>
                      handleImageChange(event, "productImg4")
                    }
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ marginRight: "10px" }}>
                  <label htmlFor="productName">productImage-5:</label>
                  <input
                    className="productsfield"
                    type="file"
                    onChange={(event) =>
                      handleImageChange(event, "productImg5")
                    }
                  />
                </div>
              </div>

              <div className="form-row">
                <div
                  className="form-group"
                  style={{ width: "97%", marginRight: "10px" }}
                >
                  <label htmlFor="productDescription">
                    Product Description:
                  </label>
                  <textarea
                    className="productstarea"
                    name="ProDescription"
                    placeholder="Product Description"
                    value={productdata.ProDescription}
                    onChange={postProduct}
                  ></textarea>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ marginRight: "10px" }}>
                  <label htmlFor="productName">Display Brand:</label>
                  <input
                    className="productsfield"
                    type="text"
                    name="DisplayBrand"
                    value={productdata.DisplayBrand}
                    placeholder="Display Brand"
                    onChange={postProduct}
                  />
                </div>
                <div
                  className="form-group"
                  style={{ width: "50%", marginRight: "10px" }}
                >
                  <label htmlFor="productImage">Name:</label>
                  <input
                    className="productsfield"
                    type="text"
                    name="Name"
                    value={productdata.Name}
                    placeholder="Name"
                    onChange={postProduct}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ marginRight: "10px" }}>
                  <label htmlFor="productName">Gender:</label>
                  <input
                    className="productsfield"
                    type="text"
                    name="Gender"
                    value={productdata.Gender}
                    placeholder="Gender"
                    onChange={postProduct}
                  />
                </div>
                <div
                  className="form-group"
                  style={{ width: "50%", marginRight: "10px" }}
                >
                  <label htmlFor="productImage">Glass Material:</label>
                  <input
                    className="productsfield"
                    type="text"
                    name="GlassMaterial"
                    value={productdata.GlassMaterial}
                    placeholder="Glass Material"
                    onChange={postProduct}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ marginRight: "10px" }}>
                  <label htmlFor="productName">Warranty Period:</label>
                  <select
                    className="selectoption"
                    id="product-category"
                    name="WarrantyP" // Changed to match state field name
                    value={productdata.WarrantyP} // Added value attribute
                    onChange={postProduct} // Added onChange event handler
                  >
                    <option value="">Select Warranty Period</option>
                    <option disabled>----------</option>
                    <option value="6 Months">6 Months</option>
                    <option value="12 Months">12 Months</option>
                    <option value="18 Months">18 Months</option>
                    <option value="24 Months">24 Months</option>
                    <option disabled>----------</option>
                  </select>
                </div>
                <div
                  className="form-group"
                  style={{ width: "50%", marginRight: "10px" }}
                >
                  <label htmlFor="productImage">Warranty Details:</label>
                  <input
                    className="productsfield"
                    type="text"
                    name="WarrantyD"
                    value={productdata.WarrantyD}
                    placeholder="Warranty Details"
                    onChange={postProduct}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ marginRight: "10px" }}>
                  <label htmlFor="productName">Strap Material:</label>
                  <input
                    className="productsfield"
                    type="text"
                    name="StrapMaterial"
                    value={productdata.StrapMaterial}
                    placeholder="Strap Material"
                    onChange={postProduct}
                  />
                </div>
                <div
                  className="form-group"
                  style={{ width: "50%", marginRight: "10px" }}
                >
                  <label htmlFor="productImage">Strap Color:</label>
                  <input
                    className="productsfield"
                    type="text"
                    name="StrapColor"
                    value={productdata.StrapColor}
                    placeholder="Strap Color"
                    onChange={postProduct}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ marginRight: "10px" }}>
                  <label htmlFor="productName">Function:</label>
                  <select
                    className="selectoption"
                    id="product-category"
                    name="WFunction" // Changed to match state field name
                    value={productdata.WFunction} // Added value attribute
                    onChange={postProduct} // Added onChange event handler
                  >
                    <option value="">Select Function...</option>
                    <option>--------------</option>
                    <option value="Chronograph">Chronograph</option>
                    <option value="Analog">Analog</option>
                    <option value="MultiFunction">MultiFunction</option>
                    <option value="Smart">Smart</option>
                    <option>--------------</option>
                  </select>
                  
                </div>

                <div
                  className="form-group"
                  style={{ width: "50%", marginRight: "10px" }}
                >
                  <label htmlFor="productImage">Lock Mechanism:</label>
                  <select
                    className="selectoption"
                    id="product-category"
                    name="LockMechanism" // Changed to match state field name
                    value={productdata.LockMechanism} // Added value attribute
                    onChange={postProduct} // Added onChange event handler
                  >
                    <option value="">Select Mechanism</option>
                    <option>----------------------</option>
                    <option value="Buckle">Buckle</option>
                    <option value="Clasp">Clasp</option>
                    <option value="Push Button Clasp">Push Button Clasp</option>
                    <option value="Infinity Display">Infinity Display</option>
                    <option value="Classic">Classic</option>
                    <option value="Octane Classic Sporty">Octane Classic Sporty</option>
                    <option value="Smart">Smart</option>
                    <option value="AC Collection">AC Collection</option>
                    <option>----------------------</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ marginRight: "10px" }}>
                  <label htmlFor="productName">Movement:</label>
                  <input
                    className="productsfield"
                    type="text"
                    name="Movement"
                    value={productdata.Movement}
                    placeholder="Movement"
                    onChange={postProduct}
                  />
                </div>
                <div
                  className="form-group"
                  style={{ width: "50%", marginRight: "10px" }}
                >
                  <label htmlFor="productImage">Collection:</label>
                  <select
                    className="selectoption"
                    id="product-category"
                    name="Collection" // Changed to match state field name
                    value={productdata.Collection} // Added value attribute
                    onChange={postProduct} // Added onChange event handler
                  >
                    <option value="">Select Collection</option>
                    <option>----------------------</option>
                    <option value="Workwear">Workwear</option>
                    <option value="Casual Wear">Casual Wear</option>
                    <option value="Neo Curve">Neo Curve</option>
                    <option value="Infinity Display">Infinity Display</option>
                    <option value="Classic">Classic</option>
                    <option value="Versatyle">Versatyle</option>
                    <option value="Octane Classic Sporty">Octane Classic Sporty</option>
                    <option value="Smart">Smart</option>
                    <option value="AC Collection">AC Collection</option>
                    <option>----------------------</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div
                  className="form-group"
                  style={{ width: "97%", marginRight: "10px" }}
                >
                  <label htmlFor="productDescription">
                    Additional Description:
                  </label>
                  <textarea
                    className="productstarea"
                    name="AdditionalDesc"
                    placeholder="Additional Description"
                    value={productdata.AdditionalDesc}
                    onChange={postProduct}
                  ></textarea>
                </div>
              </div>

              <div className="form-row">
                <button className="addproducts" type="submit">
                  Publish
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddProduct;
