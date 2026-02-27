import React, { useState } from "react";
import { team } from "../Data/Healteam-details";
// import DisplayDetails from "./Homecomponent";

function DataDisplay()
{
  const [info, setInfo] = useState(null);

  const showDetails = (name) => {
    // Debugging: Open your browser console to see this!
    console.log("Clicked:", name); 
    setInfo(team[name]); 
  };

  return (
    
    <div className="container">
     
      <div className='card' style={{ display: 'flex', gap: '10px' }}>
        <div className='child1'>
          <img src="ganaimage.jpg" alt="gansai" />
          <p>Ganasai</p>
          <button onClick={() => showDetails('ganasai')}>View Details</button>
        </div>
        <div className="child2">
          <img src="lokeshimage.jpg" alt="lokesh" />
          <p>Lokesh</p>
          <button onClick={() => showDetails('lokesh')}>View Details</button>
        </div>
        <div className="child3">
          <img src="varshithaimage.jpeg" alt="varshitha" />
          <p>Varshitha</p>
          <button onClick={() => showDetails('varshitha')}>View Details</button>
        </div>
         <div className="child4">
          <img src="harshaimage.jpg" alt="harsha" />
          <p>Harsha</p>
          <button onClick={() => showDetails('harsha')}>View Details</button>
        </div>
      </div>

     

      {/* The Detail View */}
      {info ? (
        <div className="details-panel" style={{ padding: '20px', border: '1px solid blue' }}>
          <h3>Details Found:</h3>
          <p>Hobbies: {info.hobby}</p>
          <p>Role: {info.role}</p>
          <button onClick={() => setInfo(null)}>Close</button>
        </div>
      ) : (
        <p>see the roles here</p>
      )}
    </div>
  );

}

export default  DataDisplay;