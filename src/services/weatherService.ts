import { Location, CurrentWeather, ForecastDay, WeatherData } from '../types/weather.types';
import { logger } from '../utils/logger';

const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';

interface OpenMeteoGeocodingResult {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  country_code: string;
  admin1?: string;
}

interface OpenMeteoWeatherResponse {
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    weather_code: number;
    wind_speed_10m: number;
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weather_code: number[];
    sunrise: string[];
    sunset: string[];
  };
  timezone: string;
}

const weatherCodeToCondition = (code: number): { condition: string; description: string } => {
  // WMO Weather interpretation codes
  const mapping: Record<number, { condition: string; description: string }> = {
    0: { condition: 'Clear', description: 'Clear sky' },
    1: { condition: 'Clear', description: 'Mainly clear' },
    2: { condition: 'Clouds', description: 'Partly cloudy' },
    3: { condition: 'Clouds', description: 'Overcast' },
    45: { condition: 'Fog', description: 'Fog' },
    48: { condition: 'Fog', description: 'Depositing rime fog' },
    51: { condition: 'Drizzle', description: 'Light drizzle' },
    53: { condition: 'Drizzle', description: 'Moderate drizzle' },
    55: { condition: 'Drizzle', description: 'Dense drizzle' },
    56: { condition: 'Drizzle', description: 'Light freezing drizzle' },
    57: { condition: 'Drizzle', description: 'Dense freezing drizzle' },
    61: { condition: 'Rain', description: 'Slight rain' },
    63: { condition: 'Rain', description: 'Moderate rain' },
    65: { condition: 'Rain', description: 'Heavy rain' },
    66: { condition: 'Rain', description: 'Light freezing rain' },
    67: { condition: 'Rain', description: 'Heavy freezing rain' },
    71: { condition: 'Snow', description: 'Slight snow fall' },
    73: { condition: 'Snow', description: 'Moderate snow fall' },
    75: { condition: 'Snow', description: 'Heavy snow fall' },
    77: { condition: 'Snow', description: 'Snow grains' },
    80: { condition: 'Rain', description: 'Slight rain showers' },
    81: { condition: 'Rain', description: 'Moderate rain showers' },
    82: { condition: 'Rain', description: 'Violent rain showers' },
    85: { condition: 'Snow', description: 'Slight snow showers' },
    86: { condition: 'Snow', description: 'Heavy snow showers' },
    95: { condition: 'Thunderstorm', description: 'Thunderstorm' },
    96: { condition: 'Thunderstorm', description: 'Thunderstorm with slight hail' },
    99: { condition: 'Thunderstorm', description: 'Thunderstorm with heavy hail' },
  };

  return mapping[code] || { condition: 'Clear', description: 'Unknown' };
};

export const geocodeLocation = async (query: string): Promise<Location | null> => {
  try {
    logger.info('Geocoding location', { query });
    
    const response = await fetch(`${GEOCODING_API}?name=${encodeURIComponent(query)}&count=1&language=en&format=json`);
    
    if (!response.ok) {
      throw new Error(`Geocoding API error: ${response.statusText}`);
    }

    const data = await response.json();
    
    if (!data.results || data.results.length === 0) {
      logger.warn('No results found for location', { query });
      return null;
    }

    const result: OpenMeteoGeocodingResult = data.results[0];
    
    const location: Location = {
      city: result.name,
      state: result.country_code === 'US' ? result.admin1 : undefined,
      country: result.country,
      lat: result.latitude,
      lon: result.longitude,
    };

    logger.info('Location geocoded successfully', location);
    return location;
  } catch (error) {
    logger.error('Error geocoding location', error);
    throw error;
  }
};

export const getCurrentLocation = async (): Promise<{ lat: number; lon: number }> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser'));
      return;
    }

    logger.info('Getting current location from browser');
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        };
        logger.info('Current location obtained', coords);
        resolve(coords);
      },
      (error) => {
        logger.error('Error getting current location', error);
        reject(error);
      }
    );
  });
};

