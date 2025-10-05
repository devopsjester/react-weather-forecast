import { weatherCodeToCondition } from '../services/weatherService';
import { 
  getBackgroundForWeather, 
  getTimeOfDay, 
  formatTemperature, 
  formatWindSpeed,
  formatDate 
} from '../utils/weatherUtils';

describe('Weather Utils', () => {
  describe('getTimeOfDay', () => {
    it('should return day when current time is between sunrise and sunset', () => {
      const sunrise = new Date('2024-01-01T07:00:00').getTime();
      const sunset = new Date('2024-01-01T19:00:00').getTime();
      const currentTime = new Date('2024-01-01T12:00:00').getTime();
      
      expect(getTimeOfDay(currentTime, sunrise, sunset)).toBe('day');
    });

    it('should return night when current time is before sunrise', () => {
      const sunrise = new Date('2024-01-01T07:00:00').getTime();
      const sunset = new Date('2024-01-01T19:00:00').getTime();
      const currentTime = new Date('2024-01-01T05:00:00').getTime();
      
      expect(getTimeOfDay(currentTime, sunrise, sunset)).toBe('night');
    });

    it('should return night when current time is after sunset', () => {
      const sunrise = new Date('2024-01-01T07:00:00').getTime();
      const sunset = new Date('2024-01-01T19:00:00').getTime();
      const currentTime = new Date('2024-01-01T21:00:00').getTime();
      
      expect(getTimeOfDay(currentTime, sunrise, sunset)).toBe('night');
    });
  });

  describe('getBackgroundForWeather', () => {
    it('should return day background for clear weather during day', () => {
      const result = getBackgroundForWeather('Clear', 'day');
      expect(result.background).toContain('linear-gradient');
      expect(result.background).toContain('#87CEEB');
    });

    it('should return night background for clear weather during night', () => {
      const result = getBackgroundForWeather('Clear', 'night');
      expect(result.background).toContain('linear-gradient');
      expect(result.background).toContain('#0B1026');
    });

    it('should return appropriate background for rainy weather', () => {
      const result = getBackgroundForWeather('Rain', 'day');
      expect(result.background).toContain('linear-gradient');
    });

    it('should return appropriate background for snowy weather', () => {
      const result = getBackgroundForWeather('Snow', 'night');
      expect(result.background).toContain('linear-gradient');
    });
  });

  describe('formatTemperature', () => {
    it('should format temperature with Fahrenheit for imperial units', () => {
      expect(formatTemperature(75, 'imperial')).toBe('75°F');
    });

    it('should format temperature with Celsius for metric units', () => {
      expect(formatTemperature(24, 'metric')).toBe('24°C');
    });
  });

  describe('formatWindSpeed', () => {
    it('should format wind speed with mph for imperial units', () => {
      expect(formatWindSpeed(15, 'imperial')).toBe('15 mph');
    });

    it('should format wind speed with km/h for metric units', () => {
      expect(formatWindSpeed(24, 'metric')).toBe('24 km/h');
    });
  });

  describe('formatDate', () => {
    it('should format date string correctly', () => {
      const result = formatDate('2024-01-15');
      expect(result).toMatch(/Mon|Tue|Wed|Thu|Fri|Sat|Sun/);
      expect(result).toContain('Jan');
      // The date depends on the timezone, so just check it contains a number
      expect(result).toMatch(/\d+/);
    });
  });
});
