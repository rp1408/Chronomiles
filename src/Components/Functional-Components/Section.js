import React from 'react'
import img from "../Assets/hero-banner.jpg";
import img1 from "../Assets/CW.jpg";
import img2 from "../Assets/AC.jpg";
import img3 from "../Assets/SS.jpg";
import img4 from "../Assets/NP.jpg";
import img5 from "../Assets/AutoW.jpg";

import "./Section.css";

function Section() {
  return (
    <div>
        
        <div className='discount-div'>

        <div className='discount-image'>
          <img src={img} alt=""/>
          <div className='discount-txt'><h4>Up to 50% off + Extra 20% Off</h4></div>
          <div className='discount-txt1'><h2>End of Season Sale. Use code: EXTRA20</h2></div>
          <div className='discount-btn'>
          <button className='men'>Shop Men's</button>
          <button className='women'>Shop Women's</button>
          </div>
          </div>

            <h2>MOVEMENT IN TIME</h2>

          <div className='flexbox-container'>
      {/* Left Section */}
      <div className='left-section'>
      <img className='mainleft' src={img1} alt=""/>
      <h2>Every watch has a soul and a story to be told</h2>
      </div>

      {/* Right Section */}
      <div className='right-section'>
        <div className='top-images'>
        <img src={img2} alt=""/>
        <img src={img3} alt=""/>
        </div>
        <div className='bottom-images'>
        <img src={img4} alt=""/>
        <img src={img5} alt=""/>
        </div>
      </div>
    </div>
        </div>

    </div>
  )
}

export default Section