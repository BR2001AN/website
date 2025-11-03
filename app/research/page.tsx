'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ResearchCard } from '@/components/ResearchCard';
import { Filter } from '@/components/Filter';
import { useState, useMemo, useEffect } from 'react';
import { Search, X } from 'lucide-react';

// Mock research data
const researchData = [
  {
    id: 1,
    title: 'The Art of Japanese Calligraphy: Brushwork and Mindfulness',
    abstract: 'Exploring the meditative aspects of Shodō practice and its cognitive benefits for focus and mental clarity in modern education.',
    author: 'Dr. Yuki Tanaka',
    date: '2024-03-15',
    category: 'Art & Culture',
  },
  {
    id: 2,
    title: 'Sustainable Architecture: Learning from Traditional Japanese Design',
    abstract: 'Analyzing the environmental wisdom in traditional minka houses and its applications in contemporary sustainable architecture.',
    author: 'Prof. Kenji Sato',
    date: '2024-03-10',
    category: 'Architecture',
  },
  {
    id: 3,
    title: 'Zen Philosophy in Modern Psychology Practices',
    abstract: 'Integrating Zen principles into cognitive behavioral therapy and mindfulness-based stress reduction techniques.',
    author: 'Dr. Emiko Watanabe',
    date: '2024-03-05',
    category: 'Psychology',
  },
  {
    id: 4,
    title: 'The Science of Japanese Cuisine: Umami and Nutritional Balance',
    abstract: 'Comprehensive study of Washoku principles and their impact on health, longevity, and nutritional science.',
    author: 'Prof. Hiroshi Nakamura',
    date: '2024-02-28',
    category: 'Nutrition',
  },
  {
    id: 5,
    title: 'Digital Preservation of Traditional Japanese Crafts',
    abstract: 'Using 3D scanning and VR technology to document and preserve endangered traditional craft techniques.',
    author: 'Dr. Akari Kobayashi',
    date: '2024-02-20',
    category: 'Technology',
  },
  {
    id: 6,
    title: 'Seasonal Awareness in Japanese Literature and Mental Well-being',
    abstract: 'Examining how seasonal references in classical literature influence modern understanding of nature connection.',
    author: 'Prof. Mari Yamamoto',
    date: '2024-02-15',
    category: 'Literature',
  },
];

const categories = ['All', 'Art & Culture', 'Architecture', 'Psychology', 'Nutrition', 'Technology', 'Literature'];

export default function ResearchPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['All']);
  const [selectedResearch, setSelectedResearch] = useState<typeof researchData[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isClient, setIsClient] = useState(false);

  // Set client-side flag to prevent hydration issues
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
  }, []);

  const filteredResearch = useMemo(() => {
    let filtered = researchData.filter(item => 
      selectedCategories.includes('All') || selectedCategories.includes(item.category)
    );

    if (searchQuery) {
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.abstract.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [selectedCategories, searchQuery]);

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
              研究と発見
            </h1>
            <p className="font-sans text-base text-[#696969] max-w-2xl mx-auto leading-relaxed">
              Explore groundbreaking research that bridges traditional Japanese wisdom with modern academic inquiry. 
              Each paper is a journey into deeper understanding.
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
            研究と発見
          </motion.h1>
          <motion.p 
            className="font-sans text-base text-[#696969] max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Explore groundbreaking research that bridges traditional Japanese wisdom with modern academic inquiry. 
            Each paper is a journey into deeper understanding.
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
                placeholder="Search research papers, authors, or topics..."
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

            {/* Filter */}
            <div className="w-full lg:w-auto">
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
                {filteredResearch.length} Research {filteredResearch.length === 1 ? 'Paper' : 'Papers'}
              </h2>
              <p className="font-sans text-xs text-[#696969]">
                {hasActiveFilters || hasSearch 
                  ? 'Filtered results based on your selection' 
                  : 'All research papers in our collection'
                }
              </p>
            </div>
          </div>
        </motion.section>

        {/* Research Grid */}
        <AnimatePresence mode="wait">
          <motion.section
            key={filteredResearch.length + searchQuery + selectedCategories.join()}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filteredResearch.map((research) => (
              <ResearchCard
                key={research.id}
                research={research}
                onOpen={() => setSelectedResearch(research)}
              />
            ))}
          </motion.section>
        </AnimatePresence>

        {/* Empty State */}
        {filteredResearch.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="max-w-md mx-auto">
              <div className="w-12 h-12 bg-[#E8E8E8] rounded-full flex items-center justify-center mx-auto mb-3">
                <Search className="h-6 w-6 text-[#696969]" />
              </div>
              <h3 className="font-serif text-lg text-[#2F4F4F] mb-2">No research papers found</h3>
              <p className="font-sans text-sm text-[#696969] mb-4">
                {hasActiveFilters || hasSearch 
                  ? 'Try adjusting your search terms or filters' 
                  : 'New research papers are added regularly. Check back soon!'
                }
              </p>
              {(hasActiveFilters || hasSearch) && (
                <button
                  onClick={clearFilters}
                  className="bg-[#8B4513] text-white px-4 py-2 rounded-lg font-sans text-sm hover:bg-[#6B3410] transition-colors"
                >
                  Show all papers
                </button>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Research Modal */}
      <AnimatePresence>
        {selectedResearch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedResearch(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-xl max-w-3xl w-full max-h-[80vh] overflow-y-auto shadow-sm border border-[#E8E8E8]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="inline-block bg-[#8B4513] text-white px-2 py-1 rounded-full text-xs font-sans mb-3">
                      {selectedResearch.category}
                    </span>
                    <h2 className="font-serif text-xl text-[#2F4F4F] mb-2 font-light">
                      {selectedResearch.title}
                    </h2>
                  </div>
                  <motion.button
                    onClick={() => setSelectedResearch(null)}
                    className="text-[#696969] hover:text-[#2F4F4F] transition-colors p-1.5 hover:bg-[#F5F5F5] rounded-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-xs text-[#696969] font-sans">
                    <span>By {selectedResearch.author}</span>
                    <span>•</span>
                    <span>{new Date(selectedResearch.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</span>
                  </div>

                  <div>
                    <h3 className="font-serif text-lg text-[#2F4F4F] mb-2 font-light">Abstract</h3>
                    <p className="font-sans text-sm text-[#696969] leading-relaxed">
                      {selectedResearch.abstract}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8E8E8]">
                    <button className="bg-[#8B4513] text-white px-4 py-2 rounded-lg font-sans text-sm hover:bg-[#6B3410] transition-colors">
                      Download Full Paper
                    </button>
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