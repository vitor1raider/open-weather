import { Wind, Thermometer, Droplet, Compass } from "lucide-react";
import { WeatherData } from "../types/weather";

interface WeatherCardProps {
  weather: WeatherData;
}

export function WeatherCard({ weather }: WeatherCardProps) {
  const description = weather.weather[0].description.replace(/^\w/, (c) =>
    c.toUpperCase(),
  );

  const infoItems = [
    {
      label: "Sensação Térmica",
      value: `${Math.round(weather.main.feels_like)}°C`,
      icon: Thermometer,
    },
    {
      label: "Máx. / Mín.",
      value: `${Math.round(weather.main.temp_max)}°C / ${Math.round(weather.main.temp_min)}°C`,
      icon: Thermometer,
    },
    {
      label: "Vento",
      value: `${(weather.wind.speed * 3.6).toFixed(1)} km/h`,
      icon: Wind,
    },
    {
      label: "Umidade",
      value: `${weather.main.humidity}%`,
      icon: Droplet,
    },
    {
      label: "Pressão",
      value: `${weather.main.pressure} hPa`,
      icon: Compass,
    },
  ];

  return (
    <div className="flex flex-col py-5 text-neutral-900">
      <div className="bg-blue-500 flex flex-col p-4 rounded-lg text-white">
        <div className="flex justify-between items-center">
          <span className="text-4xl font-bold">{weather.name}</span>
          <span>{new Date().toLocaleDateString("pt-br")}</span>
        </div>
        <div className="flex items-center gap-2">
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            width={100}
            alt={description}
          />
          <div className="flex flex-col">
            <span className="text-4xl font-semibold">
              {Math.round(weather.main.temp)}°C
            </span>
            <span>{description}</span>
          </div>
        </div>
      </div>

      <div className="rounded-lg flex flex-col p-2 divide-y divide-neutral-300">
        {infoItems.map((item, index) => (
          <div key={index} className="flex text-neutral-900 py-2">
            <span>
              <item.icon size={20} />
            </span>
            <div className="pl-4 flex justify-between w-full">
              <span>{item.label}</span>
              <span>{item.value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
