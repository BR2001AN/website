'use client';

import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

export const Logo = ({ variant = 'default' }: { variant?: 'default' | 'light' | 'dark' }) => {
  // Color variants for different backgrounds
  const getColors = () => {
    switch (variant) {
      case 'light':
        return {
          icon: '#8B4513', // Warm brown
          primary: '#2F4F4F', // Dark slate
          secondary: '#696969' // Medium gray
        };
      case 'dark':
        return {
          icon: '#D7B98A', // Light gold
          primary: '#FFFFFF', // White
          secondary: '#E5E5E5' // Light gray
        };
      default:
        return {
          icon: '#8B4513',
          primary: '#2F4F4F', 
          secondary: '#696969'
        };
    }
  };

  const colors = getColors();

  return (
    <motion.div
      className="flex items-center gap-3"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      <motion.div
        animate={{
          y: [0, -4, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative"
      >
        <BookOpen 
          className="h-7 w-7" 
          style={{ color: colors.icon }}
          strokeWidth={1.75}
        />
        {/* Subtle glow effect */}
        <motion.div
          className="absolute inset-0 rounded-full bg-current opacity-10 blur-sm"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.div>
      
      <div className="flex flex-col leading-tight">
        <motion.span 
          className="font-serif text-lg font-normal tracking-wide"
          style={{ color: colors.primary }}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          知識の庭
        </motion.span>
        <motion.span 
          className="font-sans text-[10px] tracking-widest font-light"
          style={{ color: colors.secondary }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          Knowledge Garden
        </motion.span>
      </div>
    </motion.div>
  );
};

// Optional: Export specific variants for convenience
export const LightLogo = () => <Logo variant="light" />;
export const DarkLogo = () => <Logo variant="dark" />;