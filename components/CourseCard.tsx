// components/CourseCard.tsx
'use client';

import { motion } from 'framer-motion';
import { Clock, Users, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface CourseCardProps {
  course: {
    id: number;
    title: string;
    description: string;
    duration: string;
    students: number;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    category: string;
    instructor: string;
    price: string;
    rating: number;
    reviews: number;
    featured: boolean;
  };
  onOpen: () => void;
}

export const CourseCard = ({ course, onOpen }: CourseCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-lg p-4 shadow-sm border border-[#E8E8E8] hover:shadow-md transition-all duration-200 cursor-pointer group"
      onClick={onOpen}
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <Badge 
          variant="secondary" 
          className="bg-[#F5F5F5] text-[#696969] hover:bg-[#F5F5F5]"
        >
          {course.category}
        </Badge>
        {course.featured && (
          <Badge className="bg-[#B22222] text-white hover:bg-[#B22222]">
            Featured
          </Badge>
        )}
      </div>

      {/* Title */}
      <h3 className="font-serif text-lg text-[#2F4F4F] mb-2 line-clamp-2 group-hover:text-[#8B4513] transition-colors">
        {course.title}
      </h3>

      {/* Description */}
      <p className="font-sans text-sm text-[#696969] mb-4 line-clamp-2 leading-relaxed">
        {course.description}
      </p>

      {/* Instructor */}
      <p className="font-sans text-xs text-[#696969] mb-4">
        Instructor: <span className="text-[#2F4F4F] font-medium">{course.instructor}</span>
      </p>

      {/* Stats */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4 text-xs text-[#696969]">
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            <span>{course.students.toLocaleString()}</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Star className="h-3.5 w-3.5 fill-[#8B4513] text-[#8B4513]" />
          <span className="font-sans text-sm font-medium text-[#2F4F4F]">
            {course.rating}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center pt-3 border-t border-[#E8E8E8]">
        <Badge 
          variant="outline"
          className={`text-xs ${
            course.level === 'Beginner' ? 'bg-green-50 text-green-700 border-green-200' :
            course.level === 'Intermediate' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
            'bg-red-50 text-red-700 border-red-200'
          }`}
        >
          {course.level}
        </Badge>
        <span className="font-serif text-lg text-[#8B4513] font-medium">
          {course.price}
        </span>
      </div>
    </motion.div>
  );
};