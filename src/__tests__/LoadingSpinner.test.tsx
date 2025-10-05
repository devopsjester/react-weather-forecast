import { render, screen } from '@testing-library/react';
import { LoadingSpinner } from '../components/LoadingSpinner';

describe('LoadingSpinner Component', () => {
  it('should render loading spinner', () => {
    const { container } = render(<LoadingSpinner />);
    
    const spinner = container.querySelector('.spinner');
    expect(spinner).toBeInTheDocument();
  });

  it('should render loading text', () => {
    render(<LoadingSpinner />);
    
    expect(screen.getByText(/Loading weather data.../i)).toBeInTheDocument();
  });
});
