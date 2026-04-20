import React from 'react'
import digital from "../Assets/MechanicalE.jpg";
import analog from "../Assets/Analog.jpg";
import smartwatch from "../Assets/SmartWatches.jpg";
import automatic from "../Assets/Automatic.jpg";
import chronograph from "../Assets/Chronograph.jpg";

import "./card.css"

function Card() {
  return (
    <>
      <div className="main-div">
        
        <div className="digital">
          <img src={analog} alt="img"></img>
          <h3>
            Analog
          </h3>
        </div>
        <div className="digital">
          <img src={smartwatch} alt="img"></img>
          <h3>
            Smartwatch
          </h3>
        </div>
        <div className="digital">
          <img src={automatic} alt="img"></img>
          <h3>
            Automatic
          </h3>
        </div>
         <div className="digital">
          <img src={chronograph} alt="img"></img>
          <h3>
          Chronograph
          </h3>
        </div>
      </div>
    </>
  )
}

export default Card