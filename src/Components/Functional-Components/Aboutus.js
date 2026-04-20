import React from 'react'
import "./Aboutus.css"
import Navbar from './Navbar'
import img from "../Assets/about-header.jpg";
import img1 from "../Assets/About-headers.jpg";
import img2 from "../Assets/about.jpg";
import img3 from "../Assets/aboutheaderr.jpg";
import member from "../Assets/member.jpg";
import members from "../Assets/members.jpg";
import group from "../Assets/group.jpg";

import Footer from './Footer';

function Aboutus() {
  return (
    <div>
        <Navbar/>

        <div className='about-section'>
            <h1>About Us</h1>
            <div className='about-img'>
                <h2>We believe in quality <br/>worth talking about.</h2>
            <img src={img} alt=''/>
            </div>

        </div>
            
            <div className='top-line-row'>
        <div className='top-line'></div>
        <div className='top-line'></div>
        <div className='top-line'></div>
        </div>

        <div className='about-row'>
            <div className='about-left'>
                <h2 className='left-one'>Designed For Detail</h2>
                <p className='p-left-one'>Each item found in the CHRONOMILE's Shop is created with the smallest detail in mind-
                that subtle side-stitch, the hidden logo. We believe in saying more with less.</p>
            </div>
            
            <div className='about-left'>
                <h2 className='middle-one'>Crafted With Care</h2>
                <p className='p-middle-one'>Nothing is more important than working with craftsmen you can trust -
                all of our suppliers are multi-generational artisans, and long-time friends of our team.</p>
            </div>

            <div className='about-left'>
                <h2 className='right-one'>Worn By Us</h2>
                <p className='p-right-one'>We've spent the better part of a decade around the world's most knowledgeable collectors to 
                bring you products that we ourselves love and use, and we think that says it all.</p>
            </div>

        </div>

        <div class="about-container">
  <div class="about-left-side">
    <img src={img3} alt="About-Chronomile's"/>
  </div>
  <div class="about-right-side">
    <h2 className='first-h2'>THE STORY BEHIND CHRONOMILE'S</h2>
    <p className='para-1'>
    ChronoMile's, a name that evokes curiosity and intrigue, carries with it a fascinating tale that intertwines 
    innovation, passion, and a relentless pursuit of excellence. Originating from the confluence of 'chronos,' the 
    Greek word for time, and 'mile,' denoting a journey or accomplishment, ChronoMile's narrative is deeply rooted 
    in the realm of timekeeping.
    </p>

    <p className='para-1'>
    The brand emerged as a visionary endeavor, born from the collective ambition of a 
    group of horologists and tech enthusiasts determined to redefine the traditional boundaries of watchmaking. 
    Their story is a testament to the seamless fusion of classic craftsmanship and cutting-edge technology, 
    creating timepieces that not only mark the passage of moments but also symbolize the continual evolution of 
    precision and style.
    </p>
  </div>
</div>

    {/* banner-2 */}

    <div class="about-container">
        <div class="about-right-side">
            <h2 className='second-h2'>THE DESIGN</h2>
            <p className='para-2'>
            ChronoMiles, a cutting-edge timekeeping device, boasts a design that seamlessly blends form and 
            function. The sleek, aerodynamic casing is crafted from lightweight yet durable materials, ensuring a 
            comfortable fit for everyday wear while maintaining robustness for active lifestyles. Its minimalist 
            face features an innovative hybrid display. 
            </p>

            <p className='para-2'>
            In terms of aesthetics, ChronoMiles embraces versatility by offering interchangeable straps in an array 
            of colors and materials. Whether dressed in formal attire or casual wear, users can effortlessly 
            personalize their timepiece to suit any occasion. The attention to detail is evident in the 
            precision-engineered bezel, which not only adds a touch of sophistication but also serves a functional 
            purpose, facilitating easy adjustments to various timekeeping functions.
            </p>

            <p className='para-2'>
            Beyond its exterior, the internal design of ChronoMiles is a testament to technological innovation. 
            Powered by a state-of-the-art quartz movement, the timepiece ensures unparalleled accuracy, while the 
            integration of smart features brings a new level of convenience to the user.
            </p>

    </div>
    <div class="about-left-side">
     <img src={img2} alt="About-Chronomile's"/>
    </div>

    </div>


            {/* banner-2 */}

    <div class="about-container">
        <div class="about-left-side">
            <img src={img1} alt="About-Chronomile's"/>
        </div>
        <div class="about-right-side">
            <h2 className='third-h2'>A WATCH FOR EVERY OCCASION</h2>
            <p className='para-3'>
            Chronomiles understands the significance of time in our lives, and their collection of watches is 
            meticulously crafted to suit every occasion. Whether you're attending a formal event, embarking on a 
            casual weekend getaway, or simply navigating the daily hustle, Chronomiles has the perfect timepiece 
            for you.Each Chronomiles watch is a testament to precision engineering and timeless aesthetics.
            </p>

            <p className='para-3'>
            The brand believes that a watch is more than just a timekeeping device; it is an expression of one's 
            personality and a reflection of the moment. Whether you choose a classic leather strap, a stainless 
            steel bracelet, or a trendy canvas band, each watch is designed to seamlessly integrate into your 
            lifestyle. 
            </p>
        </div>
    </div>

    <div className='team-member'>
    <h1 className='team-heading'>TEAM</h1>
    <p className='team-para'>What sets us apart? An inspiring corporate culture, an experienced management <br/>team, and the contagious team
     spirit in our units.</p>

    </div>

    <div class="member-card-container">
    <div class="member-card">
        <img src={group} alt="Member 1"/>
        <div class="member-name">CULTURE</div>
            <div class="member-description">
            Our goal is to bring trust and transparency to the global luxury watch market. This is also reflected 
            in our corporate culture.
            </div>
            <div class="member-description">
            Content employees create the best products. Openness and appreciation are key elements of our 
            corporate culture.
            </div>
    </div>

    <div class="member-card">
        <img src={members} alt="Member 2"/>
            <div class="member-name">MANAGEMENT</div>
            <div class="member-description">
            Aside from a love for watches, our management team brings years of experience in successfully 
            operating online marketplaces to the table.
            </div>
            <div class="member-description">
            Valuable watches and enthusiastic watch lovers - a fascinating global market for our company.

            </div>
    </div>

    <div class="member-card">
        <img src={member} alt="Member 3"/>
            <div class="member-name">UNIT</div>
            <div class="member-description">
            Each of our units is unique, but all share one thing: people who are passionate about their work.
            </div>
            <div class="member-description">
            Chronomile's is a dynamic company. We scrutinize structures, dare to do things differently, and create 
            our own future.
            </div>
    </div>
</div>

    <Footer/>

    </div>
  )
}

export default Aboutus