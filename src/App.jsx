import React from 'react'
import WeatherCard from './components/WeatherCard';
import SearchBar from './components/SearchBar';
import { useState } from "react";


const App = () => {
  const[city, setCity] = useState("");
  const[Weather,setWeather] = useState(null);
  const handleSearch = async () =>{
    const API_KEY = import.meta.env.VITE_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    console.log("response:",data);
    setWeather(data);
    }
  return (
    <div className="app">
      <h1>Weather App</h1>
      <SearchBar
      city={city}
      setCity={setCity} 
      handleSearch={handleSearch}
      />
      <WeatherCard weather={Weather} />
    </div>
  );
};

export default App



   