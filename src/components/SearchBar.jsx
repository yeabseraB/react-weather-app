import React from 'react';
 
// we need usestate for react to remember user input

const SearchBar = ({city, setCity,handleSearch}) => {
    
  return (
    <div className="search-bar">
      <input
      value={city}
      onChange={(e)=>setCity(e.target.value)} 
      type="text" 
      placeholder="Enter city name..." />
      <button onClick={handleSearch}>
        Search
    </button>
    </div>
  )   
}

export default SearchBar;
