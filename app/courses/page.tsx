// app/courses/page.tsx
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { CourseCard } from '@/components/CourseCard';
import { Filter } from '@/components/Filter';
import { useState, useMemo, useEffect } from 'react';
import { Search, X, BookOpen, Users, Star, Clock } from 'lucide-react';

// Mock course data
const coursesData = [
  {
    id: 1,
    title: 'Introduction to Japanese Tea Ceremony',
    description: 'Learn the ancient art of Chanoyu, understanding its philosophy, rituals, and cultural significance in Japanese society.',
    duration: '8 weeks',
    students: 1247,
    level: 'Beginner' as const,
    category: 'Cultural Arts',
    instructor: 'Tea Master A. Yamada',
    price: '$89',
    rating: 4.8,
    reviews: 342,
    featured: true,
  },
  {
    id: 2,
    title: 'Advanced Ikebana: Beyond the Basics',
    description: 'Deepen your understanding of Japanese flower arrangement with advanced techniques and contemporary interpretations.',
    duration: '12 weeks',
    students: 892,
    level: 'Intermediate' as const,
    category: 'Cultural Arts',
    instructor: 'Prof. K. Ishikawa',
    price: '$129',
    rating: 4.9,
    reviews: 156,
    featured: false,
  },
  {
    id: 3,
    title: 'Japanese Business Culture and Etiquette',
    description: 'Master the nuances of Japanese business communication, negotiation, and relationship building.',
    duration: '6 weeks',
    students: 2156,
    level: 'Beginner' as const,
    category: 'Business',
    instructor: 'Dr. M. Tanaka',
    price: '$99',
    rating: 4.7,
    reviews: 489,
    featured: true,
  },
  {
    id: 4,
    title: 'Traditional Japanese Architecture',
    description: 'Explore the principles of Japanese architectural design from ancient temples to modern sustainable homes.',
    duration: '10 weeks',
    students: 734,
    level: 'Intermediate' as const,
    category: 'Architecture',
    instructor: 'Arch. H. Suzuki',
    price: '$149',
    rating: 4.6,
    reviews: 98,
    featured: false,
  },
  {
    id: 5,
    title: 'Zen Meditation and Mindfulness',
    description: 'Practice Zazen meditation and learn mindfulness techniques rooted in Zen Buddhist traditions.',
    duration: '8 weeks',
    students: 1890,
    level: 'Beginner' as const,
    category: 'Wellness',
    instructor: 'Zen Priest R. Kobayashi',
    price: '$79',
    rating: 4.9,
    reviews: 267,
    featured: true,
  },
  {
    id: 6,
    title: 'Advanced Sushi Mastery',
    description: 'From knife skills to flavor balancing, become proficient in the art of authentic sushi preparation.',
    duration: '14 weeks',
    students: 567,
    level: 'Advanced' as const,
    category: 'Culinary Arts',
    instructor: 'Chef T. Watanabe',
    price: '$199',
    rating: 4.8,
    reviews: 134,
    featured: false,
  },
];

const categories = ['All', 'Cultural Arts', 'Business', 'Architecture', 'Wellness', 'Culinary Arts', 'Language'];

