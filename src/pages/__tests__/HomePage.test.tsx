import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { HomePage } from '../HomePage';

describe('HomePage', () => {
  it('renders the hero heading', () => {
    render(<HomePage />);
    expect(screen.getByText('Learn without limits')).toBeInTheDocument();
  });

  it('renders the hero subtitle', () => {
    render(<HomePage />);
    expect(
      screen.getByText(/Start, switch, or advance your career/)
    ).toBeInTheDocument();
  });

  it('renders the "Explore Courses" button', () => {
    render(<HomePage />);
    expect(screen.getByRole('button', { name: 'Explore Courses' })).toBeInTheDocument();
  });

  it('renders the "Featured Courses" section heading', () => {
    render(<HomePage />);
    expect(screen.getByText('Featured Courses')).toBeInTheDocument();
  });

  it('renders all three featured course cards', () => {
    render(<HomePage />);
    expect(screen.getByText('Complete Web Development Bootcamp')).toBeInTheDocument();
    expect(screen.getByText('Machine Learning A-Z™')).toBeInTheDocument();
    expect(screen.getByText('Digital Marketing Masterclass')).toBeInTheDocument();
  });

  it('renders the correct number of "Add to Cart" buttons (one per course)', () => {
    render(<HomePage />);
    const buttons = screen.getAllByRole('button', { name: 'Add to Cart' });
    expect(buttons).toHaveLength(3);
  });
});
