import React from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const posterUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
    : 'https://via.placeholder.com/500x750?text=No+Poster';

  return (
    <Link to={`/movie/${movie.id}`} className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-cinematic-gold transition-all duration-300">
      <img src={posterUrl} alt={movie.title} className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105" />
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-cinematic-black via-cinematic-black/80 to-transparent">
        <h3 className="text-white font-bold text-lg line-clamp-1">{movie.title}</h3>
        <div className="flex justify-between items-center mt-2">
          <span className="text-cinematic-gold text-sm font-medium">⭐ {movie.vote_average?.toFixed(1)}</span>
          <span className="text-gray-400 text-xs">{movie.release_date?.split('-')[0]}</span>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;