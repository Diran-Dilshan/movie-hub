import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiPlay, FiPlus, FiCheck, FiChevronLeft, FiChevronRight,
  FiStar, FiClock, FiEye, FiDownload
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { getFallbackPoster } from '../utils/imageUtils';

/* ── Cinematic genre color themes ──────────────────────────────────────── */
const GENRE_THEMES = {
  Action:    { primary: '#e63946', secondary: '#c1121f', bg: '#1a0505', mid: '#3d0c0c' },
  'Sci-Fi':  { primary: '#4361ee', secondary: '#3a0ca3', bg: '#020814', mid: '#071a3a' },
  Drama:     { primary: '#9b5de5', secondary: '#7b2d8b', bg: '#0a0614', mid: '#1e0a3a' },
  Thriller:  { primary: '#06d6a0', secondary: '#0a9672', bg: '#020d0a', mid: '#062a22' },
  Comedy:    { primary: '#f9a825', secondary: '#e65100', bg: '#0d0800', mid: '#2e1a00' },
  Crime:     { primary: '#b0b0b0', secondary: '#555555', bg: '#050505', mid: '#111111' },
  Adventure: { primary: '#2d9a27', secondary: '#1b5e20', bg: '#010a01', mid: '#072207' },
  Fantasy:   { primary: '#c77dff', secondary: '#7b2ff7', bg: '#08020f', mid: '#200838' },
  History:   { primary: '#d4a855', secondary: '#a0622a', bg: '#0d0800', mid: '#2a1500' },
  Romance:   { primary: '#ff6b6b', secondary: '#c2375a', bg: '#0d0208', mid: '#2e0820' },
  default:   { primary: '#FF3C4E', secondary: '#6B2D5E', bg: '#0d0f1f', mid: '#1e2340' },
};

const GENRE_GRADIENTS = {
  default: 'linear-gradient(135deg, #0d0f1f 0%, #1a1d2a 45%, #101827 100%)',
  Action: 'linear-gradient(135deg, #1a0505 0%, #3d0c0c 45%, #100909 100%)',
  'Sci-Fi': 'linear-gradient(135deg, #020814 0%, #071a3a 45%, #101827 100%)',
  Drama: 'linear-gradient(135deg, #0a0614 0%, #1e0a3a 45%, #110d1d 100%)',
  Thriller: 'linear-gradient(135deg, #020d0a 0%, #062a22 45%, #0b1413 100%)',
  Comedy: 'linear-gradient(135deg, #0d0800 0%, #2e1a00 45%, #140f0a 100%)',
  Crime: 'linear-gradient(135deg, #050505 0%, #111111 45%, #0d0d0d 100%)',
  Adventure: 'linear-gradient(135deg, #010a01 0%, #072207 45%, #0a140c 100%)',
  Fantasy: 'linear-gradient(135deg, #08020f 0%, #200838 45%, #140d21 100%)',
  History: 'linear-gradient(135deg, #0d0800 0%, #2a1500 45%, #120e0a 100%)',
  Romance: 'linear-gradient(135deg, #0d0208 0%, #2e0820 45%, #180d13 100%)',
};

function getTheme(genres = []) {
  for (const g of genres) {
    if (GENRE_THEMES[g]) return GENRE_THEMES[g];
  }
  return GENRE_THEMES.default;
}

