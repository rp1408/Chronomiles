import React from 'react'
import "./Footer.css"
import img from "../Assets/Brand-logo/BW.png";


function Footer() {
  return (
    <div>

    

<footer class="footer">
    <div class="left-footer">
      <img src={img} alt="Logo" class="logo"/>
      <p class="left-footer-text">With a legacy of more than half a century in the design and manufacturing of high 
      quality timepieces, Chronomile's embodies the essence of passionate design and state of the art watch 
      making.</p>
    </div>

    <div class="middle-footer">
      <div class="middle-footer-left">
        <p>Chronomile's</p>
        <a href="/Home">Home</a>
        <a href="/About">About</a>
        <a href="/Shop">Shop</a>
        <a href="/ContactUs">Contact Us</a>
        <a href="/">Login</a>
      </div>

      <div class="middle-footer-right">
        <p>Information</p>
        <a href="#">Terms & Conditions</a>
        <a href="#">Privacy Policy</a>
        <a href="/cart">Cart</a>
        <a href="#">Shipping Policy</a>
      </div>
    </div>

    <div class="right-footer">
    <p>Subscribe</p>
      <label class="subscribe-text">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</label>
      <div className='letter-row'>
      <input type="email" placeholder="Enter your email" class="email-field"/>
      <button class="subscribe-button">Subscribe</button>
      </div>
    </div>
  </footer>

  <div className='copyright-footer'>

<p className='copyright'>© 2024 Chronomile's India. All rights reserved.</p>

</div>


    </div>
  )
}

export default Footer