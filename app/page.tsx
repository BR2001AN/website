'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play, Star, Users, BookOpen, Award } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

const features = [
  {
    icon: BookOpen,
    title: 'Curated Courses',
    description: 'Carefully designed learning paths that blend traditional wisdom with modern knowledge'
  },
  {
    icon: Users,
    title: 'Expert Guides',
    description: 'Learn from masters and scholars deeply rooted in Japanese cultural traditions'
  },
  {
    icon: Award,
    title: 'Authentic Wisdom',
    description: 'Gain insights that go beyond information to create meaningful transformation'
  },
  {
    icon: Star,
    title: 'Beautiful Learning',
    description: 'Experience education as an art form in thoughtfully crafted environments'
  }
];

const stats = [
  { number: '10,000+', label: 'Students Enrolled' },
  { number: '50+', label: 'Expert Instructors' },
  { number: '15+', label: 'Countries Reached' },
  { number: '98%', label: 'Satisfaction Rate' }
];

export default function HomePage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
  }, []);

  // Don't render animations until client-side to prevent hydration mismatches
  if (!isClient) {
    return (
      <div className="min-h-screen bg-[#FAFAF7]">
        {/* Static server render */}
        <section className="min-h-screen pt-20 flex items-center justify-center relative overflow-hidden">
          <div className="container mx-auto px-4 sm:px-6 text-center max-w-4xl">
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-[#2F4F4F] mb-4 leading-tight font-light">
              知識の庭
            </h1>
            <p className="font-sans text-lg md:text-xl text-[#696969] mb-6 leading-relaxed">
              Knowledge Garden - Where Japanese Wisdom Blossoms
            </p>
            <p className="font-sans text-base text-[#696969] max-w-2xl mx-auto mb-8 leading-relaxed">
              Discover transformative learning experiences that connect ancient Japanese traditions 
              with modern knowledge. Begin your journey of growth and discovery.
            </p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAF7]">
      {/* Hero Section with Cherry Blossoms */}
      <section className="min-h-screen pt-20 flex items-center justify-center relative overflow-hidden bg-linear-to-br from-[#FAFAF7] via-[#F8F6F2] to-[#F5F2ED]">
        <div className="container mx-auto px-4 sm:px-6 text-center max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Cherry Blossom Icon */}
            <motion.div
              className="text-6xl mb-6"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
            >
              🌸
            </motion.div>
            
            <motion.h1 
              className="font-serif text-4xl md:text-6xl lg:text-7xl text-[#2F4F4F] mb-4 leading-tight font-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              知識の庭
            </motion.h1>
            
            <motion.p 
              className="font-sans text-lg md:text-xl text-[#696969] mb-6 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Knowledge Garden - Where Japanese Wisdom Blossoms
            </motion.p>
            
            <motion.p 
              className="font-sans text-base text-[#696969] max-w-2xl mx-auto mb-8 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              Like cherry blossoms in spring, each student blooms in their own time. 
              Discover transformative learning experiences that connect ancient Japanese traditions 
              with modern knowledge.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-3 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              <Link href="/courses">
                <motion.button
                  className="bg-[#8B4513] text-white px-6 py-3 rounded-lg font-sans text-base flex items-center gap-2 hover:bg-[#6B3410] transition-colors duration-300 shadow-sm group"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Begin Your Journey
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
              
              <motion.button
                className="border border-[#8B4513] text-[#8B4513] px-6 py-3 rounded-lg font-sans text-base flex items-center gap-2 hover:bg-[#8B4513] hover:text-white transition-colors duration-300 group"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
              >
                <Play className="h-4 w-4 group-hover:scale-110 transition-transform" />
                Watch Introduction
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Animated Cherry Blossoms */}
        {isClient && (
          <>
            {/* Falling Cherry Blossoms */}
            <motion.div
              className="absolute top-10 left-10 text-2xl opacity-60"
              animate={{ 
                y: [0, 100],
                x: [0, 20],
                rotate: [0, 180],
                opacity: [0.6, 0]
              }}
              transition={{ 
                duration: 8, 
                repeat: Infinity,
                delay: 0,
                ease: "easeInOut"
              }}
            >
              🌸
            </motion.div>
            
            <motion.div
              className="absolute top-20 right-20 text-xl opacity-40"
              animate={{ 
                y: [0, 120],
                x: [0, -15],
                rotate: [0, -120],
                opacity: [0.4, 0]
              }}
              transition={{ 
                duration: 10, 
                repeat: Infinity,
                delay: 2,
                ease: "easeInOut"
              }}
            >
              🌸
            </motion.div>
            
            <motion.div
              className="absolute top-40 left-1/4 text-lg opacity-50"
              animate={{ 
                y: [0, 80],
                x: [0, 30],
                rotate: [0, 90],
                opacity: [0.5, 0]
              }}
              transition={{ 
                duration: 7, 
                repeat: Infinity,
                delay: 4,
                ease: "easeInOut"
              }}
            >
              🌸
            </motion.div>

            {/* Floating Cherry Blossom Petals */}
            <motion.div
              className="absolute top-1/3 left-16 w-3 h-3 bg-[#FFB7C5] rounded-full opacity-30"
              animate={{ 
                y: [0, -15, 0],
                x: [0, 10, 0],
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            <motion.div
              className="absolute bottom-1/4 right-20 w-2 h-2 bg-[#FFB7C5] rounded-full opacity-40"
              animate={{ 
                y: [0, 20, 0],
                x: [0, -8, 0],
                scale: [1, 1.3, 1]
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity,
                delay: 1,
                ease: "easeInOut"
              }}
            />
            
            <motion.div
              className="absolute top-2/3 left-1/3 w-2.5 h-2.5 bg-[#FFD1DC] rounded-full opacity-25"
              animate={{ 
                y: [0, -25, 0],
                x: [0, 5, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity,
                delay: 3,
                ease: "easeInOut"
              }}
            />
          </>
        )}
      </section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="py-12 bg-white border-y border-[#E8E8E8]"
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <motion.div
                  className="font-serif text-2xl md:text-3xl text-[#8B4513] mb-1"
                  whileInView={{ scale: [0.9, 1] }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {stat.number}
                </motion.div>
                <p className="font-sans text-xs text-[#696969]">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <section className="py-16 bg-[#FAFAF7]">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="flex justify-center items-center gap-3 mb-4">
              <div className="text-2xl">🌸</div>
              <h2 className="font-serif text-2xl md:text-3xl text-[#2F4F4F] font-light">
                Why Choose Knowledge Garden?
              </h2>
              <div className="text-2xl">🌸</div>
            </div>
            <p className="font-sans text-base text-[#696969] max-w-2xl mx-auto">
              We&apos;ve reimagined online education through the lens of Japanese aesthetic principles 
              and pedagogical wisdom, creating an environment where every student can blossom.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -2 }}
                className="bg-white rounded-lg p-4 text-center group cursor-pointer border border-[#E8E8E8] hover:border-[#8B4513]/30 transition-all duration-300 relative overflow-hidden"
              >
                {/* Subtle cherry blossom background effect */}
                <div className="absolute top-2 right-2 text-lg opacity-5 group-hover:opacity-10 transition-opacity">
                  🌸
                </div>
                
                <motion.div
                  className="w-10 h-10 bg-[#F5F5F5] rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-[#8B4513] group-hover:text-white transition-colors duration-300 relative z-10"
                  whileHover={{ scale: 1.05 }}
                >
                  <feature.icon className="h-5 w-5" />
                </motion.div>
                <h3 className="font-serif text-lg text-[#2F4F4F] mb-2 relative z-10">{feature.title}</h3>
                <p className="font-sans text-xs text-[#696969] leading-relaxed relative z-10">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="py-16 bg-linear-to-br from-[#8B4513] to-[#2F4F4F] text-white relative overflow-hidden"
      >
        {/* Cherry Blossom Overlay */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 text-4xl">🌸</div>
          <div className="absolute bottom-10 right-10 text-4xl">🌸</div>
          <div className="absolute top-1/2 left-1/4 text-3xl">🌸</div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 text-center relative z-10">
          <motion.div
            className="text-4xl mb-4"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            viewport={{ once: true }}
          >
            🌸
          </motion.div>
          
          <motion.h2 
            className="font-serif text-2xl md:text-3xl mb-4 font-light"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Ready to Begin Your Journey?
          </motion.h2>
          
          <motion.p 
            className="font-sans text-base text-white/90 max-w-2xl mx-auto mb-6"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Join thousands of students who have transformed their lives through the wisdom of Japanese culture and traditions. 
            Like cherry blossoms, your growth journey is beautiful and unique.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Link href="/courses">
              <motion.button
                className="bg-white text-[#8B4513] px-6 py-3 rounded-lg font-sans text-base hover:bg-[#FAFAF7] transition-colors duration-300 shadow-sm group"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="flex items-center gap-2">
                  Explore Our Courses
                  <span className="group-hover:scale-110 transition-transform">🌸</span>
                </span>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}