/* ── Animated floating orbs behind the hero ────────────────────────────── */
function GlowOrbs({ primary, secondary }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[
        { w: 600, h: 600, x: '55%', y: '-25%', delay: 0, color: primary },
        { w: 350, h: 350, x: '-5%', y: '55%', delay: 1.5, color: secondary },
        { w: 250, h: 250, x: '75%', y: '65%', delay: 0.8, color: primary },
        { w: 180, h: 180, x: '30%', y: '-10%', delay: 2.2, color: secondary },
      ].map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: orb.w, height: orb.h,
            left: orb.x, top: orb.y,
            background: `radial-gradient(circle, ${orb.color}30 0%, transparent 70%)`,
            filter: 'blur(50px)',
          }}
          animate={{ scale: [1, 1.25, 1], opacity: [0.35, 0.65, 0.35] }}
          transition={{ duration: 5 + i * 1.2, repeat: Infinity, delay: orb.delay, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

/* ── Cinematic poster backdrop (used when no real backdrop exists) ──────── */
function PosterBackdrop({ movie, theme }) {
  const imgSrc = movie.poster;
  return (
    <>
      {/* Blurred/zoomed poster fills the entire frame */}
      <div
        className="absolute inset-0 bg-center bg-cover"
        style={{
          backgroundImage: `url(${imgSrc})`,
          filter: 'blur(18px) brightness(0.55) saturate(1.4)',
          transform: 'scale(1.12)',
        }}
      />
      {/* Genre-tinted color wash */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 70% 40%, ${theme.primary}45 0%, transparent 60%)`,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 20% 80%, ${theme.secondary}35 0%, transparent 55%)`,
        }}
      />
      {/* Dark vignette left & bottom for text readability */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to right, rgba(8,8,12,0.97) 0%, rgba(8,8,12,0.70) 45%, rgba(8,8,12,0.30) 70%, rgba(8,8,12,0.50) 100%)'
      }} />
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to top, rgba(8,8,12,1) 0%, rgba(8,8,12,0.45) 35%, transparent 65%)'
      }} />
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to bottom, rgba(8,8,12,0.6) 0%, transparent 18%)'
      }} />
    </>
  );
}

/* ── Backdrop image using CSS bg to bypass CORS/referrer restrictions ───── */
function BackdropImage({ src, posterSrc }) {
  // Auto-downgrade TMDB /original/ → /w1280/ (original is often hotlink-blocked)
  const optimizedSrc = src
    ? src.replace('image.tmdb.org/t/p/original/', 'image.tmdb.org/t/p/w1280/')
    : src;

  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false); // reset when movie changes
  }, [src]);

  return (
    <>
      {/* Layer 1: blurred poster — always visible as cinematic base */}
      {posterSrc && (
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{
            backgroundImage: `url("${posterSrc}")`,
            filter: 'blur(22px) brightness(0.45) saturate(1.5)',
            transform: 'scale(1.15)',
          }}
        />
      )}
      {/* Layer 2: sharp backdrop — sits on top, covers blurred poster if it loads */}
      {optimizedSrc && !failed && (
        <>
          <div
            className="absolute inset-0 bg-center bg-cover"
            style={{ backgroundImage: `url("${optimizedSrc}")` }}
          />
          {/* Hidden img to detect load failure and trigger poster-only fallback */}
          <img
            src={optimizedSrc}
            alt=""
            className="absolute opacity-0 pointer-events-none w-0 h-0"
            onError={() => setFailed(true)}
          />
        </>
      )}
    </>
  );
}

/* ── Poster image using CSS bg to bypass TMDB referrer restrictions ─────── */
function PosterImage({ src, title, genre }) {
  // Use /w500/ for posters (never /original/ — too large and often blocked)
  const optimizedSrc = src
    ? src.replace('/t/p/original/', '/t/p/w500/')
    : null;

  const fallback = getFallbackPoster(title, genre);

  return (
    <div className="relative w-full" style={{ paddingBottom: '150%' /* 2:3 ratio */ }}>
      {/* Layer 1: SVG fallback — always visible underneath as base */}
      <div
        className="absolute inset-0 bg-center bg-cover"
        style={{ backgroundImage: `url("${fallback}")` }}
      />
      {/* Layer 2: real TMDB poster via CSS (no Referer sent → no hotlink block).
          If it loads it covers the SVG; if it fails nothing changes below. */}
      {optimizedSrc && (
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{ backgroundImage: `url("${optimizedSrc}")` }}
        />
      )}
    </div>
  );
}

