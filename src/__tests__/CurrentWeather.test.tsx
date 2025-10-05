import { render, screen } from '@testing-library/react';
import { CurrentWeather } from '../components/CurrentWeather';
import { CurrentWeather as CurrentWeatherType } from '../types/weather.types';

describe('CurrentWeather Component', () => {
  const mockWeather: CurrentWeatherType = {
    temperature: 75,
    feelsLike: 78,
    condition: 'Clear',
    description: 'Clear sky',
    humidity: 60,
    windSpeed: 10,
    sunrise: Date.now(),
    sunset: Date.now() + 12 * 60 * 60 * 1000,
    timestamp: Date.now(),
  };

  const mockLocation = {
    city: 'New York',
    state: 'New York',
    country: 'United States',
  };

  it('should render location with state for US cities', () => {
    render(
      <CurrentWeather
        weather={mockWeather}
        location={mockLocation}
        units="imperial"
      />
    );
    
    expect(screen.getByText(/New York, New York, United States/i)).toBeInTheDocument();
  });

  it('should render location without state for non-US cities', () => {
    const nonUSLocation = {
      city: 'London',
      country: 'United Kingdom',
    };
    
    render(
      <CurrentWeather
        weather={mockWeather}
        location={nonUSLocation}
        units="metric"
      />
    );
    
    expect(screen.getByText(/London, United Kingdom/i)).toBeInTheDocument();
  });

  it('should display temperature in Fahrenheit for imperial units', () => {
    render(
      <CurrentWeather
        weather={mockWeather}
        location={mockLocation}
        units="imperial"
      />
    );
    
    expect(screen.getByText(/75°F/)).toBeInTheDocument();
  });

  it('should display temperature in Celsius for metric units', () => {
    const metricWeather = { ...mockWeather, temperature: 24 };
    
    render(
      <CurrentWeather
        weather={metricWeather}
        location={mockLocation}
        units="metric"
      />
    );
    
    expect(screen.getByText(/24°C/)).toBeInTheDocument();
  });

  it('should display weather description', () => {
    render(
      <CurrentWeather
        weather={mockWeather}
        location={mockLocation}
        units="imperial"
      />
    );
    
    expect(screen.getByText(/Clear sky/i)).toBeInTheDocument();
  });

  it('should display feels like temperature', () => {
    render(
      <CurrentWeather
        weather={mockWeather}
        location={mockLocation}
        units="imperial"
      />
    );
    
    expect(screen.getByText(/Feels like 78°F/i)).toBeInTheDocument();
  });

  it('should display humidity', () => {
    render(
      <CurrentWeather
        weather={mockWeather}
        location={mockLocation}
        units="imperial"
      />
    );
    
    expect(screen.getByText('60%')).toBeInTheDocument();
  });

  it('should display wind speed', () => {
    render(
      <CurrentWeather
        weather={mockWeather}
        location={mockLocation}
        units="imperial"
      />
    );
    
    expect(screen.getByText('10 mph')).toBeInTheDocument();
  });
});
