import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Info, Star, Calendar } from 'lucide-react';

const Hero = ({ movie }) => {
  if (!movie) return null;
  const backdropUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;

  return (
    <div className="relative w-full h-[75vh] sm:h-[85vh] md:h-[95vh] flex items-center">
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="w-full h-full bg-cover bg-top scale-105"
          style={{ backgroundImage: `url(${backdropUrl})` }}
        />
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-cinematic-black via-cinematic-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-cinematic-black via-cinematic-black/80 to-transparent w-full md:w-3/4" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24">
        <div className="max-w-3xl">
          
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4 sm:mb-6 text-xs sm:text-sm font-medium">
            <span className="flex items-center text-cinematic-gold bg-cinematic-gold/10 px-3 py-1.5 rounded-full border border-cinematic-gold/20 backdrop-blur-md">
              <Star className="w-4 h-4 mr-1.5 fill-current" />
              {movie.vote_average?.toFixed(1)} Rating
            </span>
            <span className="flex items-center text-gray-300 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
              <Calendar className="w-4 h-4 mr-1.5" />
              {movie.release_date?.split('-')[0]}
            </span>
            <span className="text-cinematic-gold font-bold uppercase tracking-widest text-xs border border-cinematic-gold px-2 py-1 rounded backdrop-blur-md">
              4K Ultra HD
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tight drop-shadow-[0_0_30px_rgba(0,0,0,0.8)] leading-tight">
            {movie.title}
          </h1>

          <p className="text-gray-300 text-base sm:text-lg md:text-xl mb-10 line-clamp-3 md:line-clamp-4 leading-relaxed font-light drop-shadow-lg max-w-2xl">
            {movie.overview}
          </p>
          
          <div className="flex flex-wrap gap-4 sm:gap-6">
            <Link 
              to={`/movie/${movie.id}`} 
              className="group flex items-center gap-3 bg-cinematic-gold text-cinematic-black font-bold px-8 py-4 rounded-full hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(255,255,255,0.6)] hover:-translate-y-1"
            >
              <Play className="w-6 h-6 fill-current transition-transform duration-300 group-hover:scale-110" /> 
              <span className="text-base sm:text-lg">Watch Trailer</span>
            </Link>
            <Link 
              to={`/movie/${movie.id}`} 
              className="group flex items-center gap-3 bg-white/10 backdrop-blur-md text-white font-bold px-8 py-4 rounded-full hover:bg-white/20 transition-all duration-300 border border-white/10 hover:border-white/30 hover:-translate-y-1"
            >
              <Info className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" /> 
              <span className="text-base sm:text-lg">More Info</span>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;