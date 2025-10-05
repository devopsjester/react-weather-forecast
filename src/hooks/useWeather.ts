import { useState, useEffect } from 'react';
import { WeatherData, Location } from '../types/weather.types';
import { getWeatherData, getCurrentLocation, reverseGeocode, geocodeLocation } from '../services/weatherService';
import { logger } from '../utils/logger';

interface UseWeatherResult {
  weatherData: WeatherData | null;
  loading: boolean;
  error: string | null;
  searchLocation: (query: string) => Promise<void>;
  loadCurrentLocation: () => Promise<void>;
}

export const useWeather = (): UseWeatherResult => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWeatherForLocation = async (location: Location) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getWeatherData(location);
      setWeatherData(data);
      logger.info('Weather data loaded successfully');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch weather data';
      setError(errorMessage);
      logger.error('Failed to fetch weather data', err);
    } finally {
      setLoading(false);
    }
  };

  const loadCurrentLocation = async () => {
    try {
      setLoading(true);
      setError(null);
      logger.info('Loading current location weather');
      
      const coords = await getCurrentLocation();
      const location = await reverseGeocode(coords.lat, coords.lon);
      
      if (!location) {
        throw new Error('Could not determine location from coordinates');
      }
      
      await fetchWeatherForLocation(location);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to get current location';
      setError(errorMessage);
      logger.error('Failed to load current location', err);
      setLoading(false);
    }
  };

  const searchLocation = async (query: string) => {
    try {
      setLoading(true);
      setError(null);
      logger.info('Searching for location', { query });
      
      const location = await geocodeLocation(query);
      
      if (!location) {
        throw new Error(`Location "${query}" not found`);
      }
      
      await fetchWeatherForLocation(location);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to search location';
      setError(errorMessage);
      logger.error('Failed to search location', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCurrentLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    weatherData,
    loading,
    error,
    searchLocation,
    loadCurrentLocation,
  };
};
