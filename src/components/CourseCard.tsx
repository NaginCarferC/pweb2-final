import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { Course } from '../types/course';
import { Button } from './ui/Button';

interface CourseCardProps {
  course: Course;
}

const PLACEHOLDER_IMAGE =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect width=%22400%22 height=%22300%22 fill=%22%23e5e7eb%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 fill=%22%239ca3af%22 font-size=%2216%22%3EImage unavailable%3C/text%3E%3C/svg%3E';

function formatRating(rating: number | undefined | null): string {
  if (rating == null || isNaN(rating)) return 'N/A';
  return rating.toFixed(1);
}

function formatPrice(price: number | undefined | null): string {
  if (price == null || isNaN(price)) return 'Price unavailable';
  return `$${price.toFixed(2)}`;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const [imgError, setImgError] = useState(false);

  const imageSrc = imgError || !course.imageUrl ? PLACEHOLDER_IMAGE : course.imageUrl;
  const rating = formatRating(course.rating);
  const price = formatPrice(course.price);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img
        src={imageSrc}
        alt={course.title ?? 'Course image'}
        className="w-full h-48 object-cover"
        onError={() => setImgError(true)}
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{course.title ?? 'Untitled Course'}</h3>
        <p className="text-sm text-gray-600 mb-2">by {course.instructor ?? 'Unknown Instructor'}</p>
        <div className="flex items-center mb-2">
          <Star className="w-4 h-4 text-yellow-400 fill-current" />
          <span className="ml-1 text-sm font-medium">{rating}</span>
        </div>
        <div className="flex items-center justify-between mt-4">
          <span className="text-lg font-bold text-gray-900">{price}</span>
          <Button variant="primary" size="sm">
            Add to Cart
          </Button>
        </div>
        <div className="flex items-center gap-2 mt-3">
          {course.level && (
            <span className="text-xs px-2 py-1 bg-gray-100 rounded-full">{course.level}</span>
          )}
          {course.duration && (
            <span className="text-xs px-2 py-1 bg-gray-100 rounded-full">{course.duration}</span>
          )}
        </div>
      </div>
    </div>
  );
};