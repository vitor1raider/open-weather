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
      label: "Sensação térmica",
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
    <div className="flex flex-col text-neutral-900 animate-fade-in">
      <div className="bg-blue-500 flex flex-wrap justify-between items-center p-4 rounded-t-lg text-white gap-2">
        <div className="flex flex-col">
          <span className="text-2xl font-semibold text-white">
            {weather.name}
          </span>
          <p className="text-xs text-white/80 mt-0.5">
            {new Date().toLocaleDateString("pt-br", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            width={100}
            alt={description}
            className="-ml-3 -my-2"
          />
          <div>
            <span className="text-4xl font-semibold text-white">
              {Math.round(weather.main.temp)}°C
            </span>
            <p className="text-sm text-white/90 mt-1">{description}</p>
          </div>
        </div>
      </div>

      <div className="border border-t-0 border-neutral-200 rounded-b-lg divide-y divide-neutral-200">
        {infoItems.map((item, index) => (
          <div key={index} className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 rounded-md bg-neutral-100/70 flex items-center justify-center shrink-0">
              <item.icon size={15} className="text-neutral-700" />
            </div>
            <span className="text-sm text-neutral-500 flex-1">
              {item.label}
            </span>
            <span className="text-sm font-medium text-neutral-900">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
