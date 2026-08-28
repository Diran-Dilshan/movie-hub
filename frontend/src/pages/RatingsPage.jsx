import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiStar, FiTrendingUp, FiAward, FiFilter, FiSearch, FiThumbsUp, FiMessageCircle } from 'react-icons/fi';
import { MOCK_MOVIES } from '../services/mockData';
import { handlePosterError, getFallbackPoster } from '../utils/imageUtils';

// ── Static community reviews pool ─────────────────────────────────────────────
const COMMUNITY_REVIEWS = [
  { id: 1, movieId: 'm2', user: 'Alex R.', avatar: 'A', rating: 10, text: "The Dark Knight is a masterpiece. Heath Ledger's Joker is the greatest villain in cinema history. Every rewatch reveals something new.", date: '2026-07-28', likes: 247 },
  { id: 2, movieId: 'm1', user: 'Sarah M.', avatar: 'S', rating: 9, text: "Interstellar broke my brain in the best possible way. The docking scene alone is worth every second of the 3-hour runtime. Emotionally devastating.", date: '2026-07-25', likes: 189 },
  { id: 3, movieId: 'm3', user: 'James K.', avatar: 'J', rating: 9, text: "Inception is a puzzle wrapped in spectacle. The hallway fight scene defies gravity in the most literal sense. Nolan at his most ambitious.", date: '2026-07-20', likes: 156 },
  { id: 4, movieId: 'm7', user: 'Priya S.', avatar: 'P', rating: 10, text: "Parasite is a perfect film. The tension builds so naturally that you barely notice until you're completely gripped. Best film of the decade.", date: '2026-07-18', likes: 312 },
  { id: 5, movieId: 'm12', user: 'Tom H.', avatar: 'T', rating: 9, text: "Oppenheimer is a three-hour film that feels like 90 minutes. Cillian Murphy gives the performance of his career. The Trinity sequence is awe-inspiring.", date: '2026-07-15', likes: 198 },
  { id: 6, movieId: 'm6', user: 'Maria L.', avatar: 'M', rating: 10, text: "The Shawshank Redemption is the rare perfect film. Hope is a good thing, maybe the best of things. Still makes me cry every time.", date: '2026-07-12', likes: 421 },
  { id: 7, movieId: 'm4', user: 'Chris B.', avatar: 'C', rating: 8, text: "Dune is visually stunning on another level. The sandworm sequences are unforgettable. Denis Villeneuve has done the impossible — made Dune work.", date: '2026-07-10', likes: 134 },
  { id: 8, movieId: 'm16', user: 'Ravi P.', avatar: 'R', rating: 10, text: "The Godfather is as close to perfect as cinema gets. Every frame is art. Every performance is legendary. Nothing comes close, even 50 years later.", date: '2026-07-08', likes: 509 },
  { id: 9, movieId: 'm11', user: 'Zoe T.', avatar: 'Z', rating: 9, text: "The Matrix changed what movies could be. The bullet-time scene was revolutionary in 1999 and still looks incredible today. A genre-defining achievement.", date: '2026-07-05', likes: 278 },
  { id: 10, movieId: 'm10', user: 'Dave W.', avatar: 'D', rating: 8, text: "Top Gun Maverick is the most fun I've had in a cinema in years. Tom Cruise is crazy for doing his own stunts. Practical effects make it feel real.", date: '2026-07-03', likes: 167 },
  { id: 11, movieId: 'm14', user: 'Nina K.', avatar: 'N', rating: 8, text: "John Wick 4 is pure action poetry. The 360° fight sequence in the club is choreographed like a dance. This franchise just keeps getting better.", date: '2026-07-01', likes: 143 },
  { id: 12, movieId: 'm8', user: 'Ethan F.', avatar: 'E', rating: 9, text: "No Way Home made me feel like a kid seeing Spider-Man for the first time again. The fan service was earned. The emotional payoff is real.", date: '2026-06-28', likes: 334 },
  { id: 13, movieId: 'm17', user: 'Lena V.', avatar: 'L', rating: 9, text: "Pulp Fiction is storytelling genius. Non-linear narrative done perfectly. The dialogue alone deserves awards. Tarantino's best work.", date: '2026-06-25', likes: 256 },
  { id: 14, movieId: 'm5', user: 'Omar J.', avatar: 'O', rating: 9, text: "Endgame is the most epic conclusion ever put on screen. The 'Portals' scene gave me chills I've never recovered from. A decade of movies paid off.", date: '2026-06-22', likes: 412 },
  { id: 15, movieId: 'm18', user: 'Fiona C.', avatar: 'F', rating: 8, text: "Gladiator has one of the best movie villains ever in Commodus. Russell Crowe is absolutely magnetic. Are you not entertained? Absolutely yes.", date: '2026-06-20', likes: 121 },
];