export default function CoursesPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['All']);
  const [selectedCourse, setSelectedCourse] = useState<typeof coursesData[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'newest' | 'price'>('popular');
  const [isClient, setIsClient] = useState(false);

  // Set client-side flag to prevent hydration issues
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
  }, []);

  const filteredCourses = useMemo(() => {
    let filtered = coursesData.filter(course => 
      selectedCategories.includes('All') || selectedCategories.includes(course.category)
    );

    if (searchQuery) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    switch (sortBy) {
      case 'popular':
        filtered.sort((a, b) => b.students - a.students);
        break;
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      case 'price':
        filtered.sort((a, b) => parseInt(a.price.slice(1)) - parseInt(b.price.slice(1)));
        break;
    }

    return filtered;
  }, [selectedCategories, searchQuery, sortBy]);

  const clearSearch = () => setSearchQuery('');
  const clearFilters = () => {
    setSelectedCategories(['All']);
    setSearchQuery('');
  };

  const hasActiveFilters = selectedCategories.length > 0 && !(selectedCategories.length === 1 && selectedCategories[0] === 'All');
  const hasSearch = searchQuery.length > 0;

  // Don't render animations until client-side to prevent hydration mismatches
  if (!isClient) {
    return (
      <div className="min-h-screen bg-[#FAFAF7] pt-20 pb-12">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          {/* Static server render */}
          <div className="text-center mb-12">
            <h1 className="font-serif text-3xl md:text-4xl text-[#2F4F4F] mb-4 font-light">
              学習の道
            </h1>
            <p className="font-sans text-base text-[#696969] max-w-2xl mx-auto leading-relaxed">
              Embark on a journey of learning with courses designed to deepen your understanding of Japanese culture, 
              arts, and wisdom. Each course is a step toward mastery.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAF7] pt-20 pb-12">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.h1 
            className="font-serif text-3xl md:text-4xl text-[#2F4F4F] mb-4 font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            学習の道
          </motion.h1>
          <motion.p 
            className="font-sans text-base text-[#696969] max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Embark on a journey of learning with courses designed to deepen your understanding of Japanese culture, 
            arts, and wisdom. Each course is a step toward mastery.
          </motion.p>
        </motion.section>

        {/* Search and Controls */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-2xl">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#696969] h-4 w-4" />
              <input
                type="text"
                placeholder="Search courses, instructors, or topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 bg-white border border-[#E8E8E8] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#8B4513] focus:border-[#8B4513] transition-all font-sans text-sm text-[#2F4F4F] placeholder-[#696969]"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#696969] hover:text-[#2F4F4F] transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="px-3 py-2.5 bg-white border border-[#E8E8E8] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#8B4513] focus:border-[#8B4513] transition-all font-sans text-sm text-[#2F4F4F]"
              >
                <option value="popular">Most Popular</option>
                <option value="newest">Newest</option>
                <option value="price">Price: Low to High</option>
              </select>

              <Filter
                categories={categories}
                selectedCategories={selectedCategories}
                onCategoryChange={setSelectedCategories}
              />
            </div>
          </div>

          {/* Active Filters Display */}
          {(hasActiveFilters || hasSearch) && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap items-center gap-2 mt-3"
            >
              <span className="font-sans text-xs text-[#696969]">Active filters:</span>
              
              {hasSearch && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="inline-flex items-center gap-1 bg-[#8B4513] text-white px-2 py-1 rounded-full text-xs font-sans"
                >
                  Search: &quot;{searchQuery}&quot;
                  <button onClick={clearSearch} className="hover:text-white/80">
                    <X className="h-2.5 w-2.5" />
                  </button>
                </motion.span>
              )}
              
              {hasActiveFilters && selectedCategories.map(category => category !== 'All' && (
                <motion.span
                  key={category}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="inline-flex items-center gap-1 bg-[#8B4513] text-white px-2 py-1 rounded-full text-xs font-sans"
                >
                  {category}
                  <button 
                    onClick={() => setSelectedCategories(prev => prev.filter(c => c !== category))}
                    className="hover:text-white/80"
                  >
                    <X className="h-2.5 w-2.5" />
                  </button>
                </motion.span>
              ))}
              
              <button
                onClick={clearFilters}
                className="font-sans text-xs text-[#8B4513] hover:text-[#6B3410] underline transition-colors"
              >
                Clear all
              </button>
            </motion.div>
          )}
        </motion.section>

        {/* Results Header */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-6"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h2 className="font-serif text-xl text-[#2F4F4F] mb-1 font-light">
                {filteredCourses.length} {filteredCourses.length === 1 ? 'Course' : 'Courses'} Available
              </h2>
              <p className="font-sans text-xs text-[#696969]">
                {hasActiveFilters || hasSearch 
                  ? 'Filtered results based on your selection' 
                  : 'All available courses in our catalog'
                }
              </p>
            </div>
            
            {/* Quick Stats */}
            <div className="flex items-center gap-3 text-xs text-[#696969] font-sans">
              <div className="flex items-center gap-1">
                <BookOpen className="h-3.5 w-3.5" />
                <span>{coursesData.length} total</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                <span>{coursesData.reduce((acc, course) => acc + course.students, 0).toLocaleString()} students</span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Courses Grid */}
        <AnimatePresence mode="wait">
          <motion.section
            key={filteredCourses.length + searchQuery + selectedCategories.join()}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onOpen={() => setSelectedCourse(course)}
              />
            ))}
          </motion.section>
        </AnimatePresence>

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="max-w-md mx-auto">
              <div className="w-12 h-12 bg-[#E8E8E8] rounded-full flex items-center justify-center mx-auto mb-3">
                <Search className="h-6 w-6 text-[#696969]" />
              </div>
              <h3 className="font-serif text-lg text-[#2F4F4F] mb-2">No courses found</h3>
              <p className="font-sans text-sm text-[#696969] mb-4">
                {hasActiveFilters || hasSearch 
                  ? 'Try adjusting your search terms or filters' 
                  : 'New courses are added regularly. Check back soon!'
                }
              </p>
              {(hasActiveFilters || hasSearch) && (
                <button
                  onClick={clearFilters}
                  className="bg-[#8B4513] text-white px-4 py-2 rounded-lg font-sans text-sm hover:bg-[#6B3410] transition-colors"
                >
                  Show all courses
                </button>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Course Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedCourse(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-xl max-w-4xl w-full max-h-[85vh] overflow-y-auto shadow-sm border border-[#E8E8E8]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="inline-block bg-[#8B4513] text-white px-2 py-1 rounded-full text-xs font-sans">
                        {selectedCourse.category}
                      </span>
                      {selectedCourse.featured && (
                        <span className="inline-block bg-[#B22222] text-white px-2 py-1 rounded-full text-xs font-sans">
                          Featured
                        </span>
                      )}
                    </div>
                    <h2 className="font-serif text-2xl text-[#2F4F4F] mb-2 font-light">
                      {selectedCourse.title}
                    </h2>
                    <p className="font-sans text-sm text-[#696969] mb-3">
                      Instructor: <span className="text-[#2F4F4F] font-medium">{selectedCourse.instructor}</span>
                    </p>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-[#8B4513] text-[#8B4513]" />
                        <span className="font-sans text-sm font-medium text-[#2F4F4F]">
                          {selectedCourse.rating}
                        </span>
                      </div>
                      <span className="text-[#696969] text-xs">•</span>
                      <span className="font-sans text-xs text-[#696969]">
                        {selectedCourse.reviews} reviews
                      </span>
                      <span className="text-[#696969] text-xs">•</span>
                      <span className="font-sans text-xs text-[#696969]">
                        {selectedCourse.students.toLocaleString()} students
                      </span>
                    </div>
                  </div>
                  <motion.button
                    onClick={() => setSelectedCourse(null)}
                    className="text-[#696969] hover:text-[#2F4F4F] transition-colors p-1.5 hover:bg-[#F5F5F5] rounded-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-4">
                    <div>
                      <h3 className="font-serif text-lg text-[#2F4F4F] mb-3 font-light">Course Description</h3>
                      <p className="font-sans text-sm text-[#696969] leading-relaxed">
                        {selectedCourse.description}
                      </p>
                    </div>

                    <div className="bg-[#FAFAF7] rounded-lg p-4 border border-[#E8E8E8]">
                      <h3 className="font-serif text-lg text-[#2F4F4F] mb-3 font-light">Course Details</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center py-2 border-b border-[#E8E8E8]">
                          <div className="flex items-center gap-2 text-[#696969]">
                            <Clock className="h-3.5 w-3.5" />
                            <span className="font-sans text-sm">Duration</span>
                          </div>
                          <span className="font-sans text-sm font-medium text-[#2F4F4F]">{selectedCourse.duration}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-[#E8E8E8]">
                          <span className="font-sans text-sm text-[#696969]">Difficulty Level</span>
                          <span className={`font-sans text-xs font-medium px-2 py-1 rounded-full ${
                            selectedCourse.level === 'Beginner' ? 'bg-green-100 text-green-800' :
                            selectedCourse.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {selectedCourse.level}
                          </span>
                        </div>
                        <div className="flex justify-between items-center py-2">
                          <span className="font-sans text-sm text-[#696969]">Total Enrollments</span>
                          <span className="font-sans text-sm font-medium text-[#2F4F4F]">{selectedCourse.students.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-[#FAFAF7] rounded-lg p-4 border border-[#E8E8E8] sticky top-4">
                      <h3 className="font-serif text-lg text-[#2F4F4F] mb-3 font-light">Enroll Now</h3>
                      <div className="text-center mb-4">
                        <span className="font-serif text-2xl text-[#8B4513]">{selectedCourse.price}</span>
                        <span className="font-sans text-xs text-[#696969] ml-2 block mt-1">one-time payment</span>
                      </div>
                      <button className="w-full bg-[#8B4513] text-white py-2.5 rounded-lg font-sans font-medium hover:bg-[#6B3410] transition-colors mb-3 text-sm">
                        Enroll in Course
                      </button>
                      <p className="font-sans text-xs text-[#696969] text-center">
                        30-day money-back guarantee • Lifetime access
                      </p>
                    </div>

                    <div className="bg-[#F5F5F5] rounded-lg p-4">
                      <h4 className="font-sans font-medium text-[#2F4F4F] mb-3 text-sm">What you&apos;ll learn</h4>
                      <ul className="font-sans text-xs text-[#696969] space-y-2">
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#8B4513] rounded-full mt-1.5 shrink-0" />
                          <span>Foundational principles and techniques</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#8B4513] rounded-full mt-1.5 shrink-0" />
                          <span>Practical applications and exercises</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#8B4513] rounded-full mt-1.5 shrink-0" />
                          <span>Cultural context and historical background</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#8B4513] rounded-full mt-1.5 shrink-0" />
                          <span>Community support and personalized feedback</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}