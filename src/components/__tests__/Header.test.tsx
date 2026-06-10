import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Header } from '../Header';

describe('Header', () => {
  it('renders the brand name "Learnia"', () => {
    render(<Header />);
    expect(screen.getByText('Learnia')).toBeInTheDocument();
  });

  it('renders the search input', () => {
    render(<Header />);
    expect(screen.getByPlaceholderText('Search for courses...')).toBeInTheDocument();
  });

  it('renders a "Teach on Learnia" button', () => {
    render(<Header />);
    expect(screen.getByRole('button', { name: 'Teach on Learnia' })).toBeInTheDocument();
  });

  it('renders inside a banner/header landmark', () => {
    render(<Header />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });
});
