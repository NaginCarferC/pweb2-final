import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, className = '' }) => {
  return (
    <span className={`text-xs px-2 py-1 bg-gray-100 rounded-full ${className}`}>
      {children}
    </span>
  );
};
