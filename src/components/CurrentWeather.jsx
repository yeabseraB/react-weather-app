import React from 'react';
import { WiHumidity } from "react-icons/wi";
import { FaWind } from "react-icons/fa";


const WeatherCard = ({ weather,darkMode }) => {
  if (!weather){
    return <p>no weather data yet</p>
  }
  const icon = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`;
  return (
    <div className={darkMode ? "weather-card dark-mode" : "weather-card"}>
       <h2 className="city-name">
        {weather.name}</h2>
       <img 
       src={icon}
       alt={weather.weather[0].description}/>
       <h1>{Math.round(weather.main.temp)}°C</h1>
       <p className="condition">
        {weather.weather[0].main}
       </p>
      <p className="high-low">
    H: {Math.round(weather.main.temp_max)}°
    {"|"}
    L: {Math.round(weather.main.temp_min)}°
      </p>
      <div className="weather-info">
        <div className="info-item">
          <WiHumidity/>
          <span>{weather.main.humidity}%</span>
        </div>
        <div className="info-item">
          <FaWind />
          <span>{weather.wind.speed}m/s</span>
        </div>
        </div>
      </div>
  );
}
export default WeatherCard;
