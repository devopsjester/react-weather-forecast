import { render, screen } from '@testing-library/react';
import { Forecast } from '../components/Forecast';
import { ForecastDay } from '../types/weather.types';

describe('Forecast Component', () => {
  const mockForecast: ForecastDay[] = [
    {
      date: '2024-01-15',
      tempMin: 60,
      tempMax: 75,
      condition: 'Clear',
      description: 'Clear sky',
      humidity: 50,
    },
    {
      date: '2024-01-16',
      tempMin: 58,
      tempMax: 72,
      condition: 'Clouds',
      description: 'Partly cloudy',
      humidity: 55,
    },
    {
      date: '2024-01-17',
      tempMin: 55,
      tempMax: 68,
      condition: 'Rain',
      description: 'Light rain',
      humidity: 70,
    },
  ];

  it('should render forecast title', () => {
    render(<Forecast forecast={mockForecast} units="imperial" />);
    
    expect(screen.getByText(/3-Day Forecast/i)).toBeInTheDocument();
  });

  it('should render all forecast days', () => {
    render(<Forecast forecast={mockForecast} units="imperial" />);
    
    expect(screen.getByText(/Clear sky/i)).toBeInTheDocument();
    expect(screen.getByText(/Partly cloudy/i)).toBeInTheDocument();
    expect(screen.getByText(/Light rain/i)).toBeInTheDocument();
  });

  it('should display temperatures in Fahrenheit for imperial units', () => {
    render(<Forecast forecast={mockForecast} units="imperial" />);
    
    expect(screen.getByText(/75°F/)).toBeInTheDocument();
    expect(screen.getByText(/60°F/)).toBeInTheDocument();
  });

  it('should display temperatures in Celsius for metric units', () => {
    const metricForecast: ForecastDay[] = [
      {
        date: '2024-01-15',
        tempMin: 15,
        tempMax: 24,
        condition: 'Clear',
        description: 'Clear sky',
        humidity: 50,
      },
    ];
    
    render(<Forecast forecast={metricForecast} units="metric" />);
    
    expect(screen.getByText(/24°C/)).toBeInTheDocument();
    expect(screen.getByText(/15°C/)).toBeInTheDocument();
  });

  it('should render correct number of forecast cards', () => {
    const { container } = render(<Forecast forecast={mockForecast} units="imperial" />);
    
    const forecastCards = container.querySelectorAll('.forecast-card');
    expect(forecastCards.length).toBe(3);
  });

  it('should handle empty forecast array', () => {
    render(<Forecast forecast={[]} units="imperial" />);
    
    expect(screen.getByText(/3-Day Forecast/i)).toBeInTheDocument();
  });
});
