const URL = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m,weather_code&timezone=Asia%2FTokyo";

// api/weather.ts
export async function fetchWeather() {
  const response = await fetch(URL);

  if (!response.ok) {
    throw new Error("取得に失敗しました");
  }

  return response.json();
}