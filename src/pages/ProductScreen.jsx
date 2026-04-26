import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Clock, Calendar, Play } from 'lucide-react';
import useMovieStore from '../store/useMovieStore';

const ProductScreen = () => {
  const { id } = useParams();
  const { selectedMovie, isLoading, error, fetchMovieDetails } = useMovieStore();

  useEffect(() => {
    fetchMovieDetails(id);
    window.scrollTo(0, 0);
  }, [id, fetchMovieDetails]);

  if (isLoading || !selectedMovie) return <div className="flex justify-center items-center h-[80vh] text-cinematic-gold text-2xl animate-pulse">Loading Details... 🎬</div>;

  const backdropUrl = selectedMovie.backdrop_path ? `https://image.tmdb.org/t/p/original${selectedMovie.backdrop_path}` : '';
  const trailer = selectedMovie.videos?.results?.find(vid => vid.type === 'Trailer' && vid.site === 'YouTube');

  return (
    <div className="relative min-h-screen bg-cinematic-black pb-20">
      <div className="absolute inset-0 w-full h-[70vh] bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${backdropUrl})` }} />
      <div className="absolute inset-0 w-full h-[70vh] bg-gradient-to-t from-cinematic-black via-cinematic-black/60 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-8">
        <Link to="/" className="inline-flex items-center text-cinematic-gold hover:text-white mb-8"><ArrowLeft className="w-5 h-5 mr-2" /> Back</Link>
        <div className="flex flex-col md:flex-row gap-10">
          <img src={`https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}`} className="w-full md:w-1/4 rounded-xl border border-white/10 shadow-2xl" />
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{selectedMovie.title}</h1>
            <p className="text-xl text-gray-300 italic mb-6">{selectedMovie.tagline}</p>
            <div className="flex flex-wrap gap-4 mb-8">
              <span className="flex items-center text-cinematic-gold bg-cinematic-gold/10 px-3 py-1 rounded-full"><Star className="w-4 h-4 mr-1 fill-current" />{selectedMovie.vote_average.toFixed(1)}</span>
              <span className="flex items-center text-gray-300 bg-white/5 px-3 py-1 rounded-full"><Clock className="w-4 h-4 mr-1" />{selectedMovie.runtime}m</span>
              <span className="flex items-center text-gray-300 bg-white/5 px-3 py-1 rounded-full"><Calendar className="w-4 h-4 mr-1" />{selectedMovie.release_date}</span>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mb-8">{selectedMovie.overview}</p>
            {trailer && <a href={`https://www.youtube.com/watch?v=${trailer.key}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-cinematic-gold text-cinematic-black font-bold px-8 py-3 rounded-full hover:bg-white transition-all w-fit"><Play className="w-5 h-5 fill-current" /> Watch Trailer</a>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductScreen;