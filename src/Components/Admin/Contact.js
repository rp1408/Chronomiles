import React, { useEffect, useState } from "react";
import "./Contact.css";
import logo from "../Assets/Brand-logo/BB.png";

import icon from "../Assets/Brand-logo/bar-chart.png";
import icon1 from "../Assets/Brand-logo/clipboard.png";
import icon2 from "../Assets/Brand-logo/delivery-truck.png";
import icon3 from "../Assets/Brand-logo/user-i.png";
import icon8 from "../Assets/customer-care.png";
import edit from "../Assets/pen.png";
import remove from "../Assets/delete.png";
import check from "../Assets/check.png";
import icon4 from "../Assets/Brand-logo/logout-i.png";
import { getFirestore, collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { initializeApp } from "firebase/app";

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
const db = getFirestore(app);

function Contact() {


  const [showPopup, setShowPopup] = useState(false);
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [showDeleteSuccessPopup, setShowDeleteSuccessPopup] = useState(false);
  
  const [contact, setContact] = useState({ items: [] });
  const [orderStatus, setcontactStatus] = useState({});
  const [contactDetail, setContactDetail] = useState(null);

  
  useEffect(() => {
    const fetchContacts = async () => {
        const contactsCollection = collection(db, "Contact");
        const querySnapshot = await getDocs(contactsCollection);
        const contactData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setContact(contactData);
    };
    fetchContacts();
}, []);

const deleteContact = async (contactId) => {
    try {
        await deleteDoc(doc(db, "Contact", contactId));
        console.log("Successfully deleted contact.");
        setContact(prevContacts => prevContacts.filter(contact => contact.id !== contactId));
        setShowDeletePopup(true);
        setShowDeleteSuccessPopup(true);
    } catch (error) {
        console.error("Error deleting contact:", error);
    }
};

  const productViewHandler = (contacts) => {
    setContactDetail(contacts);
    console.log("click");
  };
  
  const closeProductView = () => {
    setContactDetail(null);
  };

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

  const handleDelete = () => {
    setShowDeletePopup(true);
  };

  const handleConfirmDelete = () => {
    // Perform delete operation here
    setShowDeletePopup(false);
    // Optionally, show a success message or perform any other action
    setShowDeleteSuccessPopup(true);
  };

  const handleCancelDelete = () => {
    setShowDeletePopup(false);
  };

  const handleCloseDelete = () => {
    setShowDeleteSuccessPopup(false);
  };

  return (
    <div>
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
            <li className="menu-items">
              <img src={icon3} alt="" /> Users &#8594;
            </li>
            <li className="menu-items">
              <img src={icon8} alt="" /> Customers Care &#8594;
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
            <div className="dash-admin-name"></div>
            <span className="dashboard-admin-name">Krunal Trivedi</span>
          </div>

          <div class="product-view-table">
            <div>
              <h1 className="product-order-table-h1">Customer Queries</h1>
              <h5 className="product-order-table-h5">
                View all the Customers Queries Here.
              </h5>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Customer Name</th>
                  <th>Phone Number</th>
                  <th>Email</th>
                  <th>Query</th>
                  <th>Edit</th>
                  <th>Delete</th>
                </tr>
              </thead>

              {contact.length > 0 && contact.map((items, itemIndex) => (

              <tbody key={itemIndex}>
                <tr>
                  <td>{items.Name}</td>
                  <td>{items.phnumber}</td>
                  <td>{items.Email}</td>
                  <td>{items.Message}</td>
                  <td>
                    <img src={edit} alt="Edit" />
                  </td>
                  <td>
                  <img src={remove} alt="Delete" onClick={() => deleteContact(items.id)} />
                  </td>

                  {/* Success Popup */}
                  {showDeleteSuccessPopup && (
                    <div className="Order-delete-modal">
                      <div className="Order-delete-modal-content">
                        <div className="check-model-image">
                          <img src={check} alt="" />
                        </div>
                        <p>Deleted successfully!!</p>
                        <div className="Order-button-close-container">
                          <button onClick={handleCloseDelete}>Close</button>
                        </div>
                      </div>
                    </div>
                  )}
                </tr>
              </tbody>
              ))}
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
