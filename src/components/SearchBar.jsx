import React from 'react';
import { FaSearch } from "react-icons/fa";


const SearchBar = ({city, setCity,handleSearch}) => {
  return (
    <div className="search-bar">
      <input
      value={city}
      onChange={(e)=>setCity(e.target.value)} 
      type="text" 
      placeholder="Search city ..." 
      onChange={(e) => setCity(e.target.value)}
      onKeyDown={(e) =>{
        if(e.key === "Enter"){
          handleSearch();
        }
      }}
      />
      <button onClick={handleSearch}>
        <FaSearch/>
      </button>
    </div>
  )   
}

export default SearchBar;
