import type { HourlyWeatherData } from '../type/type';
import { weatherMap } from '../constants/wheathercode';
import { formatDateTime_hour } from '../utils/date';

import '../style/style.css';
import '../App.css'

type HourlyWeatherProps = {
  weatherData_hour: HourlyWeatherData;
};

export function HourlyWeather({ weatherData_hour }: HourlyWeatherProps) {
    return (
        <div className="weatherTable">
            {
                weatherData_hour.hourly.weather_code.map((code, index) => (
                    <div key={index}>
                    <p className="weatherInfomation">{formatDateTime_hour(weatherData_hour.hourly.time[index])}</p>
                    <p className="weatherInfomation">{weatherMap[code] ?? '不明'}</p>
                    <p className="weatherInfomation">{weatherData_hour.hourly.temperature_2m[index]}°C</p>
                    </div>
                ))
            }
        </div>
    );
}