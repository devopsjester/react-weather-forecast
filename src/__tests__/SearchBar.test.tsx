import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { SearchBar } from '../components/SearchBar';

describe('SearchBar Component', () => {
  const mockOnSearch = jest.fn();

  beforeEach(() => {
    mockOnSearch.mockClear();
  });

  it('should render search input and button', () => {
    render(<SearchBar onSearch={mockOnSearch} loading={false} />);
    
    expect(screen.getByPlaceholderText(/enter city/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument();
  });

  it('should update input value when typing', () => {
    render(<SearchBar onSearch={mockOnSearch} loading={false} />);
    
    const input = screen.getByPlaceholderText(/enter city/i) as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'New York' } });
    
    expect(input.value).toBe('New York');
  });

  it('should call onSearch when form is submitted', () => {
    render(<SearchBar onSearch={mockOnSearch} loading={false} />);
    
    const input = screen.getByPlaceholderText(/enter city/i);
    const button = screen.getByRole('button', { name: /search/i });
    
    fireEvent.change(input, { target: { value: 'London' } });
    fireEvent.click(button);
    
    expect(mockOnSearch).toHaveBeenCalledWith('London');
  });

  it('should not call onSearch with empty query', () => {
    render(<SearchBar onSearch={mockOnSearch} loading={false} />);
    
    const button = screen.getByRole('button', { name: /search/i });
    fireEvent.click(button);
    
    expect(mockOnSearch).not.toHaveBeenCalled();
  });

  it('should trim whitespace from query', () => {
    render(<SearchBar onSearch={mockOnSearch} loading={false} />);
    
    const input = screen.getByPlaceholderText(/enter city/i);
    const button = screen.getByRole('button', { name: /search/i });
    
    fireEvent.change(input, { target: { value: '  Paris  ' } });
    fireEvent.click(button);
    
    expect(mockOnSearch).toHaveBeenCalledWith('Paris');
  });

  it('should disable input and button when loading', () => {
    render(<SearchBar onSearch={mockOnSearch} loading={true} />);
    
    const input = screen.getByPlaceholderText(/enter city/i);
    const button = screen.getByRole('button', { name: /search/i });
    
    expect(input).toBeDisabled();
    expect(button).toBeDisabled();
  });

  it('should disable button when query is empty', () => {
    render(<SearchBar onSearch={mockOnSearch} loading={false} />);
    
    const button = screen.getByRole('button', { name: /search/i });
    
    expect(button).toBeDisabled();
  });
});
