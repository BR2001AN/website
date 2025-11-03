'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Filter as FilterIcon, X, Check } from 'lucide-react';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from '@/components/ui/sheet';

interface FilterProps {
  categories: string[];
  selectedCategories: string[];
  onCategoryChange: (categories: string[]) => void;
}

export const Filter = ({ categories, selectedCategories, onCategoryChange }: FilterProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleCategory = (category: string) => {
    if (category === 'All') {
      // If clicking "All", clear all other selections
      onCategoryChange(['All']);
    } else {
      const newCategories = selectedCategories.includes(category)
        ? selectedCategories.filter(c => c !== category)
        : [...selectedCategories.filter(c => c !== 'All'), category];
      
      // If no categories selected, default to "All"
      onCategoryChange(newCategories.length === 0 ? ['All'] : newCategories);
    }
  };

  const clearAll = () => {
    onCategoryChange(['All']);
  };

  const applyFilters = () => {
    setIsOpen(false);
  };

  const hasActiveFilters = selectedCategories.length > 0 && !(selectedCategories.length === 1 && selectedCategories[0] === 'All');

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button 
            variant="outline" 
            className={`
              relative border-[#E8E8E8] hover:border-[#8B4513]/50 hover:bg-white
              transition-all duration-200 group font-sans h-9 px-3
              ${hasActiveFilters ? 'border-[#8B4513] bg-[#8B4513]/5 text-[#8B4513]' : 'text-[#2F4F4F]'}
            `}
          >
            <FilterIcon className={`h-3.5 w-3.5 mr-2 transition-colors ${hasActiveFilters ? 'text-[#8B4513]' : 'text-[#696969]'}`} />
            <span className="text-sm font-medium">Filter</span>
            
            {hasActiveFilters && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="ml-1.5 bg-[#8B4513] text-white rounded-full w-4 h-4 text-[10px] flex items-center justify-center font-medium"
              >
                {selectedCategories.length}
              </motion.span>
            )}
          </Button>
        </motion.div>
      </SheetTrigger>
      
      <SheetContent className="bg-white border-l border-[#E8E8E8] w-full sm:max-w-sm">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="h-full flex flex-col"
        >
          {/* Header - Compact */}
          <div className="flex items-center justify-between p-4 border-b border-[#E8E8E8]">
            <div>
              <SheetTitle className="font-sans text-lg font-semibold text-[#2F4F4F] mb-0.5">
                Filters
              </SheetTitle>
              <SheetDescription className="font-sans text-xs text-[#696969]">
                Refine your search
              </SheetDescription>
            </div>
            
            <motion.button
              onClick={() => setIsOpen(false)}
              className="p-1.5 hover:bg-[#F5F5F5] rounded-md transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <X className="h-4 w-4 text-[#696969]" />
            </motion.button>
          </div>

          {/* Categories Section - Compact */}
          <div className="flex-1 p-4 overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-sans text-sm font-semibold text-[#2F4F4F] mb-0.5">Categories</h4>
                  <p className="font-sans text-xs text-[#696969]">
                    {selectedCategories.length} selected
                  </p>
                </div>
                {hasActiveFilters && (
                  <motion.button
                    onClick={clearAll}
                    className="font-sans text-xs text-[#8B4513] hover:text-[#6B3410] transition-colors font-medium"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Clear all
                  </motion.button>
                )}
              </div>
              
              <div className="space-y-2">
                <AnimatePresence mode="popLayout">
                  {categories.map((category, index) => {
                    const isSelected = selectedCategories.includes(category);
                    const isAll = category === 'All';
                    
                    return (
                      <motion.button
                        key={category}
                        onClick={() => toggleCategory(category)}
                        className={`
                          w-full text-left px-3 py-2.5 rounded-lg transition-all duration-200
                          flex items-center justify-between group
                          border
                          ${
                            isSelected
                              ? 'border-[#8B4513] bg-[#8B4513]/5 text-[#8B4513]'
                              : 'border-[#E8E8E8] bg-white text-[#2F4F4F] hover:bg-[#F5F5F5]'
                          }
                          ${isAll ? 'font-medium' : 'font-normal'}
                        `}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ 
                          duration: 0.15,
                          delay: index * 0.02 
                        }}
                        layout
                      >
                        <div className="flex items-center gap-2.5">
                          {/* Compact checkbox */}
                          <div className={`
                            w-4 h-4 rounded border flex items-center justify-center transition-all
                            ${isSelected 
                              ? 'bg-[#8B4513] border-[#8B4513]' 
                              : 'bg-white border-[#696969]/30 group-hover:border-[#8B4513]/50'
                            }
                          `}>
                            {isSelected && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", stiffness: 500, damping: 25 }}
                              >
                                <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
                              </motion.div>
                            )}
                          </div>
                          
                          <span className="font-sans text-sm">{category}</span>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Footer Actions - Compact */}
          <motion.div 
            className="p-4 border-t border-[#E8E8E8] bg-white"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1 border-[#E8E8E8] text-[#696969] hover:text-[#2F4F4F] hover:border-[#E8E8E8] font-sans text-sm h-9"
                onClick={clearAll}
                disabled={!hasActiveFilters}
              >
                Reset
              </Button>
              <Button
                className="flex-1 bg-[#8B4513] hover:bg-[#6B3410] text-white font-sans text-sm h-9"
                onClick={applyFilters}
              >
                Apply
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </SheetContent>
    </Sheet>
  );
};