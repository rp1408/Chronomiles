import React, { useState, useEffect } from 'react'
import Navbar from '../Functional-Components/Navbar'
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import img from "../Assets/anatom_hero.jpg";
import img1 from "../Assets/Banneer.jpg";
import img2 from "../Assets/WBanneer.png";
import img3 from "../Assets/Tissot.png";
import img4 from "../Assets/Banner-Slider.jpg";


import "./Home.css";
import Card from '../Functional-Components/Card';
import Section from '../Functional-Components/Section';
import Watchcard  from '../Functional-Components/Watchcard';
import Banner from '../Functional-Components/Banner';
import Productsrow from '../Functional-Components/Productsrow';
import Footer from '../Functional-Components/Footer';
import { useNavigate } from 'react-router-dom';
import BrandSlider from '../Functional-Components/BrandSlider';

function Home() {

  const Navigate = useNavigate()
    const Home = () =>{
        Navigate('./Home')
        Navigate('./About')
    }

    const [index, setIndex] = useState(0);

    const homes = [
      'Our quality is our promise. 100% authentic timepieces with service and warranty assurance. Free shipping.',
      'Use code EXTRA20 and Get 20% off on watches over Rs. 3999. T&C Apply',
      'Get Additional 6 Months extra Warranty on Any Watches From CHRONOMILE'
    ];
  
    useEffect(() => {
      const interval = setInterval(() => {
        setIndex(prevIndex => (prevIndex + 1) % homes.length);
      }, 5000);
  
      return () => clearInterval(interval);
    }, [homes.length]);

  const navigateonclick = () => {
    Navigate("/Shop");
  };

  
  return (
    <div>
      
      <div className='homes-offers'>
                <h1 className='homes-offers-h1'>{homes[index]}</h1>
            </div>

      <Navbar />

    
    <div className="img-slider">
        <AliceCarousel
          autoPlay={true}
          infinite={true}
          animationType="fadeout"
          autoPlayInterval={4000}
          disableButtonsControls={true}
        >
          {/* Banner-1 */}
          <div className='image-container'>
          <img src={img3} alt=""/>
          <div className='overlay-text3'><h2>A watch that whispers, yet speaks volumes of class.</h2></div>
          <button className='collection' onClick={navigateonclick}>Discover More</button> 
          </div>

          {/* Banner-2 */}
          <div className='image-container'>
          <img src={img} alt=""/>
           <div className='overlay-text1-h2'><h1>ANATOM</h1></div>
          <button className='explorenow'>Coming Soon</button> 
          </div>

          {/* Banner-3 */}
          <div className='image-container'>
          <img src={img2} alt=""/>
           <div className='overlay-text2'><h2>Simplicity is the ultimate sophistication, just like your watch.</h2></div>
          <button className='discovernow'>Discover Now</button> 
          </div>

          {/* Banner-3 */}
          <div className='image-container'>
          <img src={img4} alt=""/>
          <div className='overlay-text'><h1 className='overlay-text-h4'>BRAND CENTRAL</h1></div>
          <div className='overlay-text'><h1 className='overlay-text-h2'>When timeless design meets the power <br/><span>of innovation, everything is possible.</span></h1></div>
          <div className='overlay-text'><h1 className='overlay-text-h'>Our diverse portfolio is made up of brands we own <br/><span>and dynamic brands we partner with around the world.</span></h1></div>
          </div>

        </AliceCarousel>
    
    </div>
        <h1 className='category-heading'>Shop by Category</h1>
        <div className="card-view">
          <Card/> 
        </div>

        <Section/>

        <BrandSlider />

        <Watchcard/>

        <Banner />

        <Productsrow />

        <Footer />
        
    </div>
    
  )
}

export default Home