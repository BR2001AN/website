'use client';

import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Logo } from './Logo';
import { Menu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Courses', href: '/courses' },
  { name: 'Faculty', href: '/faculty' },
  { name: 'Research', href: '/research' },
  { name: 'About', href: '/about' },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);
  
  // Set client-side flag to prevent hydration issues
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
  }, []);

  // Use Framer Motion's scroll tracking for better performance (client only)
  const { scrollY } = useScroll();
  
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  // Don't render animations until client-side
  if (!isClient) {
    return (
      <header className="fixed top-0 w-full z-50 bg-transparent">
        <div className="container mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <Logo />
            <nav className="hidden md:flex items-center gap-6">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="font-sans text-[#2F4F4F] text-sm font-light px-3 py-2 rounded-lg"
                >
                  {item.name}
                </a>
              ))}
            </nav>
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
            >
              <Menu className="h-5 w-5 text-[#2F4F4F]" />
            </Button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <motion.header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-[#F5F5F5]/90 backdrop-blur-lg shadow-sm' 
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Logo with enhanced interaction */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Logo />
          </motion.div>
          
          {/* Desktop Navigation with active state indicators */}
          <motion.nav 
            className="hidden md:flex items-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {navigation.map((item, index) => (
              <motion.div
                key={item.name}
                className="relative"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <motion.a
                  href={item.href}
                  className="font-sans text-[#2F4F4F] hover:text-[#8B4513] transition-colors duration-300 text-sm font-light px-3 py-2 rounded-lg hover:bg-[#E8E8E8]/50"
                  whileHover={{ y: -1 }}
                  whileTap={{ y: 0 }}
                >
                  {item.name}
                </motion.a>
                
                {/* Subtle hover underline */}
                <motion.div
                  className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#8B4513]"
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </motion.nav>

          <div className="flex items-center gap-3">
            {/* Mobile Navigation with enhanced sheet */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="md:hidden relative"
                  >
                    <Menu className="h-5 w-5 text-[#2F4F4F]" />
                    
                    {/* Animated background on hover */}
                    <motion.div
                      className="absolute inset-0 bg-[#E8E8E8] rounded-lg"
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  </Button>
                </motion.div>
              </SheetTrigger>
              
              <SheetContent 
                side="right" 
                className="bg-[#F5F5F5]/95 backdrop-blur-xl border-l border-[#E8E8E8]/30 w-80"
              >
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex flex-col h-full"
                >
                  {/* Mobile Navigation Links */}
                  <div className="flex-1 pt-16">
                    <div className="space-y-2">
                      {navigation.map((item, index) => (
                        <motion.a
                          key={item.name}
                          href={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block font-sans text-[#2F4F4F] hover:text-[#8B4513] text-lg font-light py-4 px-4 rounded-xl hover:bg-[#E8E8E8]/50 transition-all duration-300"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * index }}
                          whileHover={{ x: 8, backgroundColor: 'rgba(232,232,232,0.5)' }}
                        >
                          {item.name}
                        </motion.a>
                      ))}
                    </div>
                  </div>
                  
                  {/* Footer in mobile menu */}
                  <motion.div
                    className="p-4 border-t border-[#E8E8E8]/30"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <p className="font-sans text-xs text-[#696969] text-center">
                      Knowledge Garden
                    </p>
                  </motion.div>
                </motion.div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
      
      {/* Progress indicator */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-[#8B4513] origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isScrolled ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      />
    </motion.header>
  );
};