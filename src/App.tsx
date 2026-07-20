import { useState } from 'react';
import { fetchWeather_hour as fetchWeatherData_hour 
    , fetchWeather_day as fetchWeatherData_day
} from './api/weather';
import type { HourlyWeatherData ,DailyWeatherData } from './type/type';

import { DailyWeather } from './component/DailyWeather';
import { HourlyWeather } from './component/HourlyWeather';

import './style/style.css';
import './App.css'

function App() {
  const [weatherData_hour, setWeatherData_hour] = useState<HourlyWeatherData | null>(null);
  const [weatherData_day, setWeatherData_day] = useState<DailyWeatherData | null>(null);
  const [displayMode, setDisplayMode] = useState<'hour' | 'day'>('hour');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  return (
    <>
      <h1>天気アプリ（鹿児島市）</h1>

      <div>
        <button onClick={async () => {
          try {
            setErrorMessage("");
            const data = await fetchWeatherData_hour();
            setWeatherData_hour(data);
            setDisplayMode('hour');
          } catch (error) {
            setWeatherData_hour(null);
            setWeatherData_day(null);
            const message =
              error instanceof Error
                ? error.message
                : '予期しないエラーが発生しました';

            setErrorMessage(message);
          }
        }}>1時間ごと天気を取得</button>

        <button onClick={async () => {
          try {
            setErrorMessage("");
            const data = await fetchWeatherData_day();
            setWeatherData_day(data);
            setDisplayMode('day');
          } catch (error) {
            setWeatherData_hour(null);
            setWeatherData_day(null);
            const message =
              error instanceof Error
                ? error.message
                : '予期しないエラーが発生しました';

            setErrorMessage(message);
          }
        }}>1日ごと天気を取得</button>
      </div>

      {errorMessage && (
        <div className="error">
          {errorMessage}
        </div>
      )}

      {/* 1時間ごとの天気 */}
      {weatherData_hour && displayMode === 'hour' && (
        <div>
          <HourlyWeather weatherData_hour={weatherData_hour} />
        </div>
      )}

      {/* 1日ごとの天気 */}
      {weatherData_day && displayMode === 'day' && (
        <div>
          <DailyWeather weatherData_day={weatherData_day} />
        </div>
        
      )}

    </>
  )
}

export default App
