import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
            city: "Bhopal",
            feelsLike: 33.3,
            temp: 36.08,
            tempMin: 36.08,
            tempMax: 36.08,
            humidity: 10,
            weather: "Clear Sky",
        });

        let updateInfo = (newInfo) => {
            setWeatherInfo(newInfo);
        }
    return (
        <div>
            <h1 style={{textAlign: "center"}}>Weather App by Pawan</h1>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}