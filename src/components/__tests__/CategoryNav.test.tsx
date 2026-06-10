import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CategoryNav } from '../CategoryNav';

const expectedCategories = [
  'Development',
  'Business',
  'Design',
  'Marketing',
  'IT & Software',
  'Personal Development',
  'Photography',
  'Music',
];

describe('CategoryNav', () => {
  it('renders a nav element', () => {
    render(<CategoryNav />);
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });

  it('renders all category names', () => {
    render(<CategoryNav />);
    for (const category of expectedCategories) {
      expect(screen.getByText(category)).toBeInTheDocument();
    }
  });

  it('renders the correct number of category items', () => {
    render(<CategoryNav />);
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(expectedCategories.length);
  });

  it('renders categories inside a list', () => {
    render(<CategoryNav />);
    expect(screen.getByRole('list')).toBeInTheDocument();
  });
});
