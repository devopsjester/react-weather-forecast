import { render, screen, fireEvent } from '@testing-library/react';
import { ErrorMessage } from '../components/ErrorMessage';

describe('ErrorMessage Component', () => {
  const mockOnRetry = jest.fn();

  beforeEach(() => {
    mockOnRetry.mockClear();
  });

  it('should render error message', () => {
    render(<ErrorMessage message="Test error message" />);
    
    expect(screen.getByText(/Test error message/i)).toBeInTheDocument();
  });

  it('should render error title', () => {
    render(<ErrorMessage message="Test error" />);
    
    expect(screen.getByText(/Oops! Something went wrong/i)).toBeInTheDocument();
  });

  it('should render retry button when onRetry is provided', () => {
    render(<ErrorMessage message="Test error" onRetry={mockOnRetry} />);
    
    expect(screen.getByRole('button', { name: /Try Again/i })).toBeInTheDocument();
  });

  it('should not render retry button when onRetry is not provided', () => {
    render(<ErrorMessage message="Test error" />);
    
    expect(screen.queryByRole('button', { name: /Try Again/i })).not.toBeInTheDocument();
  });

  it('should call onRetry when retry button is clicked', () => {
    render(<ErrorMessage message="Test error" onRetry={mockOnRetry} />);
    
    const retryButton = screen.getByRole('button', { name: /Try Again/i });
    fireEvent.click(retryButton);
    
    expect(mockOnRetry).toHaveBeenCalledTimes(1);
  });
});
