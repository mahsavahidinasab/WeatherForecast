import React from "react";
function WeatherCard({ weather, unit }) {
  const symbol = unit === "metric" ? "°C" : "°F";
  const windUnit = unit === "metric" ? "m/s" : "mph";
  const icon = weather.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    <section className="current-card">
      <div className="current-top">
        <div>
          <p className="card-label">CURRENT WEATHER</p>
          <h2>{weather.name}, <span>{weather.sys.country}</span></h2>
          <p className="date-line">{new Date().toLocaleDateString(undefined, {
            weekday: "long", month: "long", day: "numeric"
          })}</p>
        </div>
        <div className="weather-icon-wrap">
          <img src={iconUrl} alt={weather.weather[0].description} />
        </div>
      </div>

      <div className="temperature-row">
        <div className="temperature">{Math.round(weather.main.temp)}<span>{symbol}</span></div>
        <div className="condition">
          <p>{weather.weather[0].description}</p>
          <span>Feels like {Math.round(weather.main.feels_like)}{symbol}</span>
        </div>
      </div>

      <div className="details-grid">
        <div className="detail-item"><span className="detail-icon">💧</span><div><small>HUMIDITY</small><strong>{weather.main.humidity}%</strong></div></div>
        <div className="detail-item"><span className="detail-icon">💨</span><div><small>WIND SPEED</small><strong>{weather.wind.speed} {windUnit}</strong></div></div>
        <div className="detail-item"><span className="detail-icon">◉</span><div><small>PRESSURE</small><strong>{weather.main.pressure} hPa</strong></div></div>
        <div className="detail-item"><span className="detail-icon">🌡️</span><div><small>HIGH / LOW</small><strong>{Math.round(weather.main.temp_max)}° / {Math.round(weather.main.temp_min)}°</strong></div></div>
      </div>
    </section>
  );
}

export default WeatherCard;