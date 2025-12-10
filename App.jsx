import { useState } from 'react';
import QuoteWidget from './components/QuoteWidget';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import CourseCard from './components/CourseCard';
import { courses as coursesData } from './data/courses';
import { Terminal } from 'lucide-react';

import AuthModal from './components/AuthModal';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Auth State
  const [user, setUser] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  const categories = ['All', ...new Set(coursesData.map(c => c.category))];

  const filteredCourses = coursesData.filter(course => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = course.title.toLowerCase().includes(term) ||
      course.category.toLowerCase().includes(term); // Filter by name or category
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleOpenAuth = (mode) => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-brand-dark pb-20 relative font-sans text-brand-text">
      <Navbar
        user={user}
        onOpenAuth={handleOpenAuth}
        onLogout={handleLogout}
      />

      <AuthModal
        key={isAuthModalOpen ? 'open' : 'closed'}
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authMode}
        onLogin={handleLogin}
      />

      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-blue-50 to-transparent pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-3xl pointer-events-none translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-12 relative z-10 mt-20">

        {/* Header Section */}
        <div id="home" className="flex flex-col items-center justify-center text-center mb-16 animate-fade-in-up scroll-mt-28">
          <div className="flex items-center gap-3 mb-6 justify-center">
            <div className="p-3 bg-brand-accent text-white rounded-xl shadow-lg shadow-brand-accent/30 animate-pulse">
              <Terminal size={24} />
            </div>
            <span className="text-xl font-bold text-brand-accent tracking-wide uppercase">Course Finder</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight text-gray-900">
            Unlock Your Potential. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-blue-400">Learn Without Limits.</span>
          </h1>
          <p className="text-lg text-brand-muted max-w-2xl leading-relaxed mx-auto">
            Explore a curated collection of top-tier courses designed to elevate your career.
            Search, filter, and discover your next big opportunity.
          </p>
          <QuoteWidget />
        </div>

        {/* Search and Filters */}
        <div id="courses" className="flex flex-col items-center mb-16 w-full animate-fade-in-up scroll-mt-24" style={{ animationDelay: '0.1s' }}>
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {categories.map((cat, idx) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{ animationDelay: `${0.1 + idx * 0.05}s` }}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm animate-fade-in-up ${activeCategory === cat
                  ? 'bg-brand-accent text-white shadow-brand-accent/40 shadow-lg transform scale-105'
                  : 'bg-white text-brand-muted border border-gray-200 hover:border-brand-accent hover:text-brand-accent hover:shadow-md'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Grid */}
        <div className="mb-8 flex items-center justify-between border-b border-gray-200 pb-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-2xl font-bold flex items-center gap-2 text-gray-800">
            <div className="w-1.5 h-8 bg-brand-accent rounded-full"></div>
            Available Courses
          </h2>
          <span className="font-mono text-brand-muted bg-white px-3 py-1 rounded-full border border-gray-200 shadow-sm text-sm">
            {filteredCourses.length} results
          </span>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
            {filteredCourses.map((course, index) => (
              <div key={course.id} className="animate-fade-in-up" style={{ animationDelay: `${0.1 + index * 0.05}s` }}>
                <CourseCard course={course} />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center text-brand-muted bg-white border border-dashed border-gray-300 rounded-2xl shadow-sm animate-fade-in-up">
            <p className="text-xl font-medium text-gray-400">No courses match your search.</p>
            <button
              onClick={() => { setSearchTerm(''); setActiveCategory('All'); }}
              className="mt-4 text-brand-accent font-bold hover:underline underline-offset-4"
            >
              Clear all filters
            </button>
          </div>
        )}
        {/* Mentors Section */}
        <div id="mentors" className="py-24 text-center scroll-mt-24 border-t border-gray-200 mt-20">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Expert Mentors</h2>
            <div className="w-16 h-1.5 bg-brand-accent rounded-full mx-auto mb-4"></div>
            <p className="text-brand-muted max-w-2xl mx-auto text-lg">
              Learn from industry leaders who have walked the path before you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Johnson", role: "Senior React Developer", company: "TechCorp" },
              { name: "David Chen", role: "Product Designer", company: "Creative Studio" },
              { name: "Emily Davis", role: "Data Scientist", company: "DataFlow" }
            ].map((mentor, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 flex flex-col items-center hover:shadow-xl hover:border-brand-accent/30 transition-all duration-300 group cursor-pointer">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full mb-6 flex items-center justify-center text-3xl font-bold text-brand-accent group-hover:scale-110 transition-transform duration-300 border-4 border-white shadow-lg">
                  {mentor.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{mentor.name}</h3>
                <p className="text-brand-accent font-medium text-sm mb-3">{mentor.role}</p>
                <p className="text-brand-muted text-sm">at {mentor.company}</p>

                <button className="mt-6 px-6 py-2 rounded-full border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-all duration-300">
                  View Profile
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
