'use client';

import { motion } from 'framer-motion';
import { Users, BookOpen, Globe, Heart } from 'lucide-react';
import Image from 'next/image';
import { Logo } from '@/components/Logo';

const values = [
  {
    icon: BookOpen,
    title: '深い学び',
    subtitle: 'Deep Learning',
    description: 'We believe in knowledge that transforms, not just informs. Each course is designed to create meaningful, lasting understanding.'
  },
  {
    icon: Users,
    title: '共同体',
    subtitle: 'Community',
    description: 'Learning flourishes in connection. Our community supports each student\'s journey with wisdom and compassion.'
  },
  {
    icon: Globe,
    title: '調和',
    subtitle: 'Harmony',
    description: 'Bridging traditional Japanese wisdom with modern knowledge to create balanced, holistic education.'
  },
  {
    icon: Heart,
    title: '真心',
    subtitle: 'Sincerity',
    description: 'We teach with genuine care and dedication, honoring the authentic spirit of Japanese educational traditions.'
  }
];

const team = [
  {
    name: 'Dr. Kenji Tanaka',
    role: 'Founder & Cultural Director',
    bio: 'Former professor of Japanese Studies at Kyoto University with 25 years of teaching experience.',
    image: '/image1.webp'
  },
  {
    name: 'Dr. Yuki Nakamura',
    role: 'Head of Curriculum',
    bio: 'Expert in educational design and traditional Japanese arts. Master of Tea Ceremony and Ikebana.',
    image: '/image2.webp'
  },
  {
    name: 'Prof. Hiroshi Sato',
    role: 'Research Director',
    bio: 'Published researcher in cross-cultural education and mindfulness practices.',
    image: '/image3.webp'
  },
  {
    name: 'Emiko Watanabe',
    role: 'Student Experience',
    bio: 'Dedicated to creating supportive learning environments and meaningful student connections.',
    image: '/image4.webp'
  }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF7] pt-20 pb-12">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-6"
          >
            <div className="flex justify-center">
              <Logo />
            </div>
          </motion.div>
          <motion.h1 
            className="font-serif text-3xl md:text-5xl text-[#2F4F4F] mb-4 font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            私たちについて
          </motion.h1>
          <motion.p 
            className="font-sans text-base md:text-lg text-[#696969] max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Knowledge Garden is a sanctuary for lifelong learning, where ancient Japanese wisdom meets modern educational excellence. 
            We cultivate minds and nurture spirits through transformative educational experiences.
          </motion.p>
        </motion.section>

        {/* Mission Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="relative rounded-xl overflow-hidden shadow-sm border border-[#E8E8E8]">
            <div className="absolute inset-0">
              <Image
                src="/image5.webp"
                alt="Japanese cultural education background"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-linear-to-r from-black/50 to-black/30"></div>
            </div>
            
            <div className="relative z-10 p-8 md:p-12">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="text-center lg:text-left"
                >
                  <motion.h2 
                    className="font-serif text-2xl md:text-3xl text-white mb-4 font-light"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                  >
                    使命
                  </motion.h2>
                  <motion.p 
                    className="font-sans text-sm md:text-base text-white/90 leading-relaxed"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    &quot;To create an educational oasis where students from around the world can discover the depth and beauty of Japanese culture, 
                    while developing skills and wisdom that enrich their lives and communities. We believe in learning that transforms not just what you know, 
                    but who you are.&quot;
                  </motion.p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-center"
                >
                  <div className="bg-white/15 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <div className="transform scale-110">
                      <Logo />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Values Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <motion.h2 
            className="font-serif text-2xl text-[#2F4F4F] text-center mb-8 font-light"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            Our Values
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
                className="bg-white rounded-lg p-5 text-center group cursor-pointer shadow-sm hover:shadow-md transition-all duration-200 border border-[#F0F0F0]"
              >
                <motion.div
                  className="w-10 h-10 bg-[#8B4513] rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-[#6B3410] transition-colors duration-200"
                  whileHover={{ scale: 1.05 }}
                >
                  <value.icon className="h-5 w-5 text-white" />
                </motion.div>
                <h3 className="font-serif text-lg text-[#2F4F4F] mb-1">{value.title}</h3>
                <p className="font-sans text-xs text-[#B22222] mb-2 tracking-wide">{value.subtitle}</p>
                <p className="font-sans text-xs text-[#696969] leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Team Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <motion.h2 
            className="font-serif text-2xl text-[#2F4F4F] text-center mb-8 font-light"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            Meet Our Guides
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
                className="text-center group bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200 border border-[#F0F0F0]"
              >
                <motion.div
                  className="w-24 h-24 bg-[#F8F8F8] rounded-full mx-auto mb-3 overflow-hidden group-hover:shadow-sm transition-all border-2 border-white"
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="w-full h-full relative">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </motion.div>
                <h3 className="font-serif text-base text-[#2F4F4F] mb-1 font-medium">{member.name}</h3>
                <p className="font-sans text-xs text-[#B22222] mb-2 font-medium">{member.role}</p>
                <p className="font-sans text-xs text-[#696969] leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Story Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
              >
                <h2 className="font-serif text-2xl text-[#2F4F4F] mb-6 font-light">Our Story</h2>
                <div className="space-y-4 font-sans text-[#696969] leading-relaxed text-sm">
                  <p>
                    Founded in 2015, Knowledge Garden began as a small study group in Kyoto, where Dr. Tanaka shared his passion for 
                    Japanese culture with international students. What started as informal gatherings evolved into a comprehensive 
                    online learning platform.
                  </p>
                  <p>
                    Today, we serve thousands of students worldwide, but our core philosophy remains unchanged: education should be 
                    a transformative journey that connects head, heart, and hands.
                  </p>
                  <p>
                    We continue to grow, guided by the Japanese principles of <span className="text-[#8B4513]">Kanso</span> (simplicity), 
                    <span className="text-[#8B4513]"> Shizen</span> (naturalness), and <span className="text-[#8B4513]">Seijaku</span> (tranquility).
                  </p>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="relative h-72 rounded-xl overflow-hidden bg-linear-to-br from-[#8B4513] to-[#2F4F4F] flex items-center justify-center shadow-sm border border-[#E8E8E8]"
              >
                <div className="text-center text-white p-6">
                  <div className="mb-4 transform scale-125">
                    <Logo />
                  </div>
                  <motion.div
                    className="text-3xl mb-2"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  >
                    🌸
                  </motion.div>
                  <p className="font-serif text-sm italic">
                    &ldquo;Every student is a unique flower,<br />blooming in their own time&rdquo;
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Call to Action Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <div className="relative rounded-xl overflow-hidden shadow-sm border border-[#E8E8E8]">
            <div className="absolute inset-0 bg-linear-to-r from-[#8B4513] to-[#2F4F4F]"></div>
            
            <div className="relative z-10 p-8 md:p-12 text-center">
              <motion.div
                className="flex justify-center mb-6"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
              >
                <div className="bg-white/15 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                  <Logo />
                </div>
              </motion.div>
              
              <motion.h2 
                className="font-serif text-2xl md:text-3xl text-white mb-4 font-light"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                Join Our Learning Community
              </motion.h2>
              
              <motion.p 
                className="font-sans text-sm md:text-base text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Begin your journey of discovery and transformation with Knowledge Garden. 
                Experience the beauty of Japanese wisdom in modern education.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-3 justify-center items-center"
              >
                <button className="bg-white text-[#8B4513] px-6 py-2 rounded-lg font-sans font-medium text-sm hover:bg-[#F8F8F8] transition-all duration-200 shadow-sm hover:shadow-md hover:scale-105 min-w-[140px]">
                  Explore Courses
                </button>
                <button className="border border-white text-white px-6 py-2 rounded-lg font-sans font-medium text-sm hover:bg-white/10 transition-all duration-200 backdrop-blur-sm hover:scale-105 min-w-[140px]">
                  Contact Us
                </button>
              </motion.div>
              
              <motion.p 
                className="font-sans text-white/70 mt-6 text-xs"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Start your transformative learning journey today
              </motion.p>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}