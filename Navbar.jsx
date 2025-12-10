import { Terminal, Menu, X, User, LogIn } from 'lucide-react';
import { useState } from 'react';

const Navbar = ({ user, onOpenAuth, onLogout }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-muted/10">
            <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <div className="p-2 bg-brand-accent text-white rounded-lg shadow-md group-hover:shadow-brand-accent/40 transition-all duration-300">
                            <Terminal size={20} />
                        </div>
                        <span className="text-lg font-bold text-gray-900 tracking-tight">Course Finder</span>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#home" className="text-sm font-medium text-gray-600 hover:text-brand-accent transition-colors scroll-smooth">Home</a>
                        <a href="#courses" className="text-sm font-medium text-gray-600 hover:text-brand-accent transition-colors scroll-smooth">Courses</a>
                        <a href="#mentors" className="text-sm font-medium text-gray-600 hover:text-brand-accent transition-colors scroll-smooth">Mentors</a>

                        <div className="h-6 w-px bg-gray-200 mx-2"></div>

                        {user ? (
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-semibold text-gray-700">Hi, {user.name}</span>
                                <button
                                    onClick={onLogout}
                                    className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:text-red-500 hover:border-red-200 transition-colors"
                                >
                                    Log Out
                                </button>
                                <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
                            </div>
                        ) : (
                            <>
                                <button
                                    onClick={() => onOpenAuth('login')}
                                    className="text-sm font-semibold text-gray-700 hover:text-brand-accent flex items-center gap-2 transition-colors"
                                >
                                    <LogIn size={18} />
                                    Log In
                                </button>
                                <button
                                    onClick={() => onOpenAuth('signup')}
                                    className="px-5 py-2.5 bg-brand-accent text-white text-sm font-semibold rounded-full hover:bg-blue-600 shadow-lg shadow-brand-accent/30 hover:shadow-brand-accent/40 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2"
                                >
                                    <User size={18} />
                                    Sign Up
                                </button>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-b border-gray-100 animate-fade-in-up">
                    <div className="px-6 py-4 flex flex-col gap-4">
                        <a href="#home" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-gray-700 hover:text-brand-accent py-2 border-b border-gray-50">Home</a>
                        <a href="#courses" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-gray-700 hover:text-brand-accent py-2 border-b border-gray-50">Courses</a>
                        <a href="#mentors" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-gray-700 hover:text-brand-accent py-2 border-b border-gray-50">Mentors</a>
                        <div className="flex flex-col gap-3 mt-2">
                            {user ? (
                                <button
                                    onClick={onLogout}
                                    className="w-full py-3 text-red-500 font-semibold bg-red-50 rounded-xl hover:bg-red-100 transition-colors"
                                >
                                    Log Out ({user.name})
                                </button>
                            ) : (
                                <>
                                    <button
                                        onClick={() => { onOpenAuth('login'); setIsMenuOpen(false); }}
                                        className="w-full py-3 text-brand-accent font-semibold bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
                                    >
                                        Log In
                                    </button>
                                    <button
                                        onClick={() => { onOpenAuth('signup'); setIsMenuOpen(false); }}
                                        className="w-full py-3 bg-brand-accent text-white font-semibold rounded-xl shadow-lg shadow-brand-accent/20"
                                    >
                                        Sign Up
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
