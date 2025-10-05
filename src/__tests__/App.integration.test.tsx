import { render, screen, waitFor } from '@testing-library/react';
import App from '../App';
import * as weatherService from '../services/weatherService';

// Mock geolocation
const mockGeolocation = {
  getCurrentPosition: jest.fn(),
};

(global.navigator as any).geolocation = mockGeolocation;

// Mock fetch
global.fetch = jest.fn();

describe('App Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (global.fetch as jest.Mock).mockClear();
  });

  it('should load weather data for current location on mount', async () => {
    // Mock geolocation success
    mockGeolocation.getCurrentPosition.mockImplementation((success) =>
      success({
        coords: {
          latitude: 40.7128,
          longitude: -74.006,
        },
      })
    );

    // Mock API responses
    (global.fetch as jest.Mock)
      .mockImplementationOnce(() =>
        Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve({
              results: [
                {
                  name: 'New York',
                  latitude: 40.7128,
                  longitude: -74.006,
                  country: 'United States',
                  country_code: 'US',
                  admin1: 'New York',
                },
              ],
            }),
        })
      )
      .mockImplementationOnce(() =>
        Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve({
              current: {
                time: '2024-01-15T12:00:00',
                temperature_2m: 75,
                relative_humidity_2m: 60,
                apparent_temperature: 78,
                weather_code: 0,
                wind_speed_10m: 10,
              },
              daily: {
                time: ['2024-01-15', '2024-01-16', '2024-01-17', '2024-01-18'],
                temperature_2m_max: [75, 72, 68, 70],
                temperature_2m_min: [60, 58, 55, 57],
                weather_code: [0, 2, 61, 1],
                sunrise: [
                  '2024-01-15T07:00:00',
                  '2024-01-16T07:00:00',
                  '2024-01-17T07:00:00',
                  '2024-01-18T07:00:00',
                ],
                sunset: [
                  '2024-01-15T19:00:00',
                  '2024-01-16T19:00:00',
                  '2024-01-17T19:00:00',
                  '2024-01-18T19:00:00',
                ],
              },
              timezone: 'America/New_York',
            }),
        })
      );

    render(<App />);

    // Should show loading initially
    expect(screen.getByText(/Loading weather data.../i)).toBeInTheDocument();

    // Wait for weather data to load
    await waitFor(
      () => {
        expect(screen.getByText(/New York/i)).toBeInTheDocument();
      },
      { timeout: 3000 }
    );

    // Check if temperature is displayed
    await waitFor(() => {
      expect(screen.getByText(/75°F/)).toBeInTheDocument();
    });

    // Check if forecast is displayed
    expect(screen.getByText(/3-Day Forecast/i)).toBeInTheDocument();
  });

  it('should display error message when geolocation fails', async () => {
    // Mock geolocation failure
    mockGeolocation.getCurrentPosition.mockImplementation((success, error) =>
      error({
        code: 1,
        message: 'User denied geolocation',
      })
    );

    render(<App />);

    // Wait for error message
    await waitFor(
      () => {
        expect(screen.getByText(/Something went wrong/i)).toBeInTheDocument();
      },
      { timeout: 3000 }
    );
  });

  it('should display error when API fails', async () => {
    // Mock geolocation success
    mockGeolocation.getCurrentPosition.mockImplementation((success) =>
      success({
        coords: {
          latitude: 40.7128,
          longitude: -74.006,
        },
      })
    );

    // Mock API failure
    (global.fetch as jest.Mock).mockImplementation(() =>
      Promise.resolve({
        ok: false,
        statusText: 'Internal Server Error',
      })
    );

    render(<App />);

    // Wait for error message
    await waitFor(
      () => {
        expect(screen.getByText(/Something went wrong/i)).toBeInTheDocument();
      },
      { timeout: 3000 }
    );
  });
});
