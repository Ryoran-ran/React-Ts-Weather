export type HourlyWeatherData = {
  hourly:{
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
  }
  
};

export type DailyWeatherData = {
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weather_code: number[];
  }
};