const GENRES = ['All', 'Action', 'Sci-Fi', 'Drama', 'Crime', 'Thriller', 'Comedy', 'Adventure', 'History', 'Fantasy'];
const SORT_OPTIONS = [
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popular', label: 'Most Views' },
  { value: 'reviews', label: 'Most Reviewed' },
  { value: 'newest', label: 'Newest' },
];

function StarDisplay({ rating, max = 10, size = 14 }) {
  const filled = Math.round(rating / 2); // convert to /5 stars
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <FiStar
          key={i}
          size={size}
          className={i < filled ? 'text-yellow-400' : 'text-[#2a2d4a]'}
          fill={i < filled ? 'currentColor' : 'none'}
        />
      ))}
    </div>
  );
}

function RatingBar({ label, value, max, color = '#FF3C4E' }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[#8892b0] text-xs w-6 text-right">{label}</span>
      <div className="flex-1 h-2 bg-[#2a2d4a] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${(value / max) * 100}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ background: color }}
        />
      </div>
      <span className="text-[#8892b0] text-xs w-6">{value}</span>
    </div>
  );
}

function ReviewCard({ review, movie, index }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(review.likes);

  const handleLike = () => {
    setLiked(l => !l);
    setLikeCount(c => liked ? c - 1 : c + 1);
  };

  const avatarColors = ['#FF3C4E', '#C2375A', '#6B2D5E', '#FF6472', '#8892b0', '#3a7bd5'];
  const color = avatarColors[review.id % avatarColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="card p-5 hover:border-[#FF3C4E]/30 transition-all duration-300 group"
    >
      {/* Movie link */}
      {movie && (
        <Link to={`/movies/${movie._id}`} className="flex items-center gap-3 mb-4 pb-4 border-b border-[#2a2d4a] group/link">
          <img
            src={movie.poster || getFallbackPoster(movie.title, movie.genres?.[0])}
            alt={movie.title}
            className="w-10 h-14 object-cover rounded-lg flex-shrink-0"
            onError={(e) => handlePosterError(e, movie.title, movie.genres?.[0])}
          />
          <div className="min-w-0">
            <p className="text-white text-sm font-semibold truncate group-hover/link:text-[#FF3C4E] transition-colors">{movie.title}</p>
            <div className="flex items-center gap-2 mt-1">
              <StarDisplay rating={movie.rating} size={11} />
              <span className="text-[#8892b0] text-xs">{movie.rating}/10</span>
              <span className="text-[#2a2d4a]">·</span>
              <span className="text-[#8892b0] text-xs">{movie.year}</span>
            </div>
          </div>
        </Link>
      )}

      {/* Review content */}
      <div className="flex items-start gap-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
          style={{ background: color }}
        >
          {review.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <p className="text-white text-sm font-semibold">{review.user}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <StarDisplay rating={review.rating} size={11} />
                <span className="text-[#FF3C4E] text-xs font-bold">{review.rating}/10</span>
              </div>
            </div>
            <span className="text-[#8892b0] text-xs flex-shrink-0">
              {new Date(review.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          </div>
          <p className="text-[#8892b0] text-sm leading-relaxed mb-3">"{review.text}"</p>
          <button
            onClick={handleLike}
            className={`flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg border transition-all duration-200 ${
              liked
                ? 'border-[#FF3C4E]/50 bg-[#FF3C4E]/10 text-[#FF3C4E]'
                : 'border-[#2a2d4a] text-[#8892b0] hover:border-[#FF3C4E]/30 hover:text-[#FF3C4E]'
            }`}
          >
            <FiThumbsUp size={11} fill={liked ? 'currentColor' : 'none'} />
            <span>{likeCount} helpful</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function RatingsPage() {
  const [genre, setGenre] = useState('All');
  const [sort, setSort] = useState('rating');
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('leaderboard');

  // Sort movies
  const sortedMovies = [...MOCK_MOVIES]
    .filter(m => genre === 'All' ? true : m.genres.includes(genre))
    .filter(m => m.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'popular') return b.views - a.views;
      if (sort === 'reviews') return b.numReviews - a.numReviews;
      return b.year - a.year;
    });

  // Overall stats
  const avgRating = (MOCK_MOVIES.reduce((s, m) => s + m.rating, 0) / MOCK_MOVIES.length).toFixed(1);
  const totalReviews = MOCK_MOVIES.reduce((s, m) => s + m.numReviews, 0);
  const top3 = [...MOCK_MOVIES].sort((a, b) => b.rating - a.rating).slice(0, 3);

  // Reviews with movie data
  const enrichedReviews = COMMUNITY_REVIEWS.map(r => ({
    ...r,
    movie: MOCK_MOVIES.find(m => m._id === r.movieId)
  }));

  // Rating distribution
  const ratingBuckets = [
    { label: '9+', count: MOCK_MOVIES.filter(m => m.rating >= 9).length },
    { label: '8+', count: MOCK_MOVIES.filter(m => m.rating >= 8 && m.rating < 9).length },
    { label: '7+', count: MOCK_MOVIES.filter(m => m.rating >= 7 && m.rating < 8).length },
    { label: '6+', count: MOCK_MOVIES.filter(m => m.rating >= 6 && m.rating < 7).length },
  ];

  return (
    <div className="min-h-screen pt-20 pb-20">
      {/* Hero */}
      <div className="relative py-16 mb-12 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-[#6B2D5E]/10 via-transparent to-transparent" />
          <div className="absolute top-0 left-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
            style={{ background: 'radial-gradient(circle, #C2375A, transparent)' }} />
          <div className="absolute top-0 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
            style={{ background: 'radial-gradient(circle, #6B2D5E, transparent)' }} />
        </div>
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF3C4E]/10 border border-[#FF3C4E]/30 rounded-full text-[#FF3C4E] text-xs font-semibold uppercase tracking-widest mb-6"
          >
            <FiStar size={12} /> Ratings & Reviews
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-6xl font-black text-white mb-4"
          >
            What the <span className="text-gradient">community</span> thinks
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-[#8892b0] text-lg max-w-xl mx-auto"
          >
            Explore honest ratings and reviews from our passionate community of cinema lovers.
          </motion.p>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-6 mt-10"
          >
            {[
              { label: 'Movies Rated', value: MOCK_MOVIES.length },
              { label: 'Community Reviews', value: totalReviews.toLocaleString() },
              { label: 'Avg Rating', value: `${avgRating}/10` },
            ].map(({ label, value }) => (
              <div key={label} className="text-center">
                <div className="text-3xl font-black text-white">{value}</div>
                <div className="text-[#8892b0] text-xs uppercase tracking-wider">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top 3 Podium */}
        <div className="mb-14">
          <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2">
            <FiAward className="text-yellow-400" size={24} />
            All-Time Greatest
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {top3.map((movie, i) => {
              const medals = ['🥇', '🥈', '🥉'];
              const borderColors = ['border-yellow-400/60', 'border-slate-400/50', 'border-amber-600/50'];
              const glows = ['0 0 30px rgba(250,204,21,0.2)', '0 0 30px rgba(148,163,184,0.15)', '0 0 30px rgba(217,119,6,0.15)'];
              return (
                <motion.div
                  key={movie._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={`/movies/${movie._id}`}
                    className={`card p-5 flex items-center gap-4 border ${borderColors[i]} hover:scale-105 transition-all duration-300 block`}
                    style={{ boxShadow: glows[i] }}
                  >
                    <div className="text-3xl">{medals[i]}</div>
                    <img
                      src={movie.poster || getFallbackPoster(movie.title, movie.genres?.[0])}
                      alt={movie.title}
                      className="w-14 h-20 object-cover rounded-lg flex-shrink-0"
                      onError={(e) => handlePosterError(e, movie.title, movie.genres?.[0])}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-white font-bold text-sm truncate">{movie.title}</p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <FiStar size={12} className="text-yellow-400" fill="currentColor" />
                        <span className="text-yellow-400 font-black text-lg">{movie.rating}</span>
                        <span className="text-[#8892b0] text-xs">/10</span>
                      </div>
                      <p className="text-[#8892b0] text-xs mt-1">{movie.numReviews.toLocaleString()} reviews</p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b border-[#2a2d4a]">
          {[
            { id: 'leaderboard', label: 'Movie Leaderboard', icon: <FiTrendingUp size={14} /> },
            { id: 'reviews', label: `Community Reviews (${COMMUNITY_REVIEWS.length})`, icon: <FiMessageCircle size={14} /> },
          ].map(tab => (
            <button
              key={tab.id}
              id={`ratings-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-all duration-200 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-[#FF3C4E] text-[#FF3C4E]'
                  : 'border-transparent text-[#8892b0] hover:text-white'
              }`}
            >
              {tab.icon}{tab.label}
            </button>
          ))}
        </div>

        {/* LEADERBOARD TAB */}
        {activeTab === 'leaderboard' && (
          <>
            {/* Filters Row */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8892b0]" size={14} />
                <input
                  className="w-full bg-[#1e2140] border border-[#2a2d4a] rounded-xl pl-10 pr-4 py-2.5 text-white placeholder:text-[#8892b0] outline-none focus:border-[#FF3C4E] transition-colors text-sm"
                  placeholder="Search movies..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
              <select
                className="bg-[#1e2140] border border-[#2a2d4a] rounded-xl px-4 py-2.5 text-white outline-none focus:border-[#FF3C4E] transition-colors text-sm"
                value={genre}
                onChange={e => setGenre(e.target.value)}
              >
                {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
              <select
                className="bg-[#1e2140] border border-[#2a2d4a] rounded-xl px-4 py-2.5 text-white outline-none focus:border-[#FF3C4E] transition-colors text-sm"
                value={sort}
                onChange={e => setSort(e.target.value)}
              >
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Table */}
              <div className="lg:col-span-2 card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#2a2d4a]">
                        <th className="text-left px-4 py-3 text-xs text-[#8892b0] uppercase tracking-wider w-10">#</th>
                        <th className="text-left px-4 py-3 text-xs text-[#8892b0] uppercase tracking-wider">Movie</th>
                        <th className="text-left px-4 py-3 text-xs text-[#8892b0] uppercase tracking-wider">Rating</th>
                        <th className="text-left px-4 py-3 text-xs text-[#8892b0] uppercase tracking-wider hidden sm:table-cell">Reviews</th>
                        <th className="text-left px-4 py-3 text-xs text-[#8892b0] uppercase tracking-wider hidden md:table-cell">Views</th>
                      </tr>
                    </thead>
                    <tbody>
                      <AnimatePresence>
                        {sortedMovies.map((movie, i) => (
                          <motion.tr
                            key={movie._id}
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ delay: i * 0.03 }}
                            className="border-b border-[#1e2140] hover:bg-[#1e2140]/50 transition-colors group"
                          >
                            <td className="px-4 py-3">
                              <span className={`text-sm font-bold ${i < 3 ? 'text-[#FF3C4E]' : 'text-[#8892b0]'}`}>{i + 1}</span>
                            </td>
                            <td className="px-4 py-3">
                              <Link to={`/movies/${movie._id}`} className="flex items-center gap-3 group/link">
                                <img
                                  src={movie.poster || getFallbackPoster(movie.title, movie.genres?.[0])}
                                  alt={movie.title}
                                  className="w-9 h-12 object-cover rounded flex-shrink-0"
                                  onError={(e) => handlePosterError(e, movie.title, movie.genres?.[0])}
                                />
                                <div className="min-w-0">
                                  <p className="text-white text-sm font-medium truncate group-hover/link:text-[#FF3C4E] transition-colors max-w-[140px]">{movie.title}</p>
                                  <p className="text-[#8892b0] text-xs">{movie.year}</p>
                                </div>
                              </Link>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-1.5">
                                <FiStar size={12} className="text-yellow-400" fill="currentColor" />
                                <span className="text-white font-bold">{movie.rating.toFixed(1)}</span>
                              </div>
                              <div className="w-16 h-1 bg-[#2a2d4a] rounded-full mt-1.5 overflow-hidden">
                                <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${(movie.rating / 10) * 100}%` }} />
                              </div>
                            </td>
                            <td className="px-4 py-3 text-[#8892b0] text-xs hidden sm:table-cell">
                              {movie.numReviews.toLocaleString()}
                            </td>
                            <td className="px-4 py-3 text-[#8892b0] text-xs hidden md:table-cell">
                              {movie.views.toLocaleString()}
                            </td>
                          </motion.tr>
                        ))}
                      </AnimatePresence>
                    </tbody>
                  </table>
                  {sortedMovies.length === 0 && (
                    <div className="text-center py-12 text-[#8892b0]">
                      <FiSearch className="mx-auto mb-3" size={32} />
                      <p>No movies found for "{search}"</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Sidebar stats */}
              <div className="space-y-5">
                {/* Rating distribution */}
                <div className="card p-5">
                  <h3 className="text-white font-semibold mb-4 text-sm">Rating Distribution</h3>
                  <div className="space-y-3">
                    {ratingBuckets.map(({ label, count }) => (
                      <RatingBar key={label} label={label} value={count} max={MOCK_MOVIES.length} />
                    ))}
                  </div>
                </div>

                {/* Genre breakdown */}
                <div className="card p-5">
                  <h3 className="text-white font-semibold mb-4 text-sm">Browse by Genre</h3>
                  <div className="flex flex-wrap gap-2">
                    {GENRES.filter(g => g !== 'All').map(g => (
                      <button
                        key={g}
                        onClick={() => setGenre(g)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200 ${
                          genre === g
                            ? 'bg-[#FF3C4E] border-[#FF3C4E] text-white'
                            : 'bg-[#1e2140] border-[#2a2d4a] text-[#8892b0] hover:border-[#FF3C4E]/40 hover:text-white'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fun stat */}
                <div className="card p-5 border-[#FF3C4E]/20">
                  <p className="text-[#8892b0] text-xs uppercase tracking-wider mb-1">Community Favourite</p>
                  <p className="text-white font-bold text-lg">{top3[0].title}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <FiStar size={14} className="text-yellow-400" fill="currentColor" />
                    <span className="text-yellow-400 font-black text-xl">{top3[0].rating}</span>
                    <span className="text-[#8892b0] text-sm">/ 10</span>
                  </div>
                  <Link to={`/movies/${top3[0]._id}`} className="btn-primary mt-3 text-xs py-2 px-4">View Movie</Link>
                </div>
              </div>
            </div>
          </>
        )}

        {/* REVIEWS TAB */}
        {activeTab === 'reviews' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {enrichedReviews.map((review, i) => (
              <ReviewCard key={review.id} review={review} movie={review.movie} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
