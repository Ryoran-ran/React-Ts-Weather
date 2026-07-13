import type { HourlyWeatherData, DailyWeatherData } from '../type/type';

const URL_hour = "https://api.open-meteo.com/v1/forecast?latitude=31.5667&longitude=130.55&hourly=temperature_2m,weather_code&timezone=Asia%2FTokyo";
const URL_day = "https://api.open-meteo.com/v1/forecast?latitude=31.5667&longitude=130.55&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=Asia%2FTokyo";

// api/weather.ts
//1時間ごとの天気を取得する関数
export async function fetchWeather_hour(): Promise<HourlyWeatherData> {
  const response = await fetch(URL_hour);

  if (!response.ok) {
    throw new Error("取得に失敗しました");
  }

  return response.json();
}

//一日ごとの天気を取得する関数
export async function fetchWeather_day(): Promise<DailyWeatherData> {
  const response = await fetch(URL_day);

  if (!response.ok) {
    throw new Error("取得に失敗しました");
  }

  return response.json();
}
