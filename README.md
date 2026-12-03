# SkyCast — Weather Forecast App

A simple, responsive weather app built with React and the OpenWeatherMap API. Search for a city to see current conditions and a five-day forecast. Switch between Celsius and Fahrenheit.

## Requirements

- Node.js (version 18 or newer recommended)
- An API key from [OpenWeatherMap](https://openweathermap.org/api)

## Setup

1. Download or clone this project.
2. Open a terminal in the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a file named `.env` in the project root. Copy the contents of `.env.example` into it and replace the example value with your API key:

   ```env
   VITE_OPENWEATHER_API_KEY=your_actual_api_key
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed in the terminal (usually `http://localhost:5173`).

To create a production build, run `npm run build`.

## Features

- Search weather by city name
- Current temperature, feels-like temperature, humidity, wind speed and pressure
- Five-day forecast
- Celsius / Fahrenheit toggle
- Loading state and clear error messages
- Responsive layout for desktop and mobile

## Project structure

```text
weather-forecast-app/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── WeatherCard.jsx
│   │   └── Forecast.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .env.example
├── index.html
├── package.json
└── README.md
```

## API and libraries

- **React** — builds the user interface with reusable components.
- **Vite** — starts the development server and creates the production build.
- **OpenWeatherMap Current Weather API** — provides current weather conditions.
- **OpenWeatherMap 5 Day / 3 Hour Forecast API** — provides forecast data. The app groups these results by date and displays one forecast item for each of the next five days.

The API key is read from the `VITE_OPENWEATHER_API_KEY` environment variable. Do not commit your real `.env` file to GitHub.
