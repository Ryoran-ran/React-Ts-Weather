import { useState } from 'react';
import { fetchWeather_hour as fetchWeatherData_hour 
    , fetchWeather_day as fetchWeatherData_day
} from './api/weather';
import type { HourlyWeatherData ,DailyWeatherData } from './type/type';
import { weatherMap } from './constants/wheathercode';
import { formatDateTime_hour ,formatDateTime_day } from './utils/date';

import './style/style.css';
import './App.css'

function App() {
  const [weatherData_hour, setWeatherData_hour] = useState<HourlyWeatherData | null>(null);
  const [weatherData_day, setWeatherData_day] = useState<DailyWeatherData | null>(null);
  const [displayMode, setDisplayMode] = useState<'hour' | 'day'>('hour');

  return (
    <>
      <h1>天気アプリ</h1>

      <div>
        <button onClick={async () => {
          try {
            const data = await fetchWeatherData_hour();
            setWeatherData_hour(data);
            setDisplayMode('hour');
          } catch (error) {
            console.error(error);
          }
        }}>1時間ごと天気を取得</button>

        <button onClick={async () => {
          try {
            const data = await fetchWeatherData_day();
            setWeatherData_day(data);
            setDisplayMode('day');
          } catch (error) {
            console.error(error);
          }
        }}>1日ごと天気を取得</button>
      </div>

      {/* 1時間ごとの天気 */}
      {weatherData_hour && displayMode === 'hour' && (
        <div className="weatherTable">
          {
            weatherData_hour.hourly.weather_code.map((code, index) => (
              <div key={index}>
                <p className="weatherInfomation">{formatDateTime_hour(weatherData_hour.hourly.time[index])}</p>
                {/* <p>{code}</p> */}
                <p className="weatherInfomation">{weatherMap[code] ?? '不明'}</p>
                <p className="weatherInfomation">{weatherData_hour.hourly.temperature_2m[index]}°C</p>
              </div>
            ))
          }
        </div>
      )}

      {/* 1日ごとの天気 */}
      {weatherData_day && displayMode === 'day' && (
        <div className="weatherTable">
          {
            weatherData_day.daily.weather_code.map((code, index) => (
              <div key={index}>
                <p className="weatherInfomation">{formatDateTime_day(weatherData_day.daily.time[index])}</p>
                {/* <p>{code}</p> */}
                <p className="weatherInfomation">{weatherMap[code] ?? '不明'}</p>
                <p className="weatherInfomation">⬆️{weatherData_day.daily.temperature_2m_max[index]}°C / ⬇️{weatherData_day.daily.temperature_2m_min[index]}°C</p>
              </div>
            ))
          }
        </div>
      )}

    </>
  )
}

export default App
