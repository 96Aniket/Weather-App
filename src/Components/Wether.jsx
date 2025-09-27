import React, { useEffect, useRef, useState } from 'react'
import'./Wether.css'
import searchicon from '../assets/loupe.png';
import clean from '../assets/clean-air.png';
import humidity from '../assets/humidity.png';
import wind from '../assets/wind.png';
import clear_icon from '../assets/clean-air.png';

import cloud_icon from '../assets/clouds.png';
import drizzle_icon from '../assets/drizzle.png';
import rain_icon from '../assets/rain.png';
import snow_icon from '../assets/snow.png';

const Wether = () => {

    const inputRef = useRef()
    const[weatherData,setWeatherData]=useState(false);
    const allIcons = {
        "01d":clear_icon,
        "01n":clear_icon,
        "02d":cloud_icon,
        "02n":cloud_icon,
        "03d":cloud_icon,
        "03n":cloud_icon,
        "04d":drizzle_icon,
        "04n":drizzle_icon,
        "09d":rain_icon,
        "09n":rain_icon,
        "10d":rain_icon,
        "10n":rain_icon,
        "13d":snow_icon,
        "13n":snow_icon,
    }

    const search = async (city)=>{
        if(city === ""){
            alert("Enter City Name");
            return;
        }
        try{
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;


            const res = await fetch(url);
            const data = await res.json();
            console.log(data);
            const icon = allIcons[data.weather[0].icon]||clear_icon;
            setWeatherData({
                humidity:data.main.humidity,
                windSpeed:data.wind.speed,
                temperature:Math.floor(data.main.temp),
                location:data.name,
                icon:icon
            })


        }catch (error){
            setWeatherData(false);
            console.error("Error in fetching weather data");
        }
    }
    useEffect(()=>{
        search("Pune");
    },[])
  return (
    <div className='weather'>
      <div className='search-bar'>
        <input ref={inputRef} type='text' placeholder='Search' />
        <img src={searchicon} className='search-icon' onClick={()=>search(inputRef.current.value)} />
      </div>
        
        
        <img src={weatherData.icon} className='weather-icon'/>
        <p className='temperature'>{weatherData.temperature}'c</p>
        <p className='location'>{weatherData.location}</p>
        <div className='weather-data'>
            <div className='col'>
                <img src={humidity} />
                <div>
                    <p>{weatherData.humidity} %</p>
                    <span>Humidity</span>
                </div>
            </div>
            <div className='col'>
                <img src={wind} />
                <div>
                    <p>{weatherData.windSpeed} 'Km/h</p>
                    <span>Wind Speed</span>
                </div>
            </div>
        </div>
        
    </div>
  )
}

export default Wether
