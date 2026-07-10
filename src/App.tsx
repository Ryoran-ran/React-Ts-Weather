import { useState } from 'react';
import { fetchWeather as fetchWeatherData } from './api/weather';
import type { WeatherData } from './type/type';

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
        <div>
          <h2>天気情報</h2>
          <p>現在の天気: {weatherData.hourly.time[0]}</p>
          <p>現在の天気: {weatherData.hourly.weather_code[0]}</p>
          <p>現在の気温: {weatherData.hourly.temperature_2m[0]}°C</p>
          <p>weatherData: {JSON.stringify(weatherData)}</p>
        </div>
      )}

    </>
  )
}

export default App
