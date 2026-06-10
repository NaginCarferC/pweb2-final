import React from 'react';
import { CourseCard } from '../components/CourseCard';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { featuredCourses } from '../data/courses';

export const HomePage: React.FC = () => {
  return (
    <Container className="py-8">
      <section className="mb-12">
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 text-white">
          <h1 className="text-4xl font-bold mb-4">Learn without limits</h1>
          <p className="text-lg mb-6">Start, switch, or advance your career with thousands of courses from expert instructors.</p>
          <Button variant="primary" size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
            Explore Courses
          </Button>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Featured Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </Container>
  );
};
