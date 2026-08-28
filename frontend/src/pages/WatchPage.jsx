import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { moviesAPI } from '../services/api';
import VideoPlayer from '../components/VideoPlayer';
import { FiArrowLeft, FiDownload, FiStar, FiHeart, FiShare2 } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

export default function WatchPage() {
  const { id } = useParams();
  const { toggleWatchlist, isInWatchlist } = useAuth();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    moviesAPI.getById(id)
      .then(({ data }) => setMovie(data.movie))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-[#FF3C4E] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#8892b0]">Loading stream...</p>
      </div>
    </div>
  );

  if (!movie) return (
    <div className="min-h-screen flex items-center justify-center text-center">
      <div>
        <p className="text-[#8892b0] mb-4">Movie not found.</p>
        <Link to="/movies" className="btn-primary">Browse Movies</Link>
      </div>
    </div>
  );

  const inList = isInWatchlist(movie._id);

  return (
    <div className="min-h-screen bg-black">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-4 glass-dark border-b border-white/5">
        <Link to={`/movies/${id}`} className="flex items-center gap-2 text-[#8892b0] hover:text-white transition-colors text-sm">
          <FiArrowLeft size={16} />
          Back
        </Link>
        <div className="text-white font-semibold truncate max-w-xs text-sm sm:text-base">{movie.title}</div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => toggleWatchlist(movie._id)}
            className={`p-2 rounded-full transition-all ${inList ? 'text-[#FF3C4E]' : 'text-[#8892b0] hover:text-[#FF3C4E]'}`}
            title="Add to Watchlist"
          >
            <FiHeart size={18} fill={inList ? 'currentColor' : 'none'} />
          </button>
          {movie.downloadUrl && (
            <a href={movie.downloadUrl} id={`watch-download-${movie._id}`} className="p-2 rounded-full text-[#8892b0] hover:text-white transition-colors" title="Download">
              <FiDownload size={18} />
            </a>
          )}
        </div>
      </div>

      {/* Player */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-5xl mx-auto px-4 sm:px-6 py-6"
      >
        <VideoPlayer
          src={movie.streamUrl}
          poster={movie.backdrop || movie.poster}
          title={movie.title}
        />

        {/* Movie Meta under player */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <h1 className="text-2xl font-black text-white mb-1">{movie.title}</h1>
            <div className="flex items-center gap-3 text-sm text-[#8892b0] mb-3">
              <span className="flex items-center gap-1 text-yellow-400">
                <FiStar size={13} fill="currentColor" />{movie.rating?.toFixed(1)}
              </span>
              <span>{movie.year}</span>
              <span>{movie.duration}</span>
              {movie.quality && <span className="badge badge-quality">{movie.quality}</span>}
            </div>
            <p className="text-[#8892b0] text-sm leading-relaxed">{movie.plot}</p>
          </div>

          <div className="space-y-4">
            {/* Genre */}
            <div>
              <p className="text-xs text-[#8892b0] uppercase tracking-wider mb-2">Genre</p>
              <div className="flex flex-wrap gap-2">
                {movie.genres?.map(g => (
                  <Link key={g} to={`/movies?genre=${g}`} className="badge bg-[#1e2140] text-[#ccd6f6] border border-[#2a2d4a] hover:border-[#FF3C4E] transition-colors">
                    {g}
                  </Link>
                ))}
              </div>
            </div>

            {/* Download Options */}
            {movie.downloadFormats?.length > 0 && (
              <div>
                <p className="text-xs text-[#8892b0] uppercase tracking-wider mb-2">Download</p>
                <div className="flex flex-wrap gap-2">
                  {movie.downloadFormats.map((f, i) => (
                    <a key={i} href={f.url} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1e2140] rounded-lg border border-[#2a2d4a] hover:border-[#FF3C4E] transition-colors text-xs text-white">
                      <FiDownload size={11} />
                      {f.format} · {f.size}
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Subtitles */}
            {movie.subtitles?.length > 0 && (
              <div>
                <p className="text-xs text-[#8892b0] uppercase tracking-wider mb-2">Subtitles</p>
                <div className="flex flex-wrap gap-2">
                  {movie.subtitles.map((s, i) => (
                    <span key={i} className="px-2.5 py-1 bg-[#1e2140] rounded border border-[#2a2d4a] text-xs text-[#ccd6f6]">{s.language}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
