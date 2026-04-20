import React from 'react'
import './QuickView.css';
import img from "../Assets/SKU-001.png";


function QuickView({ quickview, onClose}) {



  return (
    <div>

        <div className='quickview-popup'>

        <div className="close-tab">
          <button onClick={onClose}>X</button>
        </div>
       
           <div className='quickview-content-left'>
                <img src={img} alt='' />
            </div>

            <div className='quickview-content-right'>
                <h1 className='quickview-no'>Model-No:- SKU-001</h1>
                <div className='quickview-underline'></div>
                <h1 className='quickview-name'>Model Name: <span>Titan Quartz</span></h1>
                <h1 className='quickview-des'>Description:- Titan Men's Classic Watch: Gradient Dial & Sleek Markings With Leather Strap</h1>
                <div className='quickview-option'>
                    <h1 className='color'>Color:- <span>Black/Brown</span></h1>
                    <h1 className='color'>Badge:- <span>Sustainable</span></h1>
                </div>
                <button className='viewbtn'>Explore Now</button>
            </div>
        </div>
    </div>
  )
}

export default QuickView