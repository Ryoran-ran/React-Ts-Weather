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
  const [isLoading, setIsLoading] = useState(false);

  const handleFetchWeather = async (mode: 'hour' | 'day') => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      if (mode === 'hour') {
        const data = await fetchWeatherData_hour();
        setWeatherData_hour(data);
      } else {
        const data = await fetchWeatherData_day();
        setWeatherData_day(data);
      }

      setDisplayMode(mode);
    } catch (error) {
      setWeatherData_hour(null);
      setWeatherData_day(null);

      const message =
        error instanceof Error
          ? error.message
          : '予期しないエラーが発生しました';

      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h1>天気アプリ（鹿児島市）</h1>

      <div>
        <button disabled={isLoading} onClick={() => handleFetchWeather('hour')}>1時間ごと天気を取得</button>

        <button disabled={isLoading} onClick={() => handleFetchWeather('day')}>1日ごと天気を取得</button>
      </div>

      {isLoading && <p>読み込み中...</p>}

      {errorMessage && (
        <div className="error">
          {errorMessage}
        </div>
      )}

      {/* 1時間ごとの天気 */}
      {weatherData_hour && displayMode === 'hour' && (
        <HourlyWeather weatherData_hour={weatherData_hour} />
      )}

      {/* 1日ごとの天気 */}
      {weatherData_day && displayMode === 'day' && (
        <DailyWeather weatherData_day={weatherData_day} />
      )}

    </>
  )
}

export default App
