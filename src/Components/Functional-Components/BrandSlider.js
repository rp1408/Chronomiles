import React from 'react'
import "./BrandSlider.css";
import "react-alice-carousel/lib/alice-carousel.css";
import titan from "../Assets/Brand-logo/titan-logo.png";
import timex from "../Assets/Brand-logo/Timex_logo.png";
import fossil from "../Assets/Brand-logo/Fossil_logo.png";
import casio from "../Assets/Brand-logo/Casio_logo.png";
import omega from "../Assets/Brand-logo/Omega_logo.png";
import movado from "../Assets/Brand-logo/Movado_logo.png";
import seiko from "../Assets/Brand-logo/Seiko_logo.png";
import diesel from "../Assets/Brand-logo/Diesel_logo.png";
import sylvi from "../Assets/Brand-logo/Sylvi_Logo.png";
import AC from "../Assets/Brand-logo/AC-logo.png";
import AF from "../Assets/Brand-logo/AF-logo.png";
import FR from "../Assets/Brand-logo/Fastrack-logo.png";
import Sonata from "../Assets/Brand-logo/Sonata-logo.png";
import Tissot from "../Assets/Brand-logo/Tissot-logo.png";
import KC from "../Assets/Brand-logo/KC-logo.png";

function BrandSlider() {


  return (
    <div>

      <div class="logo-heading">
        <h2>Shop by Brands</h2>
      </div>

    <div class="logo-container">
      <div class="logo-row"><img src={titan} alt="Logo 1"/></div>
      <div class="logo-row"><img src={timex} alt="Logo 2"/></div>
      <div class="logo-row"><img src={fossil} alt="Logo 3"/></div>
      <div class="logo-row"><img src={casio} alt="Logo 4"/></div>
      <div class="logo-row"><img src={omega} alt="Logo 5"/></div>
      <div class="logo-row"><img src={movado} alt="Logo 6"/></div>
      <div class="logo-row"><img src={seiko} alt="Logo 7"/></div>
      <div class="logo-row"><img src={diesel} alt="Logo 8"/></div>
      <div class="logo-row"><img src={AC} alt="Logo 9"/></div>
      <div class="logo-row"><img src={sylvi} alt="Logo 10"/></div>
      <div class="logo-row"><img src={Tissot} alt="Logo 11"/></div>
      <div class="logo-row"><img src={KC} alt="Logo 12"/></div>
      <div class="logo-row"><img src={AF} alt="Logo 13"/></div>
      <div class="logo-row"><img src={FR} alt="Logo 14"/></div>
      <div class="logo-row"><img src={Sonata} alt="Logo 15"/></div>      
    </div>


    </div>
  )
}


export default BrandSlider