import { create } from 'zustand';
import { tmdbApi } from '../api/tmdb';

const useMovieStore = create((set) => ({
  trendingMovies: [],
  selectedMovie: null,
  searchResults: [],
  genres: [],          
  activeGenre: null,   
  isSearching: false,
  isLoading: false,
  error: null,
  showGenres: false,

  setShowGenres: (status) => set({ showGenres: status }),

  fetchTrendingMovies: async () => {
    set({ isLoading: true, error: null, isSearching: false, activeGenre: null, showGenres: false });
    try {
      const response = await tmdbApi.get('/trending/movie/day');
      set({ trendingMovies: response.data.results, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  fetchMovieDetails: async (id) => {
    set({ isLoading: true, error: null, selectedMovie: null });
    try {
      const response = await tmdbApi.get(`/movie/${id}`, {
        params: { append_to_response: 'videos,credits' }
      });
      set({ selectedMovie: response.data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  searchMovies: async (query) => {
    if (!query) {
      set({ searchResults: [], isSearching: false });
      return;
    }
    set({ isLoading: true, error: null, isSearching: true, activeGenre: null, showGenres: false });
    try {
      const response = await tmdbApi.get('/search/movie', {
        params: { query: query }
      });
      set({ searchResults: response.data.results, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  clearSearch: () => set({ searchResults: [], isSearching: false }),

  fetchGenres: async () => {
    try {
      const response = await tmdbApi.get('/genre/movie/list');
      set({ genres: response.data.genres });
    } catch (error) {
      console.error(error);
    }
  },

  fetchMoviesByGenre: async (genreId, genreName) => {
    set({ isLoading: true, error: null, isSearching: false, activeGenre: { id: genreId, name: genreName } });
    try {
      const response = await tmdbApi.get('/discover/movie', {
        params: { with_genres: genreId }
      });
      set({ trendingMovies: response.data.results, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  }
}));

export default useMovieStore;