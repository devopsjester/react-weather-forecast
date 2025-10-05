import { WeatherCondition, TimeOfDay } from '../types/weather.types';

interface BackgroundStyle {
  background: string;
}

export const getBackgroundForWeather = (
  condition: string,
  timeOfDay: TimeOfDay
): BackgroundStyle => {
  const weatherCondition = condition as WeatherCondition;
  
  // Define color schemes for different weather conditions and times
  const backgrounds: Record<WeatherCondition, { day: string; night: string }> = {
    Clear: {
      day: 'linear-gradient(to bottom, #87CEEB 0%, #98D8E8 50%, #F0E68C 100%)',
      night: 'linear-gradient(to bottom, #0B1026 0%, #1a2a4e 50%, #2C3E50 100%)',
    },
    Clouds: {
      day: 'linear-gradient(to bottom, #B0C4DE 0%, #D3D3D3 50%, #A9A9A9 100%)',
      night: 'linear-gradient(to bottom, #1a1a2e 0%, #2c3e50 50%, #34495e 100%)',
    },
    Rain: {
      day: 'linear-gradient(to bottom, #4A5F7F 0%, #6B8CAE 50%, #8DA9C4 100%)',
      night: 'linear-gradient(to bottom, #1C2833 0%, #2C3E50 50%, #34495E 100%)',
    },
    Drizzle: {
      day: 'linear-gradient(to bottom, #7B8D8E 0%, #95A5A6 50%, #B0BEC5 100%)',
      night: 'linear-gradient(to bottom, #1C2833 0%, #2C3E50 50%, #34495E 100%)',
    },
    Thunderstorm: {
      day: 'linear-gradient(to bottom, #2C3E50 0%, #34495E 50%, #4A5F7F 100%)',
      night: 'linear-gradient(to bottom, #0A0A0A 0%, #1C1C1C 50%, #2C2C2C 100%)',
    },
    Snow: {
      day: 'linear-gradient(to bottom, #E8EAF6 0%, #FFFFFF 50%, #F5F5F5 100%)',
      night: 'linear-gradient(to bottom, #263238 0%, #37474F 50%, #455A64 100%)',
    },
    Mist: {
      day: 'linear-gradient(to bottom, #ECEFF1 0%, #CFD8DC 50%, #B0BEC5 100%)',
      night: 'linear-gradient(to bottom, #263238 0%, #37474F 50%, #455A64 100%)',
    },
    Smoke: {
      day: 'linear-gradient(to bottom, #78909C 0%, #90A4AE 50%, #B0BEC5 100%)',
      night: 'linear-gradient(to bottom, #212121 0%, #424242 50%, #616161 100%)',
    },
    Haze: {
      day: 'linear-gradient(to bottom, #B0BEC5 0%, #CFD8DC 50%, #ECEFF1 100%)',
      night: 'linear-gradient(to bottom, #263238 0%, #37474F 50%, #455A64 100%)',
    },
    Dust: {
      day: 'linear-gradient(to bottom, #D7CCC8 0%, #BCAAA4 50%, #A1887F 100%)',
      night: 'linear-gradient(to bottom, #3E2723 0%, #4E342E 50%, #5D4037 100%)',
    },
    Fog: {
      day: 'linear-gradient(to bottom, #ECEFF1 0%, #CFD8DC 50%, #B0BEC5 100%)',
      night: 'linear-gradient(to bottom, #263238 0%, #37474F 50%, #455A64 100%)',
    },
    Sand: {
      day: 'linear-gradient(to bottom, #EFEBE9 0%, #D7CCC8 50%, #BCAAA4 100%)',
      night: 'linear-gradient(to bottom, #3E2723 0%, #4E342E 50%, #5D4037 100%)',
    },
    Ash: {
      day: 'linear-gradient(to bottom, #9E9E9E 0%, #757575 50%, #616161 100%)',
      night: 'linear-gradient(to bottom, #212121 0%, #424242 50%, #616161 100%)',
    },
    Squall: {
      day: 'linear-gradient(to bottom, #546E7A 0%, #607D8B 50%, #78909C 100%)',
      night: 'linear-gradient(to bottom, #1C2833 0%, #2C3E50 50%, #34495E 100%)',
    },
    Tornado: {
      day: 'linear-gradient(to bottom, #455A64 0%, #546E7A 50%, #607D8B 100%)',
      night: 'linear-gradient(to bottom, #0A0A0A 0%, #1C1C1C 50%, #2C2C2C 100%)',
    },
  };

  const defaultBackground = {
    day: 'linear-gradient(to bottom, #87CEEB 0%, #98D8E8 50%, #F0E68C 100%)',
    night: 'linear-gradient(to bottom, #0B1026 0%, #1a2a4e 50%, #2C3E50 100%)',
  };

  const background = backgrounds[weatherCondition] || defaultBackground;

  return {
    background: background[timeOfDay],
  };
};

export const getTimeOfDay = (currentTime: number, sunrise: number, sunset: number): TimeOfDay => {
  return currentTime >= sunrise && currentTime < sunset ? 'day' : 'night';
};

export const formatTemperature = (temp: number, units: 'imperial' | 'metric'): string => {
  return `${temp}°${units === 'imperial' ? 'F' : 'C'}`;
};

export const formatWindSpeed = (speed: number, units: 'imperial' | 'metric'): string => {
  return `${speed} ${units === 'imperial' ? 'mph' : 'km/h'}`;
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
};
