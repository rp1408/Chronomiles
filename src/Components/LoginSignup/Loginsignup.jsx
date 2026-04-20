import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaCircleCheck } from "react-icons/fa6";

import "./LoginSignup.css";
import { CiSearch } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";
import user_icon from "../Assets/user.png";
import email_icon from "../Assets/emails.png";
import password_icon from "../Assets/padlock.png";
import loginbg from "../Assets/Rado.png";
import { useNavigate } from "react-router-dom";
import Navbar from "../Functional-Components/Navbar";
import Footer from "../Functional-Components/Footer";

import { getDocs, getFirestore, collection, query } from "firebase/firestore";
import { where } from "firebase/firestore";
import { auth } from "../../Firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { initializeApp } from "firebase/app";

import * as YUP from "yup";
import { Formik, Form, Field, ErrorMessage } from "formik";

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

export const Loginsignup = () => {
  const [action, setaction] = useState("Sign Up");

  const [userDetails, setUserDetails] = useState([]);
  const [editMode, setEditMode] = useState(true); // State to track edit mode

  const ValidationSignin = YUP.object().shape({
    Name: YUP.string()
      .min(2, "Name must have 2 characters")
      .required("Name is Required"),
    Email: YUP.string().email("Invalid Email").required("Email is Required"),
    Password: YUP.string()
      .min(6, "Password must contain 6 digit/letter")
      .required("Password is Required"),
  });

  const ValidationLogin = YUP.object().shape({
    Email: YUP.string().email("Invalid Email").required("Email is Required"),
    Password: YUP.string()
      .min(6, "Password must contain 6 digit/letter")
      .required("Password is Required"),
  });

  // const [open,setOpen] = useState(false)
  const Navigate = useNavigate();
  const Home = () => {
    Navigate("./Home");
  };

  const [toastVisible, setToastVisible] = useState(false);

  const signinhandler = async (values, { setSubmitting, resetForm }) => {
    try {
      console.log("click");
      await createUserWithEmailAndPassword(
        auth,
        values.Email,
        values.Password,
        values.Name
      );
      console.log("Second click");
      resetForm();
      setToastVisible(true);
      setTimeout(() => {
        setToastVisible(false);
      }, 3000); // Hide the toast after 3 seconds
    } catch (error) {
      console.log("Error ==> ", error);
    }
    setSubmitting(false);
  };

  const login = (value, { setSubmitting, resetForm }) => {
    signInWithEmailAndPassword(auth, value.Email, value.Password)
      .then(() => {
        toast.success("Login successful!");
        Navigate("/Home");
        resetForm();
        setSubmitting(false);
        localStorage.setItem("log_in", auth.currentUser.uid);
      })
      .catch((error) => {
        toast.error("Login failed. Please check your credentials.");
        setSubmitting(false);
      });
  };

  const handleEdit = () => {
    setEditMode(true); // Enable edit mode
  };

  const logout = () => {
    localStorage.clear();
    Navigate("/");
  };

  const orderhis = () => {
    localStorage.clear();
    Navigate("/OrderHistory");
  };

  const [showPopup, setShowPopup] = useState(false);

  const handleLogout = () => {
    setShowPopup(true);
    // Handle logout logic here
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  const getCurrentUserUid = () => {
    return auth.currentUser.uid;
  };

  const fetchDetails = async () => {
    try {
      const currentUserUid = getCurrentUserUid();

      if (currentUserUid) {
        const profileView = collection(db, "Profile");
        const Query = query(
          profileView,
          where("profileId", "==", currentUserUid)
        );
        const querySnapshot = await getDocs(Query);
        const userProfile = querySnapshot.docs.map((doc) => doc.data());
        setUserDetails(userProfile);
      }
    } catch (error) {
      console.error("Error Fetching User Details:", error);
    }
  };
  useEffect(() => {
    const subscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        fetchDetails();
      } else {
        setUserDetails();
      }
    });
    return () => subscribe();
  }, []);

  console.log("User Details", userDetails);

  const loggedin = localStorage.getItem("log_in");

  return (
    <div>
      <Navbar />

      {loggedin ? (
        <div>
          <div className="Account-details-container">
            <div className="Account-details-left">
              <h1 className="Account-details-left-h1">Your Account</h1>
              <div className="Account-details-left-a-section">
                <a href="/" className="Account-details-left-a1">
                  Profile
                </a>
                <a href="/Wishlist" className="Account-details-left-a2">
                  Wishlist
                </a>
                <a href="/OrderHistory" className="Account-details-left-a2">
                  Order History
                </a>
              </div>
              <button className="user-logout-btn" onClick={handleLogout}>
                logout
              </button>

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
                        onClick={logout}
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
            {userDetails.map((userdetail, index) => (
              <div className="Account-details-right">
                <h1 className="Account-details-right-h1">
                  Hey {userdetail.fName}, Here's your Profile
                </h1>
                <h1 className="Account-details-right-h3">
                  Manage your account details
                </h1>
                <h1 className="Account-details-right-h4">
                  Profile Information
                </h1>

                <div className="Account-details-right-border"></div>
                <>
                  <div className="Account-details-right-label">
                    <label>First Name</label>
                    <label className="Account-details-right-label-2">
                      Last Name
                    </label>
                  </div>

                  <div className="Account-details-right-field">
                    <input
                      className="Account-details-right-field-1"
                      name="First Name"
                      type="text"
                      value={userdetail.fName}
                      placeholder="First Name"
                      disabled={editMode}
                    />
                    <input
                      className="Account-details-right-field-2"
                      name="Last Name"
                      type="text"
                      value={userdetail.lName}
                      placeholder="Last Name"
                      disabled={editMode}
                    />
                  </div>

                  <div className="Account-details-right-label">
                    <label>Address-1</label>
                    <label className="Account-details-right-labela-2">
                      Address-2
                    </label>
                  </div>

                  <div className="Account-details-right-field">
                    <input
                      className="Account-details-right-field-1"
                      name="First Name"
                      type="text"
                      value={userdetail.streetAdd1}
                      placeholder="First Name"
                      disabled={editMode}
                    />
                    <input
                      className="Account-details-right-field-2"
                      name="Last Name"
                      type="text"
                      value={userdetail.streetAdd2}
                      placeholder="Last Name"
                      disabled={editMode}
                    />
                  </div>

                  <div className="Account-details-right-label">
                    <label>State</label>
                    <label className="Account-details-right-labelc-2">
                      City
                    </label>
                  </div>

                  <div className="Account-details-right-field">
                    <input
                      className="Account-details-right-field-1"
                      name="First Name"
                      type="text"
                      value={userdetail.state}
                      placeholder="First Name"
                      disabled={editMode}
                    />
                    <input
                      className="Account-details-right-field-2"
                      name="Last Name"
                      type="text"
                      value={userdetail.city}
                      placeholder="Last Name"
                      disabled={editMode}
                    />
                  </div>

                  <div className="Account-details-right-label">
                    <label>Phone Number</label>
                  </div>

                  <div className="Account-details-right-field">
                    <input
                      className="Account-details-right-field-1"
                      name="First Name"
                      type="text"
                      value={userdetail.phnumber}
                      placeholder="First Name"
                      disabled={editMode}
                    />
                  </div>

                  <button className="profit-edit-btn" onClick={() => setEditMode(false)}>Edit</button>
                </>

                <div className="Account-details-right-mbottom"></div>
              </div>
            ))}
          </div>
          {/* <div>
          <button className="user-logout-btn" onClick={logout}>
            logout
          </button>
        </div> */}
        </div>
      ) : (
        <div>
          {action === "Sign Up" ? (
            <div>
              <Formik
                validationSchema={ValidationSignin}
                initialValues={{ Name: "", Email: "", Password: "" }}
                onSubmit={signinhandler}
              >
                <Form>
                  <div className="container">
                    <div className="header">
                      <div className="text">{action}</div>
                      <div className="underline"></div>
                    </div>
                    <div className="inputs">
                      <div>
                        <div className="input">
                          <img src={user_icon} alt="" />
                          <Field name="Name" type="text" placeholder="Name" />
                        </div>
                        <div className="validationerrormessage">
                          <ErrorMessage
                            name="Name"
                            className="validationerrormessage"
                          ></ErrorMessage>
                        </div>
                      </div>

                      <div>
                        <div className="input">
                          <img src={email_icon} alt="" />
                          <Field
                            name="Email"
                            type="email"
                            placeholder="E-mail"
                          />
                        </div>
                        <div className="validationerrormessage">
                          <ErrorMessage
                            name="Email"
                            className="validationerrormessage"
                          ></ErrorMessage>
                        </div>
                      </div>

                      <div>
                        <div className="input">
                          <img src={password_icon} alt="" />
                          <Field
                            name="Password"
                            type="password"
                            placeholder="Password"
                          />
                        </div>
                        <div className="validationerrormessage">
                          <ErrorMessage
                            name="Password"
                            className="validationerrormessage"
                          ></ErrorMessage>
                        </div>
                      </div>
                      <h1 className="user-account">
                        Already have an Account?
                        <span onClick={() => setaction("Login")}>Log in</span>
                      </h1>
                      {/* <div className="validationerrormessage">
                    <ErrorMessage 
                      name="Email"
                      className="validationerrormessage"
                    ></ErrorMessage>
                    </div> */}

                      <div className="submit-container">
                        <button className={"submit"} type="submit">
                          Sign Up
                        </button>
                      </div>
                      {toastVisible && (
                        <div className="signup-toast">
                          <FaCircleCheck className="check-toast"></FaCircleCheck>
                          <h1 className="sucesstoast">
                            Your Account Has been Created Successfully
                          </h1>
                        </div>
                      )}
                      {/* <div class="signup-toast">
                    <h1 className="sucesstoast">Your Account Has been Created Successfully</h1>
                    <div className="border-toast"></div>
                  </div> */}
                    </div>
                  </div>
                </Form>
              </Formik>
            </div>
          ) : (
            <div>
              <Formik
                validationSchema={ValidationLogin}
                initialValues={{ Email: "", Password: "" }}
                onSubmit={login}
              >
                <Form>
                  <div className="container">
                    <div className="header">
                      <div className="text">{action}</div>
                      <div className="underline"></div>
                    </div>
                    <div className="inputs">
                      <div>
                        <div className="input">
                          <img src={email_icon} alt="" />
                          <Field
                            name="Email"
                            type="email"
                            placeholder="E-mail"
                          />
                        </div>
                        <div className="validationerrormessage">
                          <ErrorMessage
                            name="Email"
                            className="validationerrormessage"
                          ></ErrorMessage>
                        </div>
                      </div>

                      <div>
                        <div className="input">
                          <img src={password_icon} alt="" />
                          <Field
                            name="Password"
                            type="password"
                            placeholder="Password"
                          />
                        </div>
                        <div className="validationerrormessage">
                          <ErrorMessage
                            name="Password"
                            className="validationerrormessage"
                          ></ErrorMessage>
                        </div>
                      </div>
                      <h1 className="user-account">
                        New to Chronomile's?
                        <span onClick={() => setaction("Sign Up")}>
                          Sign Up
                        </span>
                      </h1>
                      <div className="submit-container">
                        <button className={"submit"} type="submit">
                          Log in
                        </button>
                      </div>
                    </div>
                  </div>
                </Form>
              </Formik>
            </div>
          )}
        </div>
      )}

      <Footer />
    </div>
  );
};
