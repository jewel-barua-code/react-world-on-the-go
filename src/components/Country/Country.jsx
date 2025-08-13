import React, { useState } from "react";
import "./Country.css"

const Country = ({ country, handleVisitedCountries, handleVisitedFlag}) => {
  const [visited, setVisited] = useState(false);
  const handleVisited =() =>{
    console.log('visited clicked');
    // if(visited === true){
    //   setVisited(false);
    // }
    // else{
    //   setVisited(true);
    // }

    setVisited(!visited)
    handleVisitedCountries(country);
  }
 
  return (
    <div className={`country ${visited && 'country-visited'}`}>
      <h2>Name:{country.name.common}</h2>
      <img src={country.flags.png} alt="" />
      <p>Independent:{country.independent ? 'free': 'not free'}</p>
      <button onClick={handleVisited}>{visited ? "visited" : "not visited"}</button>
      <button onClick={()=>handleVisitedFlag(country.flags.png)}>Visited Flag</button>
    </div>
  );
};

export default Country;
