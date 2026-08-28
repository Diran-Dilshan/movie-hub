import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiStar, FiPlay, FiPlus, FiCheck, FiDownload } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { getFallbackPoster } from '../utils/imageUtils';

export default function MovieCard({ movie, index = 0 }) {
  const { toggleWatchlist, isInWatchlist } = useAuth();
  const inList = isInWatchlist(movie._id);

  const qualityColors = {
    '4K': 'from-yellow-500 to-orange-500',
    'FHD': 'from-blue-500 to-cyan-500',
    'HD': 'from-green-500 to-teal-500',
    'SD': 'from-gray-500 to-gray-600',
  };

  const primaryGenre = movie.genres?.[0] || 'Drama';

  // Normalize poster URL: /original/ → /w500/ to avoid TMDB size limits
  const posterSrc = movie.poster
    ? movie.poster.replace('/t/p/original/', '/t/p/w500/')
    : null;
  const fallbackSrc = getFallbackPoster(movie.title, primaryGenre);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="group relative card hover-lift cursor-pointer"
    >
      {/* Poster — two-layer CSS bg-image bypasses TMDB hotlink/referrer blocks */}
      <div className="relative aspect-[2/3] overflow-hidden bg-[#1e2140]">

        {/* Layer 1: SVG fallback always underneath */}
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{ backgroundImage: `url("${fallbackSrc}")` }}
        />

        {/* Layer 2: real TMDB poster via CSS (no Referer = no block).
            group-hover:scale-110 gives the zoom-in hover effect. */}
        {posterSrc && (
          <div
            className="absolute inset-0 bg-center bg-cover transition-transform duration-500 group-hover:scale-110"
            style={{ backgroundImage: `url("${posterSrc}")` }}
          />
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 gradient-card opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Quality Badge */}
        {movie.quality && (
          <span className={`absolute top-2 left-2 badge text-white bg-gradient-to-r ${qualityColors[movie.quality] || qualityColors['HD']} text-[10px]`}>
            {movie.quality}
          </span>
        )}

        {/* Trending Badge */}
        {movie.isTrending && (
          <span className="absolute top-2 right-2 badge badge-quality text-[10px]">🔥 HOT</span>
        )}

        {/* Hover Actions */}
        <div className="absolute inset-0 flex flex-col items-center justify-end p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <div className="flex gap-2 mb-2">
            <Link
              to={`/watch/${movie._id}`}
              id={`play-${movie._id}`}
              className="btn-primary py-2 px-4 text-xs rounded-full"
              onClick={(e) => e.stopPropagation()}
            >
              <FiPlay size={12} fill="currentColor" />
              Play
            </Link>
            <button
              id={`watchlist-${movie._id}`}
              onClick={(e) => { e.preventDefault(); toggleWatchlist(movie._id); }}
              className={`p-2 rounded-full transition-all duration-200 ${
                inList ? 'bg-[#FF3C4E] text-white' : 'btn-ghost py-2 px-2'
              }`}
              title={inList ? 'Remove from watchlist' : 'Add to watchlist'}
            >
              {inList ? <FiCheck size={14} /> : <FiPlus size={14} />}
            </button>
          </div>

          {/* Download Link */}
          {movie.downloadUrl && movie.downloadUrl !== '#' && (
            <a href={movie.downloadUrl} className="text-[10px] text-[#8892b0] hover:text-[#FF3C4E] flex items-center gap-1 transition-colors">
              <FiDownload size={10} /> Download
            </a>
          )}
        </div>
      </div>

      {/* Card Info */}
      <Link to={`/movies/${movie._id}`} className="block p-3">
        <h3 className="text-white font-semibold text-sm truncate group-hover:text-[#FF3C4E] transition-colors">
          {movie.title}
        </h3>
        <div className="flex items-center justify-between mt-1">
          <span className="text-[#8892b0] text-xs">{movie.year}</span>
          <div className="flex items-center gap-1">
            <FiStar size={11} className="text-yellow-400" fill="currentColor" />
            <span className="text-yellow-400 text-xs font-medium">{movie.rating?.toFixed(1)}</span>
          </div>
        </div>
        {movie.genres?.length > 0 && (
          <div className="flex gap-1 mt-1.5 flex-wrap">
            {movie.genres.slice(0, 2).map(g => (
              <span key={g} className="text-[10px] text-[#8892b0] bg-[#2a2d4a] px-1.5 py-0.5 rounded">{g}</span>
            ))}
          </div>
        )}
      </Link>
    </motion.div>
  );
}
