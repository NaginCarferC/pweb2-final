import React from 'react';
import { Container } from './ui/Container';
import { categories } from '../data/categories';

export const CategoryNav: React.FC = () => {
  return (
    <nav className="bg-white border-b">
      <Container>
        <ul className="flex items-center space-x-8 h-12 overflow-x-auto">
          {categories.map((category) => (
            <li
              key={category}
              className="text-sm text-gray-600 whitespace-nowrap hover:text-purple-600 cursor-pointer"
            >
              {category}
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
};
