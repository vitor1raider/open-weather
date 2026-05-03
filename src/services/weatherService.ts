import { WeatherData } from "@/types/weather";

export const fetchWeather = async (cityName: string): Promise<WeatherData> => {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${process.env.REACT_APP_API_KEY}&units=metric&lang=pt_br`,
    );
    const data = await response.json();

    if (data.cod !== 200) {
      throw new Error(data.message || "Cidade não encontrada");
    }

    return data;
  } catch (error) {
    throw new Error("Error fetching weather data: " + error);
  }
};
