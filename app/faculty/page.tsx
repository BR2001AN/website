// app/faculty/page.tsx
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { FacultyCard } from '@/components/facultycard';
import { useState, useMemo, useEffect } from 'react';
import { Search, X, Users, Award, Quote, Filter } from 'lucide-react';

// Mock faculty data with Japanese wisdom quotes in kanji with English translations
const facultyData = [
  {
    id: 1,
    name: '田中 賢二',
    englishName: 'Dr. Kenji Tanaka',
    role: '文化研究部長',
    englishRole: 'Head of Cultural Studies',
    bio: '京都大学日本学研究科元教授。伝統芸術と哲学において25年の教育経験を持つ。',
    englishBio: 'Former professor of Japanese Studies at Kyoto University with 25 years of teaching experience in traditional arts and philosophy.',
    image: '/image1.webp',
    quote: '柳に雪折れ無し',
    englishQuote: 'The bamboo that bends is stronger than the oak that resists.',
    philosophy: '心が止水のように静かな時、真の学びが起こる。歪みなく智慧を映し出すのだ。',
    englishPhilosophy: 'True learning occurs when the mind is as calm as still water, reflecting wisdom without distortion.',
    specialties: ['茶道', '禅哲学', '日本美学', '文化史'],
    englishSpecialties: ['Tea Ceremony', 'Zen Philosophy', 'Japanese Aesthetics', 'Cultural History'],
    fullBio: '田中博士は伝統的な日本芸術の保存と教育に生涯を捧げてきた。そのアプローチは厳格な学術研究と茶道や禅の実践的な深い経験を組み合わせている。'
  },
  {
    id: 2,
    name: '中村 由紀',
    englishName: 'Dr. Yuki Nakamura',
    role: '伝統芸術師範',
    englishRole: 'Master of Traditional Arts',
    bio: '五代続く茶道家系の生花エキスパート。花卉芸術において人間国宝に認定。',
    englishBio: 'Fifth-generation tea master and ikebana expert, recognized as a Living National Treasure in floral arts.',
    image: '/image1.webp',
    quote: '花を生けることは魂を整えること',
    englishQuote: 'In the arrangement of flowers, one arranges the soul.',
    philosophy: 'どの教育の瞬間も、教室でも人生でも、美と調和を創造する機会である。',
    englishPhilosophy: 'Every teaching moment is an opportunity to create beauty and harmony, both in the classroom and in life.',
    specialties: ['生け花', '茶道', '書道', '侘寂'],
    englishSpecialties: ['Ikebana', 'Tea Ceremony', 'Calligraphy', 'Wabi-Sabi'],
    fullBio: '幼少期から家伝の伝統で訓練され、中村博士は何世紀にもわたる芸術的知恵を現代の学習者にもたらす。その教育は芸術的実践と個人の成長とのつながりを強調する。'
  },
  {
    id: 3,
    name: '佐藤 博',
    englishName: 'Prof. Hiroshi Sato',
    role: 'マインドフルネス研究部長',
    englishRole: 'Director of Mindfulness Studies',
    bio: '禅僧であり研究者。伝統的な瞑想実践と現代心理学を統合。',
    englishBio: 'Zen priest and researcher integrating traditional meditation practices with contemporary psychology.',
    image: '/image2.webp',
    quote: '障害こそが道である',
    englishQuote: 'The obstacle is the path.',
    philosophy: '教育は知識だけでなく、各瞬間における存在と気づきを育むべきである。',
    englishPhilosophy: 'Education should cultivate not just knowledge, but presence and awareness in each moment.',
    specialties: ['座禅', 'マインドフルネス', '心理学', 'ストレス軽減'],
    englishSpecialties: ['Zen Meditation', 'Mindfulness', 'Psychology', 'Stress Reduction'],
    fullBio: '30年にわたる僧院での訓練と学術研究により、佐藤教授は古代の禅の知恵とマインドフルネスおよび精神的ウェルビーイングに関する現代の科学的理解を橋渡しする。'
  },
  {
    id: 4,
    name: '渡辺 恵美子',
    englishName: 'Emiko Watanabe',
    role: '学生体験部長',
    englishRole: 'Head of Student Experience',
    bio: '日本のおもてなしの原則に根ざした支援的な学習環境の構築に専念。',
    englishBio: 'Dedicated to creating supportive learning environments rooted in Japanese hospitality principles.',
    image: '/image3.webp',
    quote: '最高の教育は心から生まれる',
    englishQuote: 'The best teaching comes from the heart, not just the mind.',
    philosophy: 'どの生徒も独自の時期と方法で咲く唯一無二の花である。',
    englishPhilosophy: 'Every student is a unique flower that blooms in their own time and way.',
    specialties: ['教育設計', '学生支援', 'おもてなし', 'コミュニティ構築'],
    englishSpecialties: ['Educational Design', 'Student Support', 'Omotenashi', 'Community Building'],
    fullBio: '恵美子は日本のおもてなし（無償のホスピタリティ）の概念を教育に取り入れ、すべての生徒が見られ、聞かれ、評価されていると感じる学習環境を作り出す。'
  },
  {
    id: 5,
    name: '小林 正人',
    englishName: 'Dr. Masato Kobayashi',
    role: '伝統建築教授',
    englishRole: 'Traditional Architecture Professor',
    bio: '伝統的な日本建築からの持続可能なデザイン原則を専門とする建築家兼学者。',
    englishBio: 'Architect and scholar specializing in sustainable design principles from traditional Japanese architecture.',
    image: '/image4.webp',
    quote: '大地は先祖から受け継ぐのではなく、子供から借りているのだ',
    englishQuote: 'We do not inherit the earth from our ancestors; we borrow it from our children.',
    philosophy: '優れたデザインは、優れた教育と同様に、人々が自然にそして真に成長できる空間を作り出す。',
    englishPhilosophy: 'Good design, like good teaching, creates spaces where people can grow naturally and authentically.',
    specialties: ['持続可能建築', '伝統デザイン', '環境研究', '木工'],
    englishSpecialties: ['Sustainable Architecture', 'Traditional Design', 'Environmental Studies', 'Carpentry'],
    fullBio: '小林博士は数多くの史跡の修復に携わりながら、伝統的な日本の建築の知恵の現代的応用を開発してきた。'
  },
  {
    id: 6,
    name: '山本 明',
    englishName: 'Prof. Akari Yamamoto',
    role: '文学と詩の専門家',
    englishRole: 'Literature and Poetry Specialist',
    bio: '古典日本文学と俳句の著名な学者。',
    englishBio: 'Renowned scholar of classical Japanese literature and haiku poetry.',
    image: '/image4.webp',
    quote: '完璧な俳句は露の如し - 小さく、完全で、全世界を映す',
    englishQuote: 'The perfect haiku is like a dewdrop - small, complete, and reflecting the entire world.',
    philosophy: '偉大な教育は、偉大な詩のように、少ない言葉で多くを語り、生徒自身の発見のための余地を残す。',
    englishPhilosophy: 'Great teaching, like great poetry, says much with few words, leaving space for the student\'s own discovery.',
    specialties: ['俳句', '古典文学', '詩歌', '季節感'],
    englishSpecialties: ['Haiku', 'Classical Literature', 'Poetry', 'Seasonal Awareness'],
    fullBio: '山本教授の研究は、古典日本文学が現代の読者に自然、季節、そして人生の過ぎゆく瞬間に対するより深い気づきを発達させるのにどのように役立つかを探求する。'
  }
];

