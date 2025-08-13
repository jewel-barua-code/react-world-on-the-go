import React, { use, useState } from "react";
import Country from "../Country/Country";
import "./Countries.css"

const Countries = ({ countriesPromise }) => {
    const [visitedFlag, setVisitedFlag] = useState([]);
    const [visitedCountries, setVisitedCountries] = useState([]);
  const countries = use(countriesPromise);
  // console.log(countries)

  const handleVisitedCountries = (country) =>{
    console.log('visited countries clicked', country)
    const newVisitedCountries = [...visitedCountries, country];
    setVisitedCountries(newVisitedCountries)
  }

  const handleVisitedFlag = (flag) =>{
    const newVisitedFlags = [...visitedFlag, flag];
    setVisitedFlag(newVisitedFlags);
  }
  return (
    <div>
      <h1>Traveling Countries:{countries.length}</h1>
      <h4>Traveled So Far:{visitedCountries.length}</h4>
      {
        visitedFlag.map(flagvisit => <img src={flagvisit}></img>)
      }
      <ol>
        {visitedCountries.map(visitedCountry => <li>{visitedCountry.name.common}</li>)}
      </ol>
      <div className="countries">
        {countries.map((country) => (
          <Country 
          handleVisitedCountries={handleVisitedCountries} 
          handleVisitedFlag={handleVisitedFlag}
          key={country.ccn3} 
          country={country}></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
