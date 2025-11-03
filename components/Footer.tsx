'use client';

import { motion } from 'framer-motion';
import { Logo } from './Logo';
import { Mail, MapPin } from 'lucide-react';

const footerLinks = {
  'Learn': ['All Courses', 'Research Papers', 'Learning Paths', 'Certifications'],
  'University': ['About Us', 'Faculty', 'Events', 'Contact'],
  'Support': ['Help Center', 'Privacy Policy', 'Terms of Service', 'Status']
};

export const Footer = () => {
  return (
    <footer className="bg-[#2F4F4F] text-[#FAFAF7]">
      <div className="container mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Logo and Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="md:col-span-1"
          >
            <div className="mb-3">
              <Logo variant="light" />
            </div>
            <p className="font-sans text-xs text-[#E8E8E8] mb-3 leading-relaxed">
              A tranquil sanctuary for lifelong learning, bridging traditional Japanese wisdom with modern knowledge.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-[#E8E8E8]">
                <MapPin className="h-3 w-3" />
                <span>Kyoto, Japan</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-[#E8E8E8]">
                <Mail className="h-3 w-3" />
                <span>hello@knowledgegarden.jp</span>
              </div>
            </div>
          </motion.div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="space-y-2"
            >
              <h4 className="font-serif text-sm text-white font-light">{category}</h4>
              <ul className="space-y-1">
                {links.map((link) => (
                  <motion.li key={link} whileHover={{ x: 1 }}>
                    <a
                      href="#"
                      className="font-sans text-xs text-[#E8E8E8] hover:text-white transition-colors duration-200 block py-0.5"
                    >
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Signup - More Compact */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4 pt-4 border-t border-[#3A5F5F]"
        >
          <div className="max-w-md">
            <h4 className="font-serif text-xs text-white font-light mb-1">Stay Updated</h4>
            <p className="font-sans text-xs text-[#E8E8E8] mb-2">
              Receive insights on Japanese culture and learning.
            </p>
            <div className="flex gap-1.5">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-2.5 py-1.5 bg-white/10 border border-[#3A5F5F] rounded focus:outline-none focus:ring-1 focus:ring-[#8B4513] focus:border-[#8B4513] font-sans text-xs text-white placeholder-[#E8E8E8]"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#8B4513] text-white px-3 py-1.5 rounded font-sans text-xs hover:bg-[#6B3410] transition-colors whitespace-nowrap"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom - More Compact */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="border-t border-[#3A5F5F] mt-4 pt-4 flex flex-col sm:flex-row justify-between items-center gap-2"
        >
          <p className="font-sans text-xs text-[#E8E8E8] text-center sm:text-left">
            © 2024 Knowledge Garden. All rights reserved.
          </p>
          
          {/* Social Links */}
          <div className="flex items-center gap-3 text-xs text-[#E8E8E8]">
            <span className="font-sans hidden sm:block">Follow:</span>
            <div className="flex gap-2">
              {['Twitter', 'LinkedIn', 'Instagram'].map((platform) => (
                <motion.a
                  key={platform}
                  href="#"
                  className="hover:text-white transition-colors text-xs"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {platform}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Japanese Cultural Note - Smaller */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center mt-3 pt-3 border-t border-[#3A5F5F]"
        >
          <p className="font-sans text-xs text-[#E8E8E8] italic">
            知識の庭 - Where every student blooms in their own time
          </p>
        </motion.div>
      </div>
    </footer>
  );
};