import { useState } from "react";
import { WeatherData } from "../types/weather";
import { fetchWeather } from "../services/weatherService";

export function useWeather() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const search = async (cityName: string) => {
    if (!cityName.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const data = await fetchWeather(cityName);
      setWeather(data);
      setError(null);
    } catch (err) {
      setError("Cidade não encontrada");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const clear = () => {
    setWeather(null);
    setError(null);
  };

  return { weather, error, loading, search, clear };
}