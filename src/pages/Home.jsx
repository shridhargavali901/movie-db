import React, { useEffect } from 'react';
import useMovieStore from '../store/useMovieStore';
import MovieCard from '../components/MovieCard';
import Hero from '../components/Hero';

const Home = () => {
  const { trendingMovies, searchResults, isSearching, isLoading, error, fetchTrendingMovies, genres, fetchGenres, fetchMoviesByGenre, activeGenre, showGenres } = useMovieStore();

  useEffect(() => {
    fetchGenres();
    if (!isSearching && !activeGenre) fetchTrendingMovies();
  }, [fetchTrendingMovies, isSearching, activeGenre, fetchGenres]);

  if (isLoading) return <div className="flex justify-center items-center h-[80vh] text-cinematic-gold text-2xl font-semibold animate-pulse">Loading Cinematic Magic... 🎬</div>;
  if (error) return <div className="flex justify-center items-center h-[80vh] text-red-500 text-xl">Error: {error}</div>;

  const moviesToDisplay = isSearching ? searchResults : trendingMovies;
  const showHero = !isSearching && !activeGenre && moviesToDisplay.length > 0;
  const gridMovies = showHero ? moviesToDisplay.slice(1, 17) : moviesToDisplay;

  return (
    <div className="bg-cinematic-black">
      {showHero && <Hero movie={moviesToDisplay[0]} />}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 border-l-4 border-cinematic-gold pl-4">
          <h2 className="text-3xl font-bold text-white tracking-wide">{isSearching ? "Search Results" : activeGenre ? `${activeGenre.name} Movies` : "Trending Today"}</h2>
          <p className="text-gray-400 mt-1">{isSearching ? "Found for you" : "Discover the best right now"}</p>
        </div>
        {showGenres && !isSearching && (
          <div id="genres-section" className="flex gap-3 overflow-x-auto pb-4 mb-8 no-scrollbar">
            <button onClick={() => fetchTrendingMovies()} className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap border ${!activeGenre ? 'bg-cinematic-gold text-cinematic-black border-cinematic-gold' : 'bg-white/5 text-gray-300 border-white/10'}`}>All Trending</button>
            {genres.map((genre) => (
              <button key={genre.id} onClick={() => fetchMoviesByGenre(genre.id, genre.name)} className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap border ${activeGenre?.id === genre.id ? 'bg-cinematic-gold text-cinematic-black border-cinematic-gold' : 'bg-white/5 text-gray-300 border-white/10'}`}>{genre.name}</button>
            ))}
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {gridMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      </div>
    </div>
  );
};

export default Home;