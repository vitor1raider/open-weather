import { FormEvent, useRef } from "react";
import { useWeather } from "./hooks/useWeather";
import { Search, X } from "lucide-react";
import { WeatherCard } from "./components/WeatherCard";
import "./index.css";

function App() {
  const { weather, error, loading, search, clear } = useWeather();
  const cityRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    search(cityRef.current?.value || "");
  };

  const handleClear = () => {
    if (cityRef.current) cityRef.current.value = "";
    clear();
  };

  return (
    <main className="flex items-center h-screen sm:px-0 px-4">
      <div className="bg-white flex flex-col mx-auto p-5 rounded-2xl w-[500px] shadow-lg gap-4">
        <form onSubmit={handleSubmit} className="flex relative">
          <input
            type="text"
            ref={cityRef}
            aria-label="Nome da cidade"
            disabled={loading}
            className="pl-10 pr-8 w-full h-10 rounded-lg text-neutral-900 placeholder:text-neutral-400/70 border border-neutral-300 outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            placeholder="Digite o nome da cidade"
          />
          <div className="absolute h-10 pl-2.5 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-neutral-400/70" />
          </div>
          <button
            type="button"
            onClick={handleClear}
            aria-label="Limpar busca"
            className="absolute h-10 right-0 px-3 flex items-center justify-center"
          >
            <X strokeWidth={2} className="w-4 h-4 text-neutral-400/70" />
          </button>
        </form>

        {loading && (
          <div className="flex flex-col gap-3 animate-pulse">
            <div className="h-28 bg-neutral-100 rounded-t-lg" />
            <div className="flex flex-col gap-2 px-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-10 bg-neutral-100 rounded-md" />
              ))}
            </div>
          </div>
        )}

        {error && !loading && (
          <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg text-red-500 text-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 shrink-0"
              viewBox="0 0 512 512"
            >
              <path
                fill="currentColor"
                d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm0-384c13.3 0 24 10.7 24 24l0 112c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-112c0-13.3 10.7-24 24-24zm-32 224a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"
              />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {weather && !loading && <WeatherCard weather={weather} />}
      </div>
    </main>
  );
}

export default App;
