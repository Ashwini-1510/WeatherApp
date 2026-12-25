import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function Weatherapp(){
     const [weatherInfo,setWeatherInfo] =useState({
            city:"Pune",
            feelslike:24.13,
            humidity:36,
            temp:24.67,
            tempMax:24.67,
            tempMin:24.67,
            weather:"clear sky"

     });
     let updateInfo =(newInfo) => {
        setWeatherInfo(newInfo);
     }



    return(
    <div style={{textAlign:"center"}}>
        <h2>Weather App by Ashwini</h2>
        <SearchBox updateInfo={updateInfo}/>
        <InfoBox info={weatherInfo}/>
        
    </div>
    )
}