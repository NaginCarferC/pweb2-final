import { Course } from '../types/course';

export const featuredCourses: Course[] = [
  {
    id: '1',
    title: 'Complete Web Development Bootcamp',
    instructor: 'Dr. Angela Yu',
    description: 'Become a full-stack web developer with just one course.',
    price: 89.99,
    rating: 4.7,
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
    category: 'Development',
    level: 'Beginner',
    duration: '52.5 hours'
  },
  {
    id: '2',
    title: 'Machine Learning A-Z™',
    instructor: 'Kirill Eremenko',
    description: 'Learn to create Machine Learning Algorithms in Python and R',
    price: 94.99,
    rating: 4.6,
    imageUrl: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb',
    category: 'IT & Software',
    level: 'Intermediate',
    duration: '44 hours'
  },
  {
    id: '3',
    title: 'Digital Marketing Masterclass',
    instructor: 'Phil Ebiner',
    description: 'Learn Digital Marketing Strategy, Social Media Marketing, SEO, YouTube, Email, Facebook Marketing, Analytics & More!',
    price: 84.99,
    rating: 4.5,
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
    category: 'Marketing',
    level: 'Beginner',
    duration: '38 hours'
  }
];
