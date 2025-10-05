import React from 'react';
import { ForecastDay } from '../types/weather.types';
import { formatTemperature, formatDate } from '../utils/weatherUtils';
import './Forecast.css';

interface ForecastProps {
  forecast: ForecastDay[];
  units: 'imperial' | 'metric';
}

export const Forecast: React.FC<ForecastProps> = ({ forecast, units }) => {
  return (
    <div className="forecast">
      <h2 className="forecast-title">3-Day Forecast</h2>
      <div className="forecast-grid">
        {forecast.map((day, index) => (
          <div key={index} className="forecast-card">
            <div className="forecast-date">{formatDate(day.date)}</div>
            <div className="forecast-condition">{day.description}</div>
            <div className="forecast-temps">
              <span className="temp-high">{formatTemperature(day.tempMax, units)}</span>
              <span className="temp-divider">/</span>
              <span className="temp-low">{formatTemperature(day.tempMin, units)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
