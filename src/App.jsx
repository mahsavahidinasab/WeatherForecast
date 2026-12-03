import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function App() {
  const [city, setCity] = useState("Montreal");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [unit, setUnit] = useState("metric");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function searchWeather(searchCity = city, selectedUnit = unit) {
    const cleanCity = searchCity.trim();

    if (!cleanCity) {
      setError("Please enter a city name.");
      return;
    }

    if (!API_KEY) {
      setError("API key is missing.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cleanCity)}&appid=${API_KEY}&units=${selectedUnit}`;
      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(cleanCity)}&appid=${API_KEY}&units=${selectedUnit}`;

      const [currentResponse, forecastResponse] = await Promise.all([
        fetch(currentUrl),
        fetch(forecastUrl)
      ]);

      if (!currentResponse.ok) {
        if (currentResponse.status === 404) {
          throw new Error("We couldn't find that city. Check the spelling and try again.");
        }
        if (currentResponse.status === 401) {
          throw new Error("Your API key is not valid yet. Check your OpenWeatherMap key.");
        }
        throw new Error("Weather data is unavailable right now. Please try again.");
      }

      if (!forecastResponse.ok) {
        throw new Error("The forecast could not be loaded. Please try again.");
      }

      const currentData = await currentResponse.json();
      const forecastData = await forecastResponse.json();

      setWeather(currentData);
      setForecast(getDailyForecast(forecastData.list));
      setCity(cleanCity);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  }

  function getDailyForecast(items) {
    const days = {};

    items.forEach((item) => {
      const date = item.dt_txt.split(" ")[0];
      if (!days[date] || item.dt_txt.includes("12:00:00")) {
        days[date] = item;
      }
    });

    return Object.values(days).slice(0, 5);
  }

  function changeUnit(nextUnit) {
    if (nextUnit !== unit) {
      setUnit(nextUnit);
      if (weather) searchWeather(city, nextUnit);
    }
  }

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="/" aria-label="Weather Forecast App home">
          <span className="brand-icon">☀</span>
          <span>Weather App</span>
        </a>
        
      </header>

      <section className="intro">
        <h1>Weather, <span>at a glance.</span></h1>
        <p className="intro-copy">Find out what's happening outside and plan your week.</p>
      </section>

      <SearchBar onSearch={searchWeather} city={city} />

      <div className="unit-switch" aria-label="Temperature unit">
        <button className={unit === "metric" ? "active" : ""} onClick={() => changeUnit("metric")}>°C</button>
        <button className={unit === "imperial" ? "active" : ""} onClick={() => changeUnit("imperial")}>°F</button>
      </div>

      {error && <div className="error-message" role="alert">⚠ {error}</div>}
      {loading && <div className="loading"><span className="spinner" /> Getting the latest weather...</div>}

      {!weather && !loading && !error && (
        <div className="welcome-card">
          <div className="welcome-icon">🌤️</div>
          <h2>Ready when you are</h2>
          <p>Search for a city above to see its current weather and five-day forecast.</p>
          <button className="sample-button" onClick={() => searchWeather("Montreal")}>Try Montreal <span>→</span></button>
        </div>
      )}

      {weather && !loading && (
        <div className="weather-content">
          <WeatherCard weather={weather} unit={unit} />
          <Forecast forecast={forecast} unit={unit} />
        </div>
      )}

      <footer>Made with ❤️ and React</footer>
    </main>
  );
}

export default App;