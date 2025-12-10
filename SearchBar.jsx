import { Search, X } from 'lucide-react';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
    return (
        <div className="relative group w-full max-w-xl mx-auto mb-12 transform hover:scale-105 transition-all duration-300">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none z-10">
                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-brand-accent transition-colors duration-300" />
            </div>
            <input
                type="text"
                className="w-full py-4 pl-14 pr-12 rounded-full text-lg bg-white border border-gray-200 text-gray-800 placeholder-gray-400 shadow-lg hover:shadow-xl focus:shadow-brand-accent/30 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all duration-300"
                placeholder="Search for courses, topics, or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            {searchTerm && (
                <button
                    onClick={() => setSearchTerm('')}
                    className="absolute inset-y-0 right-4 flex items-center text-gray-400 hover:text-brand-accent transition-colors px-4"
                >
                    <X className="h-5 w-5" />
                </button>
            )}
        </div>
    );
};

export default SearchBar;
