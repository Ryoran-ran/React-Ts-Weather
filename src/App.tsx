import { useState } from 'react';
import { fetchWeather as fetchWeatherData } from './api/weather';
import type { WeatherData } from './type/type';
import { weatherMap } from './constants/wheathercode';
import './style/style.css';

import './App.css'

function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  return (
    <>
      <h1>天気アプリ</h1>

      <button onClick={async () => {
        try {
          const data = await fetchWeatherData();
          setWeatherData(data);
        } catch (error) {
          console.error(error);
        }
      }}>天気を取得</button>

      {weatherData && (
        <div className="weatherTable">
          {
            weatherData.hourly.weather_code.map((code, index) => (
              <div key={index}>
                <p className="weatherInfomation">{weatherData.hourly.time[index]}</p>
                {/* <p>{code}</p> */}
                <p className="weatherInfomation">{weatherMap[code] ?? '不明'}</p>
                <p className="weatherInfomation">{weatherData.hourly.temperature_2m[index]}°C</p>
              </div>
            ))
          }
        </div>
      )}

    </>
  )
}

export default App
