import React from 'react';
import { CurrentWeather as CurrentWeatherType } from '../types/weather.types';
import { formatTemperature, formatWindSpeed } from '../utils/weatherUtils';
import './CurrentWeather.css';

interface CurrentWeatherProps {
  weather: CurrentWeatherType;
  location: {
    city: string;
    state?: string;
    country: string;
  };
  units: 'imperial' | 'metric';
}

export const CurrentWeather: React.FC<CurrentWeatherProps> = ({ weather, location, units }) => {
  const locationDisplay = location.state
    ? `${location.city}, ${location.state}, ${location.country}`
    : `${location.city}, ${location.country}`;

  return (
    <div className="current-weather">
      <h1 className="location">{locationDisplay}</h1>
      <div className="temperature-display">
        <span className="temperature">{formatTemperature(weather.temperature, units)}</span>
      </div>
      <p className="condition">{weather.description}</p>
      <p className="feels-like">Feels like {formatTemperature(weather.feelsLike, units)}</p>
      
      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{weather.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind</span>
          <span className="detail-value">{formatWindSpeed(weather.windSpeed, units)}</span>
        </div>
      </div>
    </div>
  );
};
