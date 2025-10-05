import { render, screen } from '@testing-library/react';
import App from './App';

// Mock the useWeather hook
jest.mock('./hooks/useWeather', () => ({
  useWeather: () => ({
    weatherData: null,
    loading: true,
    error: null,
    searchLocation: jest.fn(),
    loadCurrentLocation: jest.fn(),
  }),
}));

describe('App Component', () => {
  it('should render app title', () => {
    render(<App />);
    expect(screen.getByText(/Weather App/i)).toBeInTheDocument();
  });

  it('should render search bar', () => {
    render(<App />);
    expect(screen.getByPlaceholderText(/enter city/i)).toBeInTheDocument();
  });

  it('should render loading spinner when loading', () => {
    render(<App />);
    expect(screen.getByText(/Loading weather data.../i)).toBeInTheDocument();
  });
});
