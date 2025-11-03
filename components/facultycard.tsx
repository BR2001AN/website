// components/facultycard.tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';

export interface FacultyCardProps {
  faculty: {
    id: number;
    name: string;
    englishName: string;
    role: string;
    englishRole: string;
    bio: string;
    englishBio: string;
    image: string;
    quote: string;
    englishQuote: string;
    philosophy: string;
    englishPhilosophy: string;
    specialties: string[];
    englishSpecialties: string[];
    fullBio: string;
  };
  showEnglish: boolean;
  onOpen: () => void;
}

export function FacultyCard({ faculty, showEnglish, onOpen }: FacultyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl shadow-sm border border-[#E8E8E8] overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer group"
      onClick={onOpen}
    >
      {/* Image Container */}
      <div className="relative h-48 bg-gradient-to-br from-[#8B4513]/10 to-[#2F4F4F]/10 overflow-hidden">
        <Image
          src={faculty.image}
          alt={showEnglish ? faculty.englishName : faculty.name}
          width={300}
          height={400}
          className="object-cover group-hover:scale-105 transition-transform duration-500 w-full h-full"
          onError={(e) => {
            // Fallback to a colored background if image fails to load
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Name and Role */}
        <div className="mb-3">
          <h3 className="font-serif text-xl text-[#2F4F4F] font-light mb-1 group-hover:text-[#8B4513] transition-colors">
            {showEnglish ? faculty.englishName : faculty.name}
          </h3>
          <p className="font-sans text-sm text-[#8B4513] font-medium">
            {showEnglish ? faculty.englishRole : faculty.role}
          </p>
        </div>

        {/* Quote */}
        <div className="mb-4">
          <p className="font-serif text-sm text-[#696969] italic leading-relaxed line-clamp-2">
            &quot;{showEnglish ? faculty.englishQuote : faculty.quote}&quot;
          </p>
          {showEnglish && (
            <p className="font-sans text-xs text-[#696969]/70 mt-1">
              {faculty.quote}
            </p>
          )}
        </div>

        {/* Bio */}
        <p className="font-sans text-sm text-[#696969] leading-relaxed mb-4 line-clamp-3">
          {showEnglish ? faculty.englishBio : faculty.bio}
        </p>

        {/* Specialties */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {(showEnglish ? faculty.englishSpecialties : faculty.specialties)
            .slice(0, 3)
            .map((specialty, index) => (
            <span
              key={index}
              className="font-sans text-xs text-[#8B4513] bg-[#8B4513]/10 px-2 py-1 rounded-full"
            >
              {specialty}
            </span>
          ))}
          {(showEnglish ? faculty.englishSpecialties : faculty.specialties).length > 3 && (
            <span className="font-sans text-xs text-[#696969] bg-[#E8E8E8] px-2 py-1 rounded-full">
              +{(showEnglish ? faculty.englishSpecialties : faculty.specialties).length - 3}
            </span>
          )}
        </div>

        {/* CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-[#E8E8E8]">
          <span className="font-sans text-xs text-[#8B4513] font-medium group-hover:text-[#6B3410] transition-colors">
            {showEnglish ? 'Learn from sensei' : '師匠に学ぶ'}
          </span>
          <ExternalLink className="h-3.5 w-3.5 text-[#8B4513] group-hover:text-[#6B3410] transition-colors" />
        </div>
      </div>
    </motion.div>
  );
}