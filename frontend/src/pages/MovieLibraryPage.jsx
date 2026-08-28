import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { moviesAPI } from '../services/api';
import MovieCard from '../components/MovieCard';
import { MovieCardSkeleton } from '../components/Skeleton';
import { FiSearch, FiFilter, FiX, FiGrid, FiList, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const GENRES = ['All', 'Action', 'Adventure', 'Comedy', 'Crime', 'Drama', 'History', 'Sci-Fi', 'Thriller', 'Fantasy'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'title', label: 'A–Z' },
];

export default function MovieLibraryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [filterOpen, setFilterOpen] = useState(false);

  const search = searchParams.get('search') || '';
  const genre = searchParams.get('genre') || 'All';
  const sort = searchParams.get('sort') || 'newest';
  const page = parseInt(searchParams.get('page') || '1');

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 20, sort };
      if (search) params.search = search;
      if (genre && genre !== 'All') params.genre = genre;
      const { data } = await moviesAPI.getAll(params);
      setMovies(data.movies);
      setTotal(data.total);
      setPages(data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [search, genre, sort, page]);

  useEffect(() => { fetchMovies(); }, [fetchMovies]);

  const setParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value); else next.delete(key);
    if (key !== 'page') next.set('page', '1');
    setSearchParams(next);
  };

  const [localSearch, setLocalSearch] = useState(search);
  const handleSearch = (e) => {
    e.preventDefault();
    setParam('search', localSearch);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black text-white">
              Movie Library
              {genre !== 'All' && <span className="text-gradient ml-2">— {genre}</span>}
            </h1>
            <p className="text-[#8892b0] text-sm mt-1">
              {loading ? 'Loading...' : `${total} movies found`}
              {search && <span className="ml-1">for "<span className="text-[#FF3C4E]">{search}</span>"</span>}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className={`btn-ghost text-sm py-1.5 px-3 flex items-center gap-2 ${filterOpen ? 'border-[#FF3C4E] text-[#FF3C4E]' : ''}`}
            >
              <FiFilter size={14} />
              Filters
            </button>
            <select
              value={sort}
              onChange={e => setParam('sort', e.target.value)}
              className="bg-[#1e2140] border border-[#2a2d4a] text-[#ccd6f6] rounded-lg px-3 py-1.5 text-sm outline-none focus:border-[#FF3C4E] cursor-pointer"
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="relative mb-6">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8892b0]" size={18} />
          <input
            id="movie-search-input"
            value={localSearch}
            onChange={e => setLocalSearch(e.target.value)}
            placeholder="Search movies by title..."
            className="w-full bg-[#1e2140] border border-[#2a2d4a] rounded-xl pl-11 pr-12 py-3 text-white placeholder:text-[#8892b0] outline-none focus:border-[#FF3C4E] transition-colors text-sm"
          />
          {localSearch && (
            <button type="button" onClick={() => { setLocalSearch(''); setParam('search', ''); }} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8892b0] hover:text-white">
              <FiX size={16} />
            </button>
          )}
        </form>

        {/* Genre Filter Panel */}
        <AnimatePresence>
          {filterOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-6"
            >
              <div className="card p-4">
                <p className="text-xs text-[#8892b0] uppercase tracking-wider mb-3 font-semibold">Genre</p>
                <div className="flex flex-wrap gap-2">
                  {GENRES.map(g => (
                    <button
                      key={g}
                      id={`genre-filter-${g.toLowerCase()}`}
                      onClick={() => setParam('genre', g === 'All' ? '' : g)}
                      className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                        genre === g || (g === 'All' && genre === 'All')
                          ? 'gradient-primary text-white shadow-lg shadow-primary/20'
                          : 'bg-[#2a2d4a] text-[#8892b0] hover:text-white hover:bg-[#3a3d5a]'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>

                {(search || (genre && genre !== 'All')) && (
                  <div className="mt-3 pt-3 border-t border-[#2a2d4a] flex items-center gap-2 flex-wrap">
                    <span className="text-xs text-[#8892b0]">Active:</span>
                    {genre && genre !== 'All' && (
                      <span className="badge bg-[#FF3C4E]/20 text-[#FF3C4E] border border-[#FF3C4E]/30 cursor-pointer" onClick={() => setParam('genre', '')}>
                        {genre} <FiX size={10} className="inline ml-1" />
                      </span>
                    )}
                    {search && (
                      <span className="badge bg-[#FF3C4E]/20 text-[#FF3C4E] border border-[#FF3C4E]/30 cursor-pointer" onClick={() => { setLocalSearch(''); setParam('search', ''); }}>
                        "{search}" <FiX size={10} className="inline ml-1" />
                      </span>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Movie Grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array(20).fill(0).map((_, i) => <MovieCardSkeleton key={i} />)}
          </div>
        ) : movies.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🎬</div>
            <h3 className="text-xl font-bold text-white mb-2">No movies found</h3>
            <p className="text-[#8892b0]">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {movies.map((m, i) => <MovieCard key={m._id} movie={m} index={i} />)}
          </div>
        )}

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10">
            <button
              onClick={() => setParam('page', String(page - 1))}
              disabled={page === 1}
              className="btn-ghost py-2 px-3 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <FiChevronLeft size={16} />
            </button>
            {Array.from({ length: pages }, (_, i) => i + 1).filter(p => Math.abs(p - page) <= 2).map(p => (
              <button
                key={p}
                onClick={() => setParam('page', String(p))}
                className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${
                  p === page ? 'gradient-primary text-white' : 'bg-[#1e2140] text-[#8892b0] hover:text-white'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setParam('page', String(page + 1))}
              disabled={page === pages}
              className="btn-ghost py-2 px-3 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <FiChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
