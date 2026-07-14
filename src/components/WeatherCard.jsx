import React from 'react';
import { WiHumidity } from "react-icons/wi";
import { FaWind } from "react-icons/fa";


const WeatherCard = ({ weather }) => {
  if (!weather){
    return <p>no weather data yet</p>
  }
  return (
    <div className="weather">    
       <p className="temperature">{weather.main.temp}°C</p>
       <p className="city">{weather.name}</p>
       <div className="weather-data">
        <div className="weather-info">
          <WiHumidity size={30} />
            <p>{weather.main.humidity}%</p>
            <span>Humidity</span>
          </div>
            <div className="weather-info">
            <FaWind size={30} />
            <p>{weather.wind.speed} m/s</p>
            <span>Wind Speed</span>
            </div>
            </div>
          </div>
  )
}

export default WeatherCard;
