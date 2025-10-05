import React from 'react';
import './App.css';
import { useWeather } from './hooks/useWeather';
import { SearchBar } from './components/SearchBar';
import { CurrentWeather } from './components/CurrentWeather';
import { Forecast } from './components/Forecast';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { getBackgroundForWeather, getTimeOfDay } from './utils/weatherUtils';

function App() {
  const { weatherData, loading, error, searchLocation, loadCurrentLocation } = useWeather();

  const backgroundStyle = weatherData
    ? getBackgroundForWeather(
        weatherData.current.condition,
        getTimeOfDay(
          weatherData.current.timestamp,
          weatherData.current.sunrise,
          weatherData.current.sunset
        )
      )
    : { background: 'linear-gradient(to bottom, #87CEEB 0%, #98D8E8 50%, #F0E68C 100%)' };

  return (
    <div className="app" style={backgroundStyle}>
      <div className="app-container">
        <header className="app-header">
          <h1 className="app-title">Weather App</h1>
          <SearchBar onSearch={searchLocation} loading={loading} />
        </header>

        <main className="app-content">
          {loading && <LoadingSpinner />}
          
          {error && !loading && (
            <ErrorMessage message={error} onRetry={loadCurrentLocation} />
          )}
          
          {weatherData && !loading && !error && (
            <>
              <CurrentWeather
                weather={weatherData.current}
                location={weatherData.location}
                units={weatherData.units}
              />
              <Forecast forecast={weatherData.forecast} units={weatherData.units} />
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
