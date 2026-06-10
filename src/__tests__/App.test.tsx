import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App';

describe('App', () => {
  it('renders the Header (brand name visible)', () => {
    render(<App />);
    expect(screen.getByText('Learnia')).toBeInTheDocument();
  });

  it('renders the CategoryNav', () => {
    render(<App />);
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });

  it('renders the HomePage hero section', () => {
    render(<App />);
    expect(screen.getByText('Learn without limits')).toBeInTheDocument();
  });

  it('renders the full page with featured courses', () => {
    render(<App />);
    expect(screen.getByText('Featured Courses')).toBeInTheDocument();
  });
});
