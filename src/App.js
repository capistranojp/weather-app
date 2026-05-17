import { useState } from "react";
import "./App.css";

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

const weatherIcons = {
  Clear: "☀️",
  Clouds: "☁️",
  Rain: "🌧️",
  Drizzle: "🌦️",
  Thunderstorm: "⛈️",
  Snow: "❄️",
  Mist: "🌫️",
  Fog: "🌫️",
  Haze: "🌫️",
  Smoke: "🌫️",
  Dust: "🌪️",
  Sand: "🌪️",
  Tornado: "🌪️",
};

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city.trim()}&appid=${API_KEY}&units=metric`
      );

      if (response.status === 404) {
        setError("City not found");
        return;
      }

      if (!response.ok) {
        setError("Something went wrong. Please try again.");
        return;
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") fetchWeather();
  };

  const weatherMain = weather?.weather?.[0]?.main;
  const icon = weatherIcons[weatherMain] || "🌡️";

  return (
    <div className="app">
      <div className="card">
        {/* Header */}
        <div className="header">
          <span className="header-icon">🌍</span>
          <h1 className="title">Weather App</h1>
          <p className="subtitle">Weather Check Web App</p>
        </div>

        {/* Search */}
        <div className="search-row">
          <input
            className="input"
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="btn" onClick={fetchWeather} disabled={loading}>
            {loading ? "..." : "Search"}
          </button>
        </div>

        {/* States */}
        {loading && (
          <div className="state-box">
            <div className="spinner" />
            <p className="state-text">Loading...</p>
          </div>
        )}

        {error && !loading && (
          <div className="error-box">
            <span className="error-icon">⚠️</span>
            <p className="error-text">{error}</p>
          </div>
        )}

        {/* Weather Result */}
        {weather && !loading && (
          <div className="result">
            <div className="weather-icon">{icon}</div>

            <h2 className="city-name">
              {weather.name}
              <span className="country">, {weather.sys.country}</span>
            </h2>

            <div className="temp">{Math.round(weather.main.temp)}°C</div>

            <div className="condition">
              {weather.weather[0].description
                .split(" ")
                .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                .join(" ")}
            </div>

            <div className="details-grid">
              <div className="detail">
                <span className="detail-label">Feels Like</span>
                <span className="detail-value">
                  {Math.round(weather.main.feels_like)}°C
                </span>
              </div>
              <div className="detail">
                <span className="detail-label">Humidity</span>
                <span className="detail-value">{weather.main.humidity}%</span>
              </div>
              <div className="detail">
                <span className="detail-label">Wind</span>
                <span className="detail-value">
                  {weather.wind.speed} m/s
                </span>
              </div>
              <div className="detail">
                <span className="detail-label">Pressure</span>
                <span className="detail-value">
                  {weather.main.pressure} hPa
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
