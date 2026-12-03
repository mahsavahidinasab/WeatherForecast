import React from "react";
function Forecast({ forecast, unit }) {
  const symbol = unit === "metric" ? "°" : "°";

  function getDay(dateText) {
    return new Date(`${dateText}T12:00:00`).toLocaleDateString(undefined, { weekday: "short" });
  }

  return (
    <section className="forecast-section">
      <div className="section-heading">
        <div>
          <p className="card-label">PLAN AHEAD</p>
          <h2>5-day forecast</h2>
        </div>
        <span className="forecast-caption">NEXT FEW DAYS</span>
      </div>

      <div className="forecast-grid">
        {forecast.map((item) => (
          <article className="forecast-day" key={item.dt}>
            <p className="forecast-day-name">{getDay(item.dt_txt.split(" ")[0])}</p>
            <img src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`} alt={item.weather[0].description} />
            <strong>{Math.round(item.main.temp)}{symbol}</strong>
            <span>{item.weather[0].main}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Forecast;