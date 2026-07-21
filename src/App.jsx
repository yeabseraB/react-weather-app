import React from 'react'
import CurrentWeather from './components/CurrentWeather';
import SearchBar from './components/SearchBar';
import { useState,useEffect } from "react";
import "./App.css";


const App = () => {
  const[city, setCity] = useState("");
  const[weather,setWeather] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const[loading, setLoading] = useState(false);
  const[error, setError] = useState("");
  const handleSearch = async () => {
    setLoading(true);
    setError("");
    const API_KEY = import.meta.env.VITE_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      console.log("response:", data);
      if (Number(data.cod)!== 200){
        setError(data.message);
        setWeather(null);
        return;
      }
      setWeather(data);
    } catch (error) {
      console.error("Error fetching weather data:", error);
      setError("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };
   useEffect(()=>{
    const savedWeather= localStorage.getItem("weather");
    
    if (savedWeather){
      setWeather(JSON.parse(savedWeather));
    }
  }, []);
  useEffect(()=>{
    localStorage.setItem("weather" , JSON.stringify(weather));
  },[weather]);
  return (

    <div className={darkMode ? "app dark-mode" : "app"}>
      {loading && <p>Loading...</p>}
      {error && <p className="error-">{error}</p>}
      <div className='header'>
      <h1 >Weather App</h1>
      <label className="switch">
        <input
          type="checkbox"
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
        />
        <span className="slider round"></span>
      </label>
      </div>
      <div className="weather-container">
      <SearchBar
      city={city}
      setCity={setCity} 
      handleSearch={handleSearch}
      />
      
      <CurrentWeather 
      weather={weather} 
      darkMode={darkMode} />
      </div>
      
    </div>
  );
};

export default App



   