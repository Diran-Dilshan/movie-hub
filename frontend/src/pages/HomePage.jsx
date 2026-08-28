import { useState, useEffect } from 'react';
import { moviesAPI } from '../services/api';
import HeroSlider from '../components/HeroSlider';
import MovieBannerStrip from '../components/MovieBannerStrip';
import MovieCard from '../components/MovieCard';
import { MovieCardSkeleton, HeroSkeleton } from '../components/Skeleton';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiTrendingUp, FiStar, FiZap } from 'react-icons/fi';
import { motion } from 'framer-motion';

const GENRES = ['Action', 'Sci-Fi', 'Drama', 'Thriller', 'Comedy', 'Crime', 'Adventure'];

function MovieRow({ title, icon, movies, loading }) {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-5">
        <h2 className="section-title">
          {icon}
          {title}
        </h2>
        <Link to="/movies" className="text-sm text-[#FF3C4E] hover:text-[#ff6472] flex items-center gap-1 transition-colors font-medium">
          View All <FiArrowRight size={14} />
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {loading
          ? Array(6).fill(0).map((_, i) => <MovieCardSkeleton key={i} />)
          : movies.map((m, i) => <MovieCard key={m._id} movie={m} index={i} />)
        }
      </div>
    </section>
  );
}

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [trending, setTrending] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [genreMovies, setGenreMovies] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [featRes, trendRes, ratedRes] = await Promise.all([
          moviesAPI.getAll({ featured: true, limit: 10 }),
          moviesAPI.getAll({ trending: true, limit: 12 }),
          moviesAPI.getAll({ sort: 'rating', limit: 12 }),
        ]);

        const featuredMovies = (featRes.data.movies || []).filter(Boolean);
        const avatarAPI = featuredMovies.find((movie) => movie.title === 'Avatar: The Way of Water');

        const avatarFeature = {
          _id: avatarAPI?._id || 'avatar-featured-local',
          title: 'Avatar: The Way of Water',
          year: 2022,
          duration: '3h 12m',
          rating: 7.6,
          numReviews: 1120,
          plot: "Jake Sully lives with his newfound family on Pandora. Once a familiar threat returns, Jake must work with Neytiri and the Na'vi race to protect their home.",
          genres: ['Action', 'Adventure', 'Sci-Fi'],
          cast: [
            { name: 'Sam Worthington', character: 'Jake Sully' },
            { name: 'Zoe Saldaña', character: 'Neytiri' },
          ],
          director: 'James Cameron',
          language: 'English',
          quality: '4K',
          poster: avatarAPI?.poster || 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',
          backdrop: '/backdrops/avatar-way-of-water.jpg',
          streamUrl: avatarAPI?.streamUrl || 'https://www.youtube.com/watch?v=d9MyW72ELq0',
          downloadUrl: avatarAPI?.downloadUrl || '#',
          downloadFormats: avatarAPI?.downloadFormats || [],
          views: avatarAPI?.views || 93200,
          downloads: avatarAPI?.downloads || 28600,
          isTrending: false,
          isFeatured: true,
        };

        const orderedFeatured = [
          avatarFeature,
          ...featuredMovies.filter((movie) => movie.title !== 'Avatar: The Way of Water' && movie.title !== 'The Batman' && movie.title !== 'The Dark Knight')
        ].slice(0, 6);
        setFeatured(orderedFeatured);
        setTrending(trendRes.data.movies);
        setTopRated(ratedRes.data.movies);

        // Load genre rows
        const genreData = {};
        await Promise.all(
          GENRES.slice(0, 3).map(async (genre) => {
            const res = await moviesAPI.getAll({ genre, limit: 6 });
            genreData[genre] = res.data.movies;
          })
        );
        setGenreMovies(genreData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero — full bleed, main has pt-16 so hero starts just below the fixed navbar */}
      {loading ? <HeroSkeleton /> : <HeroSlider movies={featured} />}

      {/* ────────────────────────────────────────────────────────
         Animated movie ticker strip — between hero and content
         ──────────────────────────────────────────────────────── */}
      <MovieBannerStrip />

      {/* Genre Quick-Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap gap-2 mb-10">
          <Link to="/movies" className="btn-primary text-sm py-2 px-5">All Movies</Link>
          {GENRES.map((g) => (
            <Link
              key={g}
              to={`/movies?genre=${g}`}
              className="btn-ghost text-sm py-2 px-4"
            >
              {g}
            </Link>
          ))}
        </div>

        {/* Trending */}
        <MovieRow
          title="Trending Now"
          icon={<FiTrendingUp className="text-[#FF3C4E]" size={18} />}
          movies={trending}
          loading={loading}
        />

        {/* Top Rated */}
        <MovieRow
          title="Top Rated"
          icon={<FiStar className="text-yellow-400" size={18} />}
          movies={topRated}
          loading={loading}
        />

        {/* Genre Sections */}
        {!loading && Object.entries(genreMovies).map(([genre, movies]) =>
          movies.length > 0 && (
            <MovieRow
              key={genre}
              title={`${genre} Films`}
              icon={<FiZap className="text-[#C2375A]" size={18} />}
              movies={movies}
              loading={false}
            />
          )
        )}

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden my-12 p-8 sm:p-12 text-center"
          style={{ background: 'linear-gradient(135deg, #FF3C4E20 0%, #6B2D5E40 100%)' }}
        >
          <div className="absolute inset-0 glass pointer-events-none" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">
              Stream Without Limits 🎬
            </h2>
            <p className="text-[#8892b0] mb-6 max-w-md mx-auto">
              Access thousands of movies in 4K, download for offline viewing, and enjoy adaptive HLS streaming.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/register" className="btn-primary py-3 px-8 text-base">
                Get Started Free
              </Link>
              <Link to="/movies" className="btn-ghost py-3 px-8 text-base">
                Browse Movies
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
