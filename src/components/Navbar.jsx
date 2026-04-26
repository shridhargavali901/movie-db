import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Clapperboard, Search, User } from 'lucide-react';
import useMovieStore from '../store/useMovieStore';

const Navbar = () => {
  const [searchInput, setSearchInput] = useState('');
  const navigate = useNavigate();
  const { searchMovies, clearSearch, fetchTrendingMovies, setShowGenres } = useMovieStore();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      searchMovies(searchInput);
      navigate('/');
    }
  };

  const handleTrendingClick = () => {
    clearSearch();
    setSearchInput('');
    fetchTrendingMovies();
    navigate('/');
  };

  const handleGenresClick = () => {
    clearSearch();
    setSearchInput('');
    setShowGenres(true);
    navigate('/');
    setTimeout(() => {
      document.getElementById('genres-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-cinematic-black/70 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" onClick={handleTrendingClick} className="flex items-center gap-2 text-cinematic-gold hover:text-white transition-colors duration-300">
            <Clapperboard className="w-8 h-8" />
            <span className="text-xl md:text-2xl font-bold tracking-widest uppercase hidden sm:block">Movie_DB</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <button onClick={handleTrendingClick} className="text-sm font-medium text-gray-300 hover:text-cinematic-gold transition-colors duration-300 cursor-pointer">Trending</button>
            <button onClick={handleGenresClick} className="text-sm font-medium text-gray-300 hover:text-cinematic-gold transition-colors duration-300 cursor-pointer">Genres</button>
          </div>
          <div className="flex items-center gap-4">
            <form onSubmit={handleSearch} className="relative flex items-center">
              <input 
                type="text" 
                placeholder="Search movies..." 
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="bg-white/10 border border-white/20 text-white text-sm rounded-full pl-10 pr-4 py-1.5 focus:outline-none focus:border-cinematic-gold transition-colors w-40 sm:w-64"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3" />
            </form>
            <button className="text-gray-300 hover:text-cinematic-gold transition-colors duration-300 cursor-pointer hidden sm:block">
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;