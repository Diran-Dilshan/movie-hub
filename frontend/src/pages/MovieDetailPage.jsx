import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { moviesAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import VideoPlayer from '../components/VideoPlayer';
import { DetailSkeleton } from '../components/Skeleton';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  FiPlay, FiDownload, FiStar, FiClock, FiGlobe, FiPlus,
  FiCheck, FiUser, FiAlertCircle
} from 'react-icons/fi';

import { getFallbackPoster } from '../utils/imageUtils';

function StarPicker({ value, onChange }) {
  return (
    <div className="flex gap-1">
      {[...Array(10)].map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onChange(i + 1)}
          className={`text-xl transition-colors ${i < value ? 'text-yellow-400' : 'text-[#2a2d4a]'} hover:text-yellow-400`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default function MovieDetailPage() {
  const { id } = useParams();
  const { user, toggleWatchlist, isInWatchlist } = useAuth();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPlayer, setShowPlayer] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(7);
  const [submitting, setSubmitting] = useState(false);
  const inList = movie ? isInWatchlist(movie._id) : false;

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await moviesAPI.getById(id);
        setMovie(data.movie);
      } catch {
        toast.error('Movie not found');
      } finally {
        setLoading(false);
      }
    };
    load();
    window.scrollTo(0, 0);
  }, [id]);

  const submitReview = async (e) => {
    e.preventDefault();
    if (!user) return toast.error('Please login to leave a review');
    if (!reviewText.trim()) return toast.error('Please write a review');
    setSubmitting(true);
    try {
      const { data } = await moviesAPI.addReview(id, { rating: reviewRating, comment: reviewText });
      setMovie(data.movie);
      setReviewText('');
      toast.success('Review submitted!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error submitting review');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <DetailSkeleton />;
  if (!movie) return (
    <div className="pt-32 text-center">
      <p className="text-[#8892b0]">Movie not found.</p>
      <Link to="/movies" className="btn-primary mt-4 inline-flex">Browse Movies</Link>
    </div>
  );

  const primaryGenre = movie.genres?.[0] || 'Drama';

  /* Genre-based accent colors for cinematic backdrop tinting */
  const GENRE_COLORS = {
    Action:    { primary: '#e63946', secondary: '#c1121f' },
    'Sci-Fi':  { primary: '#4361ee', secondary: '#3a0ca3' },
    Drama:     { primary: '#9b5de5', secondary: '#7b2d8b' },
    Thriller:  { primary: '#06d6a0', secondary: '#0a9672' },
    Comedy:    { primary: '#f9a825', secondary: '#e65100' },
    Crime:     { primary: '#b0b0b0', secondary: '#555555' },
    Adventure: { primary: '#2d9a27', secondary: '#1b5e20' },
    Fantasy:   { primary: '#c77dff', secondary: '#7b2ff7' },
    History:   { primary: '#d4a855', secondary: '#a0622a' },
    Romance:   { primary: '#ff6b6b', secondary: '#c2375a' },
  };
  const colors = GENRE_COLORS[primaryGenre] || { primary: '#FF3C4E', secondary: '#6B2D5E' };

  return (
    <div className="min-h-screen">
      {/* Cinematic Backdrop — poster-based with genre-tinted color washes */}
      <div className="relative h-[55vh] overflow-hidden bg-[#08080c]">
        {/* Layer 1: Blurred + zoomed poster as base — CSS bypasses TMDB referrer block */}
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{
            backgroundImage: `url("${movie.poster
              ? movie.poster.replace('/t/p/original/', '/t/p/w500/')
              : getFallbackPoster(movie.title, primaryGenre)}")`,
            filter: 'blur(20px) brightness(0.5) saturate(1.4)',
            transform: 'scale(1.15)',
          }}
        />

        {/* Layer 2: real backdrop via CSS (no Referer = no hotlink block) */}
        {movie.backdrop && (
          <div
            className="absolute inset-0 bg-center bg-cover"
            style={{
              backgroundImage: `url("${movie.backdrop.replace('/t/p/original/', '/t/p/w1280/')}")`,
            }}
          />
        )}

        {/* Layer 3: Genre-tinted radial color washes */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 70% 35%, ${colors.primary}40 0%, transparent 60%)`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 20% 75%, ${colors.secondary}30 0%, transparent 55%)`,
          }}
        />

        {/* Layer 4: Dark gradient overlays for readability */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to right, rgba(8,8,12,0.95) 0%, rgba(8,8,12,0.65) 40%, rgba(8,8,12,0.25) 70%, rgba(8,8,12,0.45) 100%)'
        }} />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to top, #08080c 0%, rgba(8,8,12,0.4) 35%, transparent 65%)'
        }} />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, rgba(8,8,12,0.55) 0%, transparent 18%)'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-40 relative z-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Poster */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="hidden lg:block">
            <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/50 aspect-[2/3] bg-[#1e2140] relative">
              {/* SVG fallback underneath */}
              <div className="absolute inset-0 bg-center bg-cover"
                style={{ backgroundImage: `url("${getFallbackPoster(movie.title, primaryGenre)}")` }} />
              {/* Real poster via CSS on top */}
              {movie.poster && (
                <div className="absolute inset-0 bg-center bg-cover"
                  style={{ backgroundImage: `url("${movie.poster.replace('/t/p/original/', '/t/p/w500/')}")` }} />
              )}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }} className="lg:col-span-2">
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-3">
              {movie.genres?.map(g => (
                <Link key={g} to={`/movies?genre=${g}`} className="badge bg-[#1e2140] text-[#FF3C4E] border border-[#FF3C4E]/30 hover:bg-[#FF3C4E]/10 transition-colors text-xs">
                  {g}
                </Link>
              ))}
              <span className="badge badge-quality">{movie.quality}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-black text-white mb-2">{movie.title}</h1>

            {/* Meta Row */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-[#8892b0] mb-5">
              <div className="flex items-center gap-1">
                <FiStar className="text-yellow-400" size={15} fill="currentColor" />
                <span className="text-yellow-400 font-bold text-base">{movie.rating?.toFixed(1)}</span>
                <span className="text-xs">/ 10</span>
              </div>
              <span className="font-medium text-white">{movie.year}</span>
              {movie.duration && (
                <div className="flex items-center gap-1"><FiClock size={13} />{movie.duration}</div>
              )}
              <div className="flex items-center gap-1">
                <FiGlobe size={13} />
                {movie.language}
              </div>
              {movie.director && <span>Dir: <span className="text-white">{movie.director}</span></span>}
            </div>

            <p className="text-[#8892b0] leading-relaxed mb-6">{movie.plot}</p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mb-8">
              <Link to={`/watch/${movie._id}`} id={`detail-play-${movie._id}`} className="btn-primary py-3 px-7">
                <FiPlay size={17} fill="currentColor" />
                Watch Now
              </Link>
              <button
                onClick={() => toggleWatchlist(movie._id)}
                className={`btn-ghost py-3 px-5 flex items-center gap-2 ${inList ? 'border-[#FF3C4E] text-[#FF3C4E]' : ''}`}
              >
                {inList ? <FiCheck size={15} /> : <FiPlus size={15} />}
                {inList ? 'In Watchlist' : 'Add to Watchlist'}
              </button>
              {movie.downloadUrl && (
                <a
                  href={movie.downloadUrl}
                  id={`download-${movie._id}`}
                  className="btn-ghost py-3 px-5 flex items-center gap-2"
                >
                  <FiDownload size={15} />
                  Download
                </a>
              )}
            </div>

            {/* Download Formats */}
            {movie.downloadFormats?.length > 0 && (
              <div className="mb-6">
                <p className="text-xs text-[#8892b0] uppercase tracking-wider mb-2 font-semibold">Download Options</p>
                <div className="flex flex-wrap gap-2">
                  {movie.downloadFormats.map((f, i) => (
                    <a key={i} href={f.url} className="flex items-center gap-2 px-3 py-2 bg-[#1e2140] rounded-lg border border-[#2a2d4a] hover:border-[#FF3C4E] transition-colors text-sm group">
                      <FiDownload size={12} className="text-[#8892b0] group-hover:text-[#FF3C4E]" />
                      <span className="text-white">{f.format}</span>
                      <span className="text-[#8892b0] text-xs">{f.size}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Subtitles */}
            {movie.subtitles?.length > 0 && (
              <div className="mb-6">
                <p className="text-xs text-[#8892b0] uppercase tracking-wider mb-2 font-semibold">Subtitles</p>
                <div className="flex flex-wrap gap-2">
                  {movie.subtitles.map((s, i) => (
                    <span key={i} className="px-2.5 py-1 bg-[#1e2140] rounded border border-[#2a2d4a] text-xs text-[#ccd6f6]">
                      {s.language}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Cast */}
            {movie.cast?.length > 0 && (
              <div className="mb-6">
                <p className="text-xs text-[#8892b0] uppercase tracking-wider mb-3 font-semibold">Cast</p>
                <div className="flex flex-wrap gap-2">
                  {movie.cast.map((member, i) => (
                    <div key={i} className="flex items-center gap-2 bg-[#1e2140] rounded-full px-3 py-1.5 border border-[#2a2d4a]">
                      <div className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold">
                        {member.name?.charAt(0)}
                      </div>
                      <div>
                        <p className="text-white text-xs font-medium">{member.name}</p>
                        {member.character && <p className="text-[#8892b0] text-[10px]">{member.character}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Stats */}
            <div className="flex gap-6 text-sm">
              <div>
                <p className="text-[#8892b0] text-xs uppercase tracking-wider">Views</p>
                <p className="text-white font-bold">{movie.views?.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-[#8892b0] text-xs uppercase tracking-wider">Downloads</p>
                <p className="text-white font-bold">{movie.downloads?.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-[#8892b0] text-xs uppercase tracking-wider">Reviews</p>
                <p className="text-white font-bold">{movie.numReviews}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Embedded Player */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title text-xl">Watch Movie</h2>
            <button
              onClick={() => setShowPlayer(!showPlayer)}
              className="btn-ghost text-sm py-1.5 px-4"
            >
              {showPlayer ? 'Hide Player' : 'Open Player'}
            </button>
          </div>
          {showPlayer && movie.streamUrl && (
            <VideoPlayer src={movie.streamUrl} poster={movie.backdrop || movie.poster} title={movie.title} />
          )}
          {!showPlayer && (
            <div
              className="relative rounded-xl overflow-hidden cursor-pointer group"
              style={{ aspectRatio: '16/9' }}
              onClick={() => setShowPlayer(true)}
            >
              {/* Blurred poster base */}
              <div
                className="absolute inset-0 bg-center bg-cover"
                style={{
                  backgroundImage: `url(${movie.poster || getFallbackPoster(movie.title, primaryGenre)})`,
                  filter: 'blur(8px) brightness(0.6) saturate(1.3)',
                  transform: 'scale(1.1)',
                }}
              />
              {/* Actual backdrop on top if available */}
              {movie.backdrop && (
                <img
                  src={movie.backdrop}
                  alt={movie.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }}
                />
              )}
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center shadow-2xl animate-pulse-glow group-hover:scale-110 transition-transform">
                  <FiPlay size={24} fill="white" className="text-white ml-1" />
                </div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Reviews */}
        <div className="mt-12">
          <h2 className="section-title text-xl mb-6">Reviews ({movie.numReviews})</h2>

          {/* Write Review */}
          {user ? (
            <form onSubmit={submitReview} className="card p-6 mb-6">
              <h3 className="text-white font-semibold mb-4">Write a Review</h3>
              <div className="mb-3">
                <p className="text-xs text-[#8892b0] mb-2">Your Rating: <span className="text-yellow-400 font-bold">{reviewRating}/10</span></p>
                <StarPicker value={reviewRating} onChange={setReviewRating} />
              </div>
              <textarea
                value={reviewText}
                onChange={e => setReviewText(e.target.value)}
                placeholder="Share your thoughts about this movie..."
                rows={3}
                className="w-full bg-[#141528] border border-[#2a2d4a] rounded-lg px-4 py-3 text-white placeholder:text-[#8892b0] outline-none focus:border-[#FF3C4E] transition-colors text-sm resize-none mb-3"
              />
              <button type="submit" disabled={submitting} className="btn-primary py-2 px-6 disabled:opacity-50">
                {submitting ? 'Submitting...' : 'Post Review'}
              </button>
            </form>
          ) : (
            <div className="card p-5 mb-6 flex items-center gap-3 text-sm text-[#8892b0]">
              <FiAlertCircle className="text-[#FF3C4E]" size={18} />
              <span><Link to="/login" className="text-[#FF3C4E] hover:underline">Login</Link> to write a review.</span>
            </div>
          )}

          {/* Review List */}
          <div className="space-y-4">
            {movie.reviews?.length === 0 && (
              <p className="text-[#8892b0] text-sm text-center py-8">No reviews yet. Be the first!</p>
            )}
            {movie.reviews?.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="card p-5"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold">
                      {r.name?.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm">{r.name}</p>
                      <p className="text-[#8892b0] text-xs">{new Date(r.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 badge badge-rating">
                    <FiStar size={10} fill="currentColor" />
                    {r.rating}/10
                  </div>
                </div>
                <p className="text-[#8892b0] text-sm">{r.comment}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
