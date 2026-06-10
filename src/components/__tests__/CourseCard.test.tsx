import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CourseCard } from '../CourseCard';
import { Course } from '../../types/course';

const mockCourse: Course = {
  id: '42',
  title: 'React Testing Fundamentals',
  instructor: 'Jane Doe',
  description: 'Learn how to test React components.',
  price: 49.99,
  rating: 4.8,
  imageUrl: 'https://example.com/image.jpg',
  category: 'Development',
  level: 'Intermediate',
  duration: '12 hours',
};

describe('CourseCard', () => {
  it('renders the course title', () => {
    render(<CourseCard course={mockCourse} />);
    expect(screen.getByText('React Testing Fundamentals')).toBeInTheDocument();
  });

  it('renders the instructor name with "by" prefix', () => {
    render(<CourseCard course={mockCourse} />);
    expect(screen.getByText('by Jane Doe')).toBeInTheDocument();
  });

  it('displays the rating formatted to one decimal', () => {
    render(<CourseCard course={mockCourse} />);
    expect(screen.getByText('4.8')).toBeInTheDocument();
  });

  it('displays the price with a dollar sign', () => {
    render(<CourseCard course={mockCourse} />);
    expect(screen.getByText('$49.99')).toBeInTheDocument();
  });

  it('renders an "Add to Cart" button', () => {
    render(<CourseCard course={mockCourse} />);
    expect(screen.getByRole('button', { name: 'Add to Cart' })).toBeInTheDocument();
  });

  it('renders the course image with correct alt text', () => {
    render(<CourseCard course={mockCourse} />);
    const img = screen.getByRole('img', { name: 'React Testing Fundamentals' });
    expect(img).toHaveAttribute('src', 'https://example.com/image.jpg');
  });

  it('displays the course level', () => {
    render(<CourseCard course={mockCourse} />);
    expect(screen.getByText('Intermediate')).toBeInTheDocument();
  });

  it('displays the course duration', () => {
    render(<CourseCard course={mockCourse} />);
    expect(screen.getByText('12 hours')).toBeInTheDocument();
  });
});
