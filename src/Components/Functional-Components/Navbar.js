import { useCart } from "react-use-cart";
import { useWishlist } from "react-use-wishlist";
import React, { useState } from 'react';
import { CiUser } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";
import { Link, useNavigate } from 'react-router-dom';
import "./Navbar.css";


import logos from '../Assets/Brand-logo/cw brown final.jpg'

function Navbar() {

  const { totalItems: count} = useCart();

  const { totalWishlistItems } = useWishlist();

  // const { totalItems: count } = useCart();

    const Navigate = useNavigate()
    const LogoutHandler = () =>{
        Navigate('/') 
    }
    
  return (
    <div>

{/* <h1 className='text-black '><CiUser onClick={LogoutHandler} className='h-7 w-7 cursor-pointer'></CiUser></h1> */}

<nav className="flex justify-between px-20 py-5 items-center bg-white p-6 shadow-md">
<img src={logos} class="h-14 w-100" alt="Chronomile's Logo" />


  <div className="flex items-center">
    <div className="flex items-center">
          {/* #C70039 */}

    </div>
    <ul className="flex items-center space-x-6">
      <li className="font-normal text-black-700 cursor-pointer"><Link to="/Home">Home</Link></li>
      <li className="font-normal text-black-700 cursor-pointer"><Link to="/Shop">Shop</Link></li>
      <li className="font-normal text-black-700 cursor-pointer"><Link to="/About">About us</Link></li>
      <li className="font-normal text-black-700 cursor-pointer"><Link to="/ContactUs">Contact us</Link></li>

      <li style={{ position: 'relative' }}>
      <Link to="/Cart">
    <div style={{ position: 'absolute', top: '-3px', right: '-5px', zIndex: '2', textAlign:'center', paddingTop:'1px', backgroundColor: '#C70039', borderRadius: '50%', height:'20px', width:'18px', fontSize:'12px' }}>
      <span style={{ color: 'white',margin:'auto' }}>{count}</span>
    </div>

    <h1 className='text-black relative'><CiShoppingCart className='h-7 w-7 cursor-pointer'></CiShoppingCart></h1>
  </Link>
</li>
 
<li style={{ position: 'relative' }}>
      <Link to="/Wishlist">
      <div style={{ position: 'absolute', top: '-3px', right: '-5px', zIndex: '2', textAlign:'center', paddingTop:'1px', backgroundColor: '#C70039', borderRadius: '50%', height:'20px', width:'18px', fontSize:'12px' }}>
      <span style={{ color: 'white',margin:'auto' }}>{totalWishlistItems}</span>
    </div>
    <h1 className='text-black relative'><CiHeart className='h-7 w-7 cursor-pointer'></CiHeart></h1>
  </Link>
</li>

      <li>
        <h1 className='text-black '><CiUser onClick={LogoutHandler} className='h-7 w-7 cursor-pointer'></CiUser></h1>
      </li>
    </ul>
  </div>
</nav>
  
    </div>
  )
}

export default Navbar