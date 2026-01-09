"use client";
import { useEffect, useState } from 'react';

type Weather = { temperature: number; windspeed: number; weathercode: number } | null;

export default function WeatherPage() {
  const [weather, setWeather] = useState<Weather>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        const { latitude, longitude } = pos.coords;
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
        const res = await fetch(url);
        const data = await res.json();
        const current = data.current_weather;
        setWeather({ temperature: current.temperature, windspeed: current.windspeed, weathercode: current.weathercode });
      } catch (e) {
        setError('አየር መረጃ ማግኘት አልተቻለም');
      } finally {
        setLoading(false);
      }
    }, () => {
      setError('እባክዎ የቦታ ፍቃድ ይፍቀዱ');
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-xl">
      <h1 className="mb-4 text-2xl font-bold">አየር ንብረት</h1>
      {loading && <p>በመጫን ላይ...</p>}
      {error && <p className="text-red-300">{error}</p>}
      {weather && (
        <div className="rounded border border-emerald-800/50 p-4">
          <p>ሙቀት: {weather.temperature}°C</p>
          <p>ንፋስ: {weather.windspeed} km/h</p>
        </div>
      )}
    </div>
  );
}
