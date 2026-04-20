import React from 'react'
import "./Banner.css";

import img from "../Assets/PebbleSW.png";
import video from "../Assets/Pebble.mp4";
import img1 from "../Assets/TimexW.png";
import gurantee from "../Assets/Gurantee.png";
import returns from "../Assets/Return.png";
import shipping from "../Assets/Shipping.png";
import video1 from "../Assets/TimexV.mp4";

function Banner() {
  return (
    <div>

    <div className='top-underline'>
    </div>

    <div className='row'>
        <div className='left'>
            <h1>Pebble Game of Thrones - Limited Edition</h1>
            <video src={video} alt="pebble" autoPlay muted loop playsInline/>

        </div>
        <div className='middle'>
            <img src={img} alt='Pebble'/>

        </div>
        <div className='right'>
            <h2>Pebble Games of Thrones</h2>
            <p className='pebble-desc'>Limited Edition Luxury Smartwatch - 1.43” (3.63 cm) Amoled <br/>Always-On Display, Feather Touch,  Bluetooth Calling, Responsive</p>

            <p className='limited-edition'>LIMITED EDITION</p>
            <p className='pebble-Price'>&#8377; 4,299 <span><s>&#8377; 12,299</s></span></p>
            <button className='pebble-buy'>Coming Soon</button>
        </div>
    </div>

    <div className='bottom-underline'>
    </div>
    
<div class="policy-container">
  <div class="policy-row">
    <div class="policy-item">
      <img src={gurantee} alt="Image 1"/>
      <p>100% Original</p>
    </div>
    <div class="policy-item">
      <img src={returns} alt="Image 2"/>
      <p>7 Day Return</p>
    </div>
    <div class="policy-item">
      <img src={shipping} alt="Image 3"/>
      <p>Free Shipping</p>
    </div>
  </div>
</div>

    </div>
  )
}

export default Banner