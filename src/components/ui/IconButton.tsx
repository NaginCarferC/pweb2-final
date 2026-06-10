import React from 'react';
import { LucideIcon } from 'lucide-react';

interface IconButtonProps {
  icon: LucideIcon;
  className?: string;
  onClick?: () => void;
  'aria-label'?: string;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon: Icon,
  className = '',
  onClick,
  ...props
}) => {
  return (
    <Icon
      className={`h-6 w-6 text-gray-600 cursor-pointer ${className}`}
      onClick={onClick}
      {...props}
    />
  );
};
