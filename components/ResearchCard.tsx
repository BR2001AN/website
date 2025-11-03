'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Calendar, User, FileText } from 'lucide-react';

interface ResearchCardProps {
  research: {
    id: number;
    title: string;
    abstract: string;
    author: string;
    date: string;
    category: string;
  };
  onOpen: () => void;
}

export const ResearchCard = ({ 
  research,
  onOpen 
}: ResearchCardProps) => {
  const { title, abstract, author, date, category } = research;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="h-full"
    >
      <Card 
        className="bg-white border border-[#E8E8E8] rounded-lg cursor-pointer group hover:border-[#8B4513]/30 hover:shadow-sm transition-all duration-200 h-full flex flex-col"
        onClick={onOpen}
      >
        <div className="p-4 flex flex-col flex-1">
          {/* Header with icon and category */}
          <div className="flex items-start justify-between mb-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-1.5 bg-[#8B4513] rounded-lg"
            >
              <FileText className="h-3.5 w-3.5 text-white" />
            </motion.div>
            
            <span className="font-sans text-xs text-[#8B4513] font-medium bg-[#8B4513]/10 px-2 py-1 rounded-full">
              {category}
            </span>
          </div>
          
          {/* Title */}
          <h3 className="font-serif text-base text-[#2F4F4F] mb-2 line-clamp-2 group-hover:text-[#8B4513] transition-colors leading-tight">
            {title}
          </h3>
          
          {/* Abstract */}
          <p className="font-sans text-xs text-[#696969] line-clamp-3 mb-3 leading-relaxed flex-1">
            {abstract}
          </p>

          {/* Author and Date */}
          <div className="flex items-center gap-3 text-xs text-[#696969] mt-auto">
            <div className="flex items-center gap-1">
              <User className="h-3 w-3" />
              <span className="truncate">{author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{new Date(date).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric',
                year: 'numeric'
              })}</span>
            </div>
          </div>

          {/* Read more indicator */}
          <div className="flex justify-end items-center pt-3 mt-2 border-t border-[#E8E8E8]">
            <motion.span
              className="text-[#696969] text-xs group-hover:text-[#8B4513] transition-colors"
              whileHover={{ x: 2 }}
            >
              Read more →
            </motion.span>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};