const specialties = ['すべて', '茶道', '禅哲学', '生け花', '書道', '瞑想', '建築', '文学', '持続可能性'];
const englishSpecialties = ['All', 'Tea Ceremony', 'Zen Philosophy', 'Ikebana', 'Calligraphy', 'Meditation', 'Architecture', 'Literature', 'Sustainability'];

export default function FacultyPage() {
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>(['すべて']);
  const [selectedFaculty, setSelectedFaculty] = useState<typeof facultyData[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isClient, setIsClient] = useState(false);
  const [showEnglish, setShowEnglish] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
  }, []);

  const filteredFaculty = useMemo(() => {
    let filtered = facultyData.filter(faculty => 
      selectedSpecialties.includes('すべて') || 
      faculty.specialties.some(specialty => selectedSpecialties.includes(specialty)) ||
      faculty.englishSpecialties.some(specialty => 
        englishSpecialties[specialties.indexOf(selectedSpecialties[0])] === specialty
      )
    );

    if (searchQuery) {
      filtered = filtered.filter(faculty =>
        faculty.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faculty.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faculty.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faculty.englishRole.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faculty.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faculty.englishBio.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faculty.specialties.some(specialty => 
          specialty.toLowerCase().includes(searchQuery.toLowerCase())
        ) ||
        faculty.englishSpecialties.some(specialty => 
          specialty.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }

    return filtered;
  }, [selectedSpecialties, searchQuery]);

  const clearSearch = () => setSearchQuery('');
  const clearFilters = () => {
    setSelectedSpecialties(['すべて']);
    setSearchQuery('');
  };

  const hasActiveFilters = selectedSpecialties.length > 0 && !(selectedSpecialties.length === 1 && selectedSpecialties[0] === 'すべて');
  const hasSearch = searchQuery.length > 0;

  if (!isClient) {
    return (
      <div className="min-h-screen bg-[#FAFAF7] pt-20 pb-12">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="font-serif text-3xl md:text-4xl text-[#2F4F4F] mb-4 font-light">
              師匠との出会い
            </h1>
            <p className="font-sans text-base text-[#696969] max-w-2xl mx-auto leading-relaxed">
              Meet our esteemed faculty - masters and guides who bring centuries of Japanese wisdom to your learning journey.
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
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <motion.h1 
            className="font-serif text-3xl md:text-4xl text-[#2F4F4F] mb-4 font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            師匠との出会い
          </motion.h1>
          <motion.p 
            className="font-sans text-base text-[#696969] max-w-2xl mx-auto leading-relaxed mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {showEnglish 
              ? 'Meet our esteemed faculty - masters and guides who bring centuries of Japanese wisdom to your learning journey.'
              : '由緒ある師匠との出会い - 何世紀にもわたる日本の知恵を学びの旅にもたらす達人と指導者たち'
            }
          </motion.p>
          
          {/* Language Toggle */}
          <motion.button
            onClick={() => setShowEnglish(!showEnglish)}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#8B4513] text-[#8B4513] rounded-full font-sans text-sm hover:bg-[#8B4513] hover:text-white transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {showEnglish ? '日本語' : 'English'}
          </motion.button>
        </motion.section>

        {/* Search and Filters */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-2xl">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#696969] h-4 w-4" />
              <input
                type="text"
                placeholder={showEnglish ? "Search faculty, specialties, or wisdom..." : "師匠、専門分野、または知恵を検索..."}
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

            {/* Specialty Filter */}
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-[#696969]" />
              <div className="flex flex-wrap gap-2">
                {(showEnglish ? englishSpecialties : specialties).map((specialty, index) => (
                  <motion.button
                    key={specialty}
                    onClick={() => {
                      const japaneseSpecialty = showEnglish ? specialties[index] : specialty;
                      if (japaneseSpecialty === 'すべて') {
                        setSelectedSpecialties(['すべて']);
                      } else {
                        setSelectedSpecialties(prev => 
                          prev.includes('すべて') 
                            ? [japaneseSpecialty]
                            : prev.includes(japaneseSpecialty)
                              ? prev.filter(s => s !== japaneseSpecialty)
                              : [...prev, japaneseSpecialty]
                        );
                      }
                    }}
                    className={`px-3 py-1.5 rounded-full font-sans text-xs transition-colors ${
                      selectedSpecialties.includes(showEnglish ? specialties[index] : specialty)
                        ? 'bg-[#8B4513] text-white'
                        : 'bg-white text-[#696969] border border-[#E8E8E8] hover:border-[#8B4513]'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {specialty}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Active Filters Display */}
          {(hasActiveFilters || hasSearch) && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap items-center gap-2 mt-3"
            >
              <span className="font-sans text-xs text-[#696969]">
                {showEnglish ? 'Active filters:' : 'アクティブなフィルター:'}
              </span>
              
              {hasSearch && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="inline-flex items-center gap-1 bg-[#8B4513] text-white px-2 py-1 rounded-full text-xs font-sans"
                >
                  {showEnglish ? 'Search:' : '検索:'} &quot;{searchQuery}&quot;
                  <button onClick={clearSearch} className="hover:text-white/80">
                    <X className="h-2.5 w-2.5" />
                  </button>
                </motion.span>
              )}
              
              {hasActiveFilters && selectedSpecialties.map(specialty => specialty !== 'すべて' && (
                <motion.span
                  key={specialty}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="inline-flex items-center gap-1 bg-[#8B4513] text-white px-2 py-1 rounded-full text-xs font-sans"
                >
                  {specialty}
                  <button 
                    onClick={() => setSelectedSpecialties(prev => prev.filter(s => s !== specialty))}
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
                {showEnglish ? 'Clear all' : 'すべてクリア'}
              </button>
            </motion.div>
          )}
        </motion.section>

        {/* Results Header */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mb-6"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h2 className="font-serif text-xl text-[#2F4F4F] mb-1 font-light">
                {filteredFaculty.length} {showEnglish 
                  ? (filteredFaculty.length === 1 ? 'Sensei' : 'Sensei') 
                  : (filteredFaculty.length === 1 ? '名師匠' : '名師匠')} {showEnglish ? 'Available' : '在籍'}
              </h2>
              <p className="font-sans text-xs text-[#696969]">
                {hasActiveFilters || hasSearch 
                  ? (showEnglish ? 'Filtered results based on your selection' : '選択に基づくフィルター結果')
                  : (showEnglish ? 'All our esteemed faculty members' : '由緒ある師匠方全員')
                }
              </p>
            </div>
            
            {/* Quick Stats */}
            <div className="flex items-center gap-4 text-xs text-[#696969] font-sans">
              <div className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                <span>{facultyData.length} {showEnglish ? 'masters' : '名師'}</span>
              </div>
              <div className="flex items-center gap-1">
                <Award className="h-3.5 w-3.5" />
                <span>{showEnglish ? 'Centuries of combined wisdom' : '何世紀にもわたる知恵'}</span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Faculty Grid */}
        <AnimatePresence mode="wait">
          <motion.section
            key={filteredFaculty.length + searchQuery + selectedSpecialties.join()}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredFaculty.map((faculty) => (
              <FacultyCard
                key={faculty.id}
                faculty={faculty}
                showEnglish={showEnglish}
                onOpen={() => setSelectedFaculty(faculty)}
              />
            ))}
          </motion.section>
        </AnimatePresence>

        {/* Empty State */}
        {filteredFaculty.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="max-w-md mx-auto">
              <div className="w-12 h-12 bg-[#E8E8E8] rounded-full flex items-center justify-center mx-auto mb-3">
                <Search className="h-6 w-6 text-[#696969]" />
              </div>
              <h3 className="font-serif text-lg text-[#2F4F4F] mb-2">
                {showEnglish ? 'No sensei found' : '師匠が見つかりません'}
              </h3>
              <p className="font-sans text-sm text-[#696969] mb-4">
                {hasActiveFilters || hasSearch 
                  ? (showEnglish ? 'Try adjusting your search terms or filters' : '検索語句やフィルターを調整してみてください')
                  : (showEnglish ? 'Our faculty are masters in their respective traditions' : '師匠方はそれぞれの伝統における達人です')
                }
              </p>
              {(hasActiveFilters || hasSearch) && (
                <button
                  onClick={clearFilters}
                  className="bg-[#8B4513] text-white px-4 py-2 rounded-lg font-sans text-sm hover:bg-[#6B3410] transition-colors"
                >
                  {showEnglish ? 'Show all sensei' : 'すべての師匠を表示'}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Faculty Modal */}
      <AnimatePresence>
        {selectedFaculty && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedFaculty(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-sm border border-[#E8E8E8]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="font-serif text-2xl text-[#2F4F4F] mb-1 font-light">
                      {showEnglish ? selectedFaculty.englishName : selectedFaculty.name}
                    </h2>
                    <p className="font-sans text-sm text-[#8B4513] font-medium">
                      {showEnglish ? selectedFaculty.englishRole : selectedFaculty.role}
                    </p>
                  </div>
                  <motion.button
                    onClick={() => setSelectedFaculty(null)}
                    className="text-[#696969] hover:text-[#2F4F4F] transition-colors p-1.5 hover:bg-[#F5F5F5] rounded-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                </div>

                <div className="space-y-4">
                  {/* Quote */}
                  <div className="bg-[#FAFAF7] rounded-lg p-4 border border-[#E8E8E8]">
                    <div className="flex items-center gap-2 mb-2">
                      <Quote className="h-4 w-4 text-[#8B4513]" />
                      <span className="font-sans text-sm text-[#2F4F4F] font-medium">
                        {showEnglish ? 'Wisdom' : '知恵'}
                      </span>
                    </div>
                    <p className="font-serif text-base text-[#696969] italic leading-relaxed mb-2">
                      &quot;{showEnglish ? selectedFaculty.englishQuote : selectedFaculty.quote}&quot;
                    </p>
                    {showEnglish && (
                      <p className="font-sans text-xs text-[#696969] text-right">
                        {selectedFaculty.quote}
                      </p>
                    )}
                  </div>

                  {/* Bio */}
                  <div>
                    <h3 className="font-serif text-lg text-[#2F4F4F] mb-2 font-light">
                      {showEnglish ? 'About' : '経歴'}
                    </h3>
                    <p className="font-sans text-sm text-[#696969] leading-relaxed">
                      {showEnglish ? selectedFaculty.englishBio : selectedFaculty.bio}
                    </p>
                  </div>

                  {/* Philosophy */}
                  <div>
                    <h3 className="font-serif text-lg text-[#2F4F4F] mb-2 font-light">
                      {showEnglish ? 'Teaching Philosophy' : '教育理念'}
                    </h3>
                    <p className="font-sans text-sm text-[#696969] leading-relaxed">
                      {showEnglish ? selectedFaculty.englishPhilosophy : selectedFaculty.philosophy}
                    </p>
                  </div>

                  {/* Specialties */}
                  <div>
                    <h3 className="font-serif text-lg text-[#2F4F4F] mb-2 font-light">
                      {showEnglish ? 'Areas of Expertise' : '専門分野'}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {(showEnglish ? selectedFaculty.englishSpecialties : selectedFaculty.specialties).map((specialty) => (
                        <span
                          key={specialty}
                          className="font-sans text-xs text-[#8B4513] bg-[#8B4513]/10 px-3 py-1.5 rounded-full"
                        >
                          {specialty}
                        </span>
                      ))}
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