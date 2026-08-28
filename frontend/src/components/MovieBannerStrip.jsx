import { useEffect, useState } from 'react';
import { moviesAPI } from '../services/api';
import { Link } from 'react-router-dom';
import { FiStar, FiPlay, FiTrendingUp } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { getFallbackPoster } from '../utils/imageUtils';

/* ── Quality badge colours ─────────────────────────────────────────────── */
const QUALITY_STYLE = {
  '4K':  { bg: 'linear-gradient(135deg,#FF3C4E,#C2375A)',  shadow: 'rgba(255,60,78,0.6)'  },
  'FHD': { bg: 'linear-gradient(135deg,#6B2D5E,#a0449e)',  shadow: 'rgba(107,45,94,0.6)'  },
  'HD':  { bg: 'linear-gradient(135deg,#1a4fa0,#2a80e0)',  shadow: 'rgba(42,128,224,0.5)' },
  'SD':  { bg: 'rgba(255,255,255,0.12)',                    shadow: 'transparent'           },
};

/* ── Individual scrolling poster card ─────────────────────────────────── */
function PosterCard({ movie }) {
  const [hovered, setHovered] = useState(false);
  const qs = QUALITY_STYLE[movie.quality] || QUALITY_STYLE['HD'];
  const primaryGenre = movie.genres?.[0] || 'Film';

  return (
    <Link
      to={`/movies/${movie._id}`}
      className="poster-strip-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title={movie.title}
    >
      {/* ── Poster image — two-layer CSS to bypass TMDB hotlink restrictions ── */}
      <div className="poster-strip-img-wrap">
        {/* Layer 1: SVG fallback underneath */}
        <div
          className="poster-strip-img"
          style={{ backgroundImage: `url("${getFallbackPoster(movie.title, primaryGenre)}")`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        {/* Layer 2: real TMDB poster on top via CSS */}
        {movie.poster && (
          <div
            className="poster-strip-img"
            style={{
              backgroundImage: `url("${movie.poster.replace('/t/p/original/', '/t/p/w500/')}")`  ,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              position: 'absolute',
              inset: 0,
            }}
          />
        )}

        {/* Dark scrim — always visible at bottom, stronger on hover */}
        <div className={`poster-strip-scrim ${hovered ? 'poster-strip-scrim-hovered' : ''}`} />

        {/* Play button shown on hover */}
        {hovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            className="poster-strip-play"
          >
            <FiPlay size={18} fill="currentColor" />
          </motion.div>
        )}

        {/* Quality badge — top-left */}
        {movie.quality && (
          <span
            className="poster-strip-quality"
            style={{ background: qs.bg, boxShadow: `0 2px 8px ${qs.shadow}` }}
          >
            {movie.quality}
          </span>
        )}

        {/* Trending fire badge — top-right */}
        {movie.isTrending && (
          <span className="poster-strip-hot">🔥</span>
        )}
      </div>

      {/* ── Info below poster ── */}
      <div className={`poster-strip-info ${hovered ? 'poster-strip-info-hovered' : ''}`}>
        <p className="poster-strip-title">{movie.title}</p>
        <div className="poster-strip-meta">
          {movie.rating > 0 && (
            <span className="poster-strip-rating">
              <FiStar size={9} fill="currentColor" /> {movie.rating.toFixed(1)}
            </span>
          )}
          {movie.year && (
            <span className="poster-strip-year">{movie.year}</span>
          )}
        </div>
      </div>
    </Link>
  );
}

/* ── Main MovieBannerStrip ─────────────────────────────────────────────── */
export default function MovieBannerStrip() {
  const [movies, setMovies] = useState([]);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    moviesAPI.getAll({ limit: 20, sort: 'popular' })
      .then(res => setMovies(res?.data?.movies || []))
      .catch(() => {});
  }, []);

  if (movies.length === 0) return null;

  /* Triple for seamless infinite scroll */
  const items = [...movies, ...movies, ...movies];

  return (
    <section className="poster-strip-section">
      {/* ── Section header ── */}
      <div className="poster-strip-header">
        <div className="poster-strip-header-left">
          <div className="poster-strip-header-icon">
            <FiTrendingUp size={16} />
          </div>
          <span className="poster-strip-header-title">Now Streaming</span>
          <span className="poster-strip-header-sub">· All Movies</span>
        </div>
        <Link to="/movies" className="poster-strip-header-link">
          Browse All →
        </Link>
      </div>

      {/* ── Scrolling track wrapper ── */}
      <div
        className="poster-strip-viewport"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Edge fades */}
        <div className="poster-strip-fade poster-strip-fade-left" />
        <div className="poster-strip-fade poster-strip-fade-right" />

        {/* Scrolling track */}
        <div className={`poster-strip-track ${isPaused ? 'poster-strip-track-paused' : ''}`}>
          {items.map((movie, i) => (
            <PosterCard key={`${movie._id}-${i}`} movie={movie} />
          ))}
        </div>
      </div>
    </section>
  );
}
