
import type { DailyWeatherData } from '../type/type';
import { weatherMap } from '../constants/wheathercode';
import { formatDateTime_day } from '../utils/date';

import '../style/style.css';
import '../App.css'

type DailyWeatherProps = {
  weatherData_day: DailyWeatherData;
};

export function DailyWeather({ weatherData_day }: DailyWeatherProps) {
  return (
    <div className="weatherTable">
        {
          weatherData_day.daily.weather_code.map((code, index) => (
              <div key={index}>
              <p className="weatherInfomation">{formatDateTime_day(weatherData_day.daily.time[index])}</p>
              <p className="weatherInfomation">{weatherMap[code] ?? '不明'}</p>
              <p className="weatherInfomation">⬆️{weatherData_day.daily.temperature_2m_max[index]}°C / ⬇️{weatherData_day.daily.temperature_2m_min[index]}°C</p>
              </div>
          ))
        }
    </div>
  );
}