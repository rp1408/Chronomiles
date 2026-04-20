import React, { useState } from "react";
import "./Contactus.css";
import Navbar from "./Navbar";

import email from "../Assets/email.png";
import phone from "../Assets/phone.png";
import Footer from "./Footer";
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

function Contactus() {
  const [profileId, setProfileId] = useState("");
  const [contactSaved, setContactSaved] = useState(false);

  const [contactData, setcontactData] = useState({
    Name: "",
    phnumber: "",
    Email: "",
    Message: "",
    uuid: profileId,
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setcontactData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      addDoc(collection(db, "Contact"), {
        profileId: profileId,
        Name: contactData.Name,
        phnumber: contactData.phnumber,
        Email: contactData.Email,
        Message: contactData.Message,
      });
      setContactSaved(true);
      setTimeout(() => {
        setContactSaved(false);
      }, 3000);
    } catch (error) {
      alert("Error in saving your contact detail", error);
    }
  };
  return (
    <div>
      <Navbar />

      <div className="contact-section">
        <h1>Contact Us</h1>
      </div>

      <div className="contactus-section">
        <h1>HOW CAN WE HELP YOU?</h1>
        <p>
          Get in touch with us by filling out the form below. We're also
          available by phone Monday-
          <br />
          Saturday, 10am to 6 pm IST. We would love to hear your suggestions,
          queries and tips.
        </p>
      </div>

      <div class="contact-container">
        <div class="contact-item">
          <img src={email} alt="Email icon" />
          <h1>EMAIL US</h1>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=krunalt322@example.com">
            cm.support@chronomile.com
          </a>
        </div>
        <div class="contact-item">
          <img src={phone} alt="Phone icon" />
          <h1>CALL US</h1>
          <p>022 68353125</p>
        </div>
      </div>

      <div action="#" className="contact-form" method="post">
        <label className="contact-label" for="name">
          Name
        </label>
        <input
          className="contact-text"
          type="text"
          id="name"
          name="Name"
          value={contactData.Name}
          onChange={handleChange}
          required
        />

        <label className="contact-label" for="phone">
          Phone number
        </label>
        <input
          className="contact-text"
          type="tel"
          id="phone"
          name="phnumber"
          value={contactData.phnumber}
          onChange={handleChange}
          required
        />

        <label className="contact-label" for="email">
          Email
        </label>
        <input
          className="contact-text"
          type="email"
          id="email"
          name="Email"
          value={contactData.Email}
          onChange={handleChange}
          required
        />

        <label className="contact-label" for="message">
          Message
        </label>
        <textarea
          className="contact-ta"
          id="message"
          name="Message"
          value={contactData.Message}
          onChange={handleChange}
          required
        ></textarea>

        <button className="contact-btn" onClick={handleSubmit}>Submit</button>
      </div>
      <div className="add-saved-custom-message" style={{ visibility: contactSaved ? 'visible' : 'hidden' }}>
      <p>Thank You!! Your Feedback Help's Us!</p>
    </div>

      <Footer />
    </div>
  );
}

export default Contactus;
