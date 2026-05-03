import { useWeather } from './hooks/useWeather';
import './index.css';

function App() {
  const { weather, error, loading, search, clear } = useWeather();
  
  return (
    <div className="App">
    </div>
  );
}

export default App;
