const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export async function getWeatherByCity(city) {
  const response = await fetch(
    `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=pt_br`
  );

  if (!response.ok) {
    throw new Error("Cidade não encontrada");
  }

  const data = await response.json();

  return {
    city: data.name,
    temp: data.main.temp,
    feelsLike: data.main.feels_like,
    humidity: data.main.humidity,
    wind: Math.round(data.wind.speed * 3.6), 
    description: data.weather[0].description,
    type: mapWeatherType(data.weather[0].main)
  };
}

function mapWeatherType(main) {
  switch (main.toLowerCase()) {
    case "clear":
      return "clear";
    case "clouds":
      return "clouds";
    case "rain":
    case "drizzle":
      return "rain";
    case "thunderstorm":
      return "storm";
    case "snow":
      return "snow";
    case "mist":
    case "fog":
    case "haze":
      return "fog";
    default:
      return "default";
  }
}