export const reverseGeocode = async (lat: number, lon: number): Promise<Location | null> => {
  try {
    logger.info('Reverse geocoding coordinates', { lat, lon });
    
    // Use BigDataCloud's free reverse geocoding API (no API key required)
    const response = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
    );
    
    if (!response.ok) {
      throw new Error(`Reverse geocoding API error: ${response.statusText}`);
    }

    const data = await response.json();
    
    if (!data.city && !data.locality) {
      logger.warn('No results found for coordinates', { lat, lon });
      // Fallback: use a default location based on coordinates
      return {
        city: 'Your Location',
        country: data.countryName || 'Unknown',
        lat,
        lon,
      };
    }

    const location: Location = {
      city: data.city || data.locality || data.principalSubdivision || 'Unknown City',
      state: data.countryCode === 'US' ? data.principalSubdivision : undefined,
      country: data.countryName || 'Unknown',
      lat,
      lon,
    };

    logger.info('Coordinates reverse geocoded successfully', location);
    return location;
  } catch (error) {
    logger.error('Error reverse geocoding', error);
    // Return a fallback location with the coordinates
    return {
      city: 'Your Location',
      country: 'Unknown',
      lat,
      lon,
    };
  }
};

export const getWeatherData = async (location: Location): Promise<WeatherData> => {
  try {
    logger.info('Fetching weather data', { location });
    
    const isUSA = location.country === 'United States' || location.country === 'USA';
    const units = isUSA ? 'imperial' : 'metric';
    const tempUnit = isUSA ? 'fahrenheit' : 'celsius';
    const windSpeedUnit = isUSA ? 'mph' : 'kmh';

    const params = new URLSearchParams({
      latitude: location.lat.toString(),
      longitude: location.lon.toString(),
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
      daily: 'temperature_2m_max,temperature_2m_min,weather_code,sunrise,sunset',
      temperature_unit: tempUnit,
      wind_speed_unit: windSpeedUnit,
      timezone: 'auto',
      forecast_days: '4',
    });

    const response = await fetch(`${WEATHER_API}?${params.toString()}`);
    
    if (!response.ok) {
      throw new Error(`Weather API error: ${response.statusText}`);
    }

    const data: OpenMeteoWeatherResponse = await response.json();
    
    const currentCondition = weatherCodeToCondition(data.current.weather_code);
    
    const current: CurrentWeather = {
      temperature: Math.round(data.current.temperature_2m),
      feelsLike: Math.round(data.current.apparent_temperature),
      condition: currentCondition.condition,
      description: currentCondition.description,
      humidity: data.current.relative_humidity_2m,
      windSpeed: Math.round(data.current.wind_speed_10m),
      sunrise: new Date(data.daily.sunrise[0]).getTime(),
      sunset: new Date(data.daily.sunset[0]).getTime(),
      timestamp: new Date(data.current.time).getTime(),
    };

    // Get forecast for the next 3 days (skip today)
    const forecast: ForecastDay[] = [];
    for (let i = 1; i <= 3; i++) {
      if (i < data.daily.time.length) {
        const forecastCondition = weatherCodeToCondition(data.daily.weather_code[i]);
        forecast.push({
          date: data.daily.time[i],
          tempMin: Math.round(data.daily.temperature_2m_min[i]),
          tempMax: Math.round(data.daily.temperature_2m_max[i]),
          condition: forecastCondition.condition,
          description: forecastCondition.description,
          humidity: 0, // Not available in daily forecast
        });
      }
    }

    const weatherData: WeatherData = {
      location,
      current,
      forecast,
      units,
    };

    logger.info('Weather data fetched successfully', { city: location.city });
    return weatherData;
  } catch (error) {
    logger.error('Error fetching weather data', error);
    throw error;
  }
};
