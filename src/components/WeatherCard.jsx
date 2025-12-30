import {
  Cloud,
  Sun,
  CloudRain,
  CloudSnow,
  CloudLightning
} from "lucide-react";
import "../styles/weatherCard.css";

function getWeatherIcon(type) {
  switch (type) {
    case "clear":
      return <Sun size={64} />;
    case "rain":
      return <CloudRain size={64} />;
    case "snow":
      return <CloudSnow size={64} />;
    case "storm":
      return <CloudLightning size={64} />;
    default:
      return <Cloud size={64} />;
  }
}

export default function WeatherCard({ data }) {
  if (!data) return null;

  return (
    <div className="weather-card">
      <h2 className="city">{data.city}</h2>

      <div className="icon">
        {getWeatherIcon(data.type)}
      </div>

      <div className="temperature">
        {Math.round(data.temp)}°
      </div>

      <p className="description">{data.description}</p>

      <div className="details">
        <div className="detail">
          <span>Sensação</span>
          <strong>{Math.round(data.feelsLike)}°</strong>
        </div>

        <div className="detail">
          <span>Umidade</span>
          <strong>{data.humidity}%</strong>
        </div>

        <div className="detail">
          <span>Vento</span>
          <strong>{data.wind} km/h</strong>
        </div>
      </div>
    </div>
  );
}