/* ── Movie poster card shown on the right ────────────────────────────────── */
function HeroPosterCard({ movie }) {
  const primaryGenre = movie.genres?.[0] || 'Sci-Fi';

  return (
    <motion.div
      initial={{ opacity: 0, x: 60, rotateY: -15 }}
      animate={{ opacity: 1, x: 0, rotateY: 0 }}
      exit={{ opacity: 0, x: 60 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="hidden lg:block relative flex-shrink-0"
      style={{ perspective: '800px' }}
    >
      {/* Poster shadow glow */}
      <div
        className="absolute -inset-4 rounded-2xl blur-2xl opacity-40"
        style={{ background: 'linear-gradient(135deg, #FF3C4E, #6B2D5E)' }}
      />

      {/* Poster image — CSS background-image bypasses TMDB referrer/hotlink restrictions */}
      <div className="relative w-56 xl:w-64 rounded-2xl overflow-hidden shadow-2xl border border-white/10">
        <PosterImage
          src={movie.poster}
          title={movie.title}
          genre={primaryGenre}
        />

        {/* Glassmorphism overlay at the bottom of poster */}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
          <div className="flex items-center gap-1.5 text-yellow-400 text-xs font-bold">
            <FiStar size={11} fill="currentColor" />
            {movie.rating?.toFixed(1)}
            <span className="text-white/50 font-normal ml-1">/ 10</span>
          </div>
        </div>
      </div>

      {/* Floating badge above poster */}
      <motion.div
        animate={{ y: [-4, 4, -4] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-4 -right-4 px-2.5 py-1 rounded-full text-xs font-bold text-white"
        style={{ background: 'linear-gradient(135deg, #FF3C4E, #6B2D5E)' }}
      >
        {movie.quality || 'HD'}
      </motion.div>
    </motion.div>
  );
}

/* ── Main HeroSlider ──────────────────────────────────────────────────────── */
export default function HeroSlider({ movies = [] }) {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const { toggleWatchlist, isInWatchlist } = useAuth();

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % movies.length);
  }, [movies.length]);

  const prev = () => {
    setCurrent(c => (c - 1 + movies.length) % movies.length);
  };

  const goTo = (i) => {
    setCurrent(i);
  };

  useEffect(() => {
    if (!isAutoPlaying || movies.length === 0) return;
    const id = setInterval(next, 7000);
    return () => clearInterval(id);
  }, [isAutoPlaying, next, movies.length]);

  if (!movies.length) {
    return (
      <div
        className="relative h-[85vh] min-h-[580px] flex items-center justify-center"
        style={{ background: GENRE_GRADIENTS.default }}
      >
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#FF3C4E] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#8892b0] text-sm">Loading featured films…</p>
        </div>
      </div>
    );
  }

  const movie = movies[current];
  const theme = getTheme(movie.genres);
  const accentColor = theme.primary;

  return (
    <div
      className="relative h-[85vh] min-h-[600px]"
      style={{ overflow: 'hidden' }}
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* ── BACKDROP LAYER ───────────────────────────────────────────────── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={movie._id + '-bg'}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          className="absolute inset-0"
        >
          {movie.backdrop ? (
            /* Real backdrop image from TMDB — use CSS background-image to avoid CORS/referrer issues */
            <>
              <BackdropImage
                src={movie.backdrop}
                posterSrc={movie.poster}
              />
              {/* Genre-tinted color wash over real backdrop */}
              <div className="absolute inset-0" style={{
                background: `radial-gradient(ellipse at 65% 35%, ${theme.primary}20 0%, transparent 55%)`
              }} />
              {/* Multi-layer gradient overlays for cinematic depth */}
              <div className="absolute inset-0" style={{
                background: 'linear-gradient(to right, rgba(8,8,12,0.97) 0%, rgba(8,8,12,0.72) 42%, rgba(8,8,12,0.28) 68%, rgba(8,8,12,0.50) 100%)'
              }} />
              <div className="absolute inset-0" style={{
                background: 'linear-gradient(to top, rgba(8,8,12,1) 0%, rgba(8,8,12,0.45) 32%, transparent 62%)'
              }} />
              <div className="absolute inset-0" style={{
                background: 'linear-gradient(to bottom, rgba(8,8,12,0.65) 0%, transparent 18%)'
              }} />
            </>
          ) : (
            /* Cinematic poster-based backdrop when no backdrop exists */
            <PosterBackdrop movie={movie} theme={theme} />
          )}
        </motion.div>
      </AnimatePresence>

      {/* ── ANIMATED GLOW ORBS ────────────────────────────────────────────── */}
      <GlowOrbs primary={theme.primary} secondary={theme.secondary} />

      {/* ── CONTENT ────────────────────────────────────────────────── */}
      {/* pt: 64px clears the fixed navbar */}
      <div className="relative h-full max-w-7xl mx-auto px-6 sm:px-8 flex items-end pb-14" style={{ paddingTop: '64px' }}>
        <div className="flex items-end justify-between w-full gap-8">

          {/* Left — Movie Info */}
          <AnimatePresence mode="wait">
            <motion.div
              key={movie._id + '-info'}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="max-w-xl flex-1"
            >
              {/* Genre / Quality badges */}
              <div className="flex items-center flex-wrap gap-2 mb-4">
                {movie.isFeatured && (
                  <span className="hero-badge hero-badge-red">⭐ Featured</span>
                )}
                {movie.isTrending && (
                  <span className="hero-badge hero-badge-orange">🔥 Trending</span>
                )}
                {movie.genres?.slice(0, 2).map(g => (
                  <span key={g} className="hero-badge hero-badge-glass">{g}</span>
                ))}
              </div>

              {/* Title */}
              <h1 className="text-5xl sm:text-6xl font-black text-white mb-4 leading-[1.05] tracking-tight"
                style={{ textShadow: '0 4px 24px rgba(0,0,0,0.8)' }}>
                {movie.title}
              </h1>

              {/* Meta row */}
              <div className="flex items-center flex-wrap gap-4 mb-5">
                <div className="flex items-center gap-1.5 bg-yellow-400/15 border border-yellow-400/30 rounded-full px-3 py-1">
                  <FiStar className="text-yellow-400" size={13} fill="currentColor" />
                  <span className="text-yellow-400 font-black text-sm">{movie.rating?.toFixed(1)}</span>
                </div>
                <span className="text-white/60 text-sm font-medium">{movie.year}</span>
                {movie.duration && (
                  <div className="flex items-center gap-1 text-white/60 text-sm">
                    <FiClock size={12} />
                    {movie.duration}
                  </div>
                )}
                <span className="text-[#FF3C4E] font-semibold text-sm">{movie.language}</span>
                {movie.numReviews > 0 && (
                  <span className="text-white/40 text-xs">{movie.numReviews.toLocaleString()} reviews</span>
                )}
              </div>

              {/* Plot */}
              <p className="text-white/65 text-sm leading-relaxed mb-7 line-clamp-3 max-w-lg">
                {movie.plot}
              </p>

              {/* Director + Cast */}
              {(movie.director || movie.cast?.length > 0) && (
                <div className="flex flex-wrap gap-4 mb-7 text-xs">
                  {movie.director && (
                    <div>
                      <span className="text-white/35 uppercase tracking-wider">Director</span>
                      <p className="text-white/80 font-semibold mt-0.5">{movie.director}</p>
                    </div>
                  )}
                  {movie.cast?.slice(0, 2).map(c => (
                    <div key={c.name}>
                      <span className="text-white/35 uppercase tracking-wider">{c.character}</span>
                      <p className="text-white/80 font-semibold mt-0.5">{c.name}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Stats row */}
              {(movie.views > 0 || movie.downloads > 0) && (
                <div className="flex gap-5 mb-7">
                  {movie.views > 0 && (
                    <div className="flex items-center gap-1.5 text-white/40 text-xs">
                      <FiEye size={11} />
                      {(movie.views / 1000).toFixed(0)}K views
                    </div>
                  )}
                  {movie.downloads > 0 && (
                    <div className="flex items-center gap-1.5 text-white/40 text-xs">
                      <FiDownload size={11} />
                      {(movie.downloads / 1000).toFixed(0)}K downloads
                    </div>
                  )}
                </div>
              )}

              {/* Action buttons */}
              <div className="flex items-center gap-3 flex-wrap">
                <Link
                  to={`/watch/${movie._id}`}
                  id={`hero-play-${movie._id}`}
                  className="group relative overflow-hidden rounded-full font-bold text-white px-7 py-3 flex items-center gap-2.5 text-sm shadow-lg transition-all duration-300"
                  style={{ background: 'linear-gradient(135deg, #FF3C4E, #C2375A)' }}
                >
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: 'linear-gradient(135deg, #ff6472, #FF3C4E)' }} />
                  <FiPlay size={16} fill="currentColor" className="relative z-10" />
                  <span className="relative z-10">Watch Now</span>
                </Link>

                <Link
                  to={`/movies/${movie._id}`}
                  className="rounded-full font-semibold text-white/90 px-6 py-3 text-sm border border-white/20 backdrop-blur-sm bg-white/5 hover:bg-white/15 hover:border-white/40 transition-all duration-300"
                >
                  More Info
                </Link>

                <button
                  onClick={() => toggleWatchlist(movie._id)}
                  className={`p-3 rounded-full transition-all duration-300 border backdrop-blur-sm ${
                    isInWatchlist(movie._id)
                      ? 'bg-[#FF3C4E] border-[#FF3C4E] text-white shadow-lg shadow-red-500/30'
                      : 'border-white/20 bg-white/5 text-white hover:border-[#FF3C4E] hover:text-[#FF3C4E]'
                  }`}
                  title={isInWatchlist(movie._id) ? 'In Watchlist' : 'Add to Watchlist'}
                >
                  {isInWatchlist(movie._id) ? <FiCheck size={17} /> : <FiPlus size={17} />}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right — Floating Poster Card */}
          <AnimatePresence mode="wait">
            <HeroPosterCard key={movie._id + '-poster'} movie={movie} />
          </AnimatePresence>
        </div>
      </div>

      {/* ── NAVIGATION ARROWS ────────────────────────────────────────────── */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center text-white border border-white/20 bg-black/30 backdrop-blur-md hover:bg-[#FF3C4E]/30 hover:border-[#FF3C4E]/50 transition-all duration-300"
      >
        <FiChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center text-white border border-white/20 bg-black/30 backdrop-blur-md hover:bg-[#FF3C4E]/30 hover:border-[#FF3C4E]/50 transition-all duration-300"
      >
        <FiChevronRight size={20} />
      </button>

      {/* ── DOTS + MINI THUMBNAILS ─────────────────────────────────────── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {movies.map((m, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className="relative group overflow-hidden transition-all duration-400"
            style={{
              width: i === current ? '2.5rem' : '0.5rem',
              height: '0.5rem',
              borderRadius: '9999px',
              background: i === current
                ? 'linear-gradient(90deg, #FF3C4E, #C2375A)'
                : 'rgba(255,255,255,0.25)',
            }}
          />
        ))}
      </div>

      {/* ── PROGRESS BAR ─────────────────────────────────────────────────── */}
      {isAutoPlaying && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/10 z-20">
          <motion.div
            key={current}
            className="h-full"
            style={{ background: 'linear-gradient(90deg, #FF3C4E, #C2375A)' }}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 7, ease: 'linear' }}
          />
        </div>
      )}
    </div>
  );
}
