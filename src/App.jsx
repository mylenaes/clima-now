import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Loader from "./components/Loader";
import BackgroundWrapper from "./components/BackgroundWrapper";
import { getWeatherByCity } from "./services/weatherService";


function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSearch() {
    if (!city.trim()) {
      alert("Digite o nome de uma cidade");
      return;
    }

    try {
      setLoading(true);
      setWeather(null);

      const result = await getWeatherByCity(city);
      setWeather(result);
    } catch (error) {
      alert(error.message || "Erro ao buscar clima");
    } finally {
      setLoading(false);
    }
  }

  return (
    <BackgroundWrapper type={weather?.type}>
      <div className="content">
        <h1>Clima Agora</h1>
        <p>Descubra a previsão do tempo para qualquer cidade</p>

        <SearchBar
          value={city}
          onChange={setCity}
          onSearch={handleSearch}
        />

        {loading && <Loader />}
        {!loading && weather && <WeatherCard data={weather} />}
      </div>
    </BackgroundWrapper>
  );
}

export default App;
