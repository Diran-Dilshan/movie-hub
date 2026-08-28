import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  FiEye, FiEyeOff, FiFilm, FiMail, FiLock, FiUser,
  FiPlay, FiStar, FiArrowRight, FiCheckCircle
} from 'react-icons/fi';
import { getFallbackPoster, getFallbackBackdrop } from '../utils/imageUtils';

/* ── Movie backdrop data for the cinematic slideshow ─────────────────────── */
const BACKDROP_MOVIES = [
  {
    title: 'Interstellar',
    year: 2014,
    rating: 8.7,
    genre: 'Sci-Fi',
    tagline: 'Mankind was born on Earth. It was never meant to die here.',
    poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',
    accent: '#4361ee',
  },
  {
    title: 'Oppenheimer',
    year: 2023,
    rating: 8.5,
    genre: 'Drama',
    tagline: 'The world forever changes.',
    poster: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
    accent: '#d4a855',
  },
  {
    title: 'The Dark Knight',
    year: 2008,
    rating: 9.0,
    genre: 'Action',
    tagline: 'Why so serious?',
    poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/dqK9Hag1054tghRQSqLSfrkvmXA.jpg',
    accent: '#e63946',
  },
  {
    title: 'Inception',
    year: 2010,
    rating: 8.8,
    genre: 'Sci-Fi',
    tagline: 'Your mind is the scene of the crime.',
    poster: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/8ZTVqvKDQ8emSGUEMjsS4yHAiol.jpg',
    accent: '#4361ee',
  },
  {
    title: 'Dune',
    year: 2021,
    rating: 8.0,
    genre: 'Adventure',
    tagline: 'It begins.',
    poster: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/iopYFB1b6Bh7FWZh3onQhph1sih.jpg',
    accent: '#d4a855',
  },
  {
    title: 'Avatar: The Way of Water',
    year: 2022,
    rating: 7.6,
    genre: 'Sci-Fi',
    tagline: 'The ocean is just the beginning.',
    poster: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/ovM06PdF3M8wvKb06i4sjW3xoww.jpg',
    accent: '#3b82f6',
  },
  {
    title: 'The Batman',
    year: 2022,
    rating: 7.8,
    genre: 'Crime',
    tagline: 'The city needs a hero.',
    poster: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',
    backdrop: getFallbackBackdrop('The Batman', 'Crime'),
    accent: '#1d4ed8',
  },
  {
    title: 'Top Gun: Maverick',
    year: 2022,
    rating: 8.3,
    genre: 'Action',
    tagline: 'The mission is not over.',
    poster: 'https://image.tmdb.org/t/p/w500/n0YuM4f5lvGAP6MAW2kBIzugXnc.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/AaV1YIdWKnjAIAOe8UUKBFm327v.jpg',
    accent: '#f97316',
  },
  {
    title: 'Spider-Man: No Way Home',
    year: 2021,
    rating: 8.3,
    genre: 'Action',
    tagline: 'The multiverse unleashed.',
    poster: 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/iQFcwSGbZXMkeyKrxbPnwnRo5fl.jpg',
    accent: '#e63946',
  },
];

/* ── Floating particle animation ─────────────────────────────────────────── */
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 4 + 2,
            height: Math.random() * 4 + 2,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `rgba(255, 60, 78, ${Math.random() * 0.3 + 0.1})`,
          }}
          animate={{
            y: [0, -(Math.random() * 200 + 100)],
            x: [0, (Math.random() - 0.5) * 60],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: Math.random() * 8 + 6,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}

/* ── Cinema slideshow backdrop ───────────────────────────────────────────── */
function CinemaBackdrop({ current }) {
  const movie = BACKDROP_MOVIES[current];
  const [imgFailed, setImgFailed] = useState(false);
  const fallbackBackdrop = getFallbackBackdrop(movie.title, movie.genre);

  useEffect(() => { setImgFailed(false); }, [current]);

  const backdropUrl = movie.backdrop || fallbackBackdrop;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={current}
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
        className="absolute inset-0"
      >
        {/* Blurred poster base (always works) */}
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{
            backgroundImage: `url(${movie.poster})`,
            filter: 'blur(30px) brightness(0.4) saturate(1.5)',
            transform: 'scale(1.2)',
          }}
        />

        {/* Actual backdrop image on top; fallback to generated art if the remote asset fails */}
        {imgFailed ? (
          <img
            src={fallbackBackdrop}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <img
            src={backdropUrl}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            onError={() => {
              // Keep the actual TMDB image if it is valid; only fall back if the URL is broken.
              if (backdropUrl === movie.backdrop) {
                setImgFailed(true);
              }
            }}
          />
        )}

        {/* Genre-tinted color wash */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 30% 50%, ${movie.accent}35 0%, transparent 65%)`,
          }}
        />

        {/* Ken Burns slow zoom effect via CSS animation */}
        <motion.div
          className="absolute inset-0"
          animate={{ scale: [1, 1.05] }}
          transition={{ duration: 8, ease: 'linear' }}
        />

        {/* Heavy dark overlays for form readability */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to right, rgba(8,8,12,0.3) 0%, rgba(8,8,12,0.85) 55%, rgba(8,8,12,0.97) 75%, rgba(8,8,12,0.99) 100%)'
        }} />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to top, rgba(8,8,12,0.95) 0%, rgba(8,8,12,0.3) 30%, transparent 60%)'
        }} />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, rgba(8,8,12,0.7) 0%, transparent 25%)'
        }} />
      </motion.div>
    </AnimatePresence>
  );
}

/* ── Movie info overlay (bottom-left of the backdrop) ────────────────────── */
function MovieInfoOverlay({ current }) {
  const movie = BACKDROP_MOVIES[current];
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={current}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="absolute bottom-8 left-8 z-10 hidden lg:block max-w-md"
      >
        <div className="flex items-center gap-2 mb-3">
          <span
            className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white"
            style={{ background: movie.accent }}
          >
            {movie.genre}
          </span>
          <div className="flex items-center gap-1 text-yellow-400 text-xs font-semibold">
            <FiStar size={11} fill="currentColor" />
            {movie.rating}
          </div>
          <span className="text-white/40 text-xs">{movie.year}</span>
        </div>
        <h2 className="text-3xl font-black text-white mb-2 leading-tight" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}>
          {movie.title}
        </h2>
        <p className="text-white/50 text-sm italic mb-4">"{movie.tagline}"</p>
        <Link
          to={`/movies`}
          className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors group"
        >
          <FiPlay size={12} className="group-hover:text-[#FF3C4E] transition-colors" />
          <span>Browse Movies</span>
          <FiArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>
    </AnimatePresence>
  );
}

/* ── Slideshow progress dots ─────────────────────────────────────────────── */
function SlideshowDots({ total, current, autoPlayDuration }) {
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden lg:flex items-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className="relative overflow-hidden transition-all duration-500"
          style={{
            width: i === current ? 32 : 8,
            height: 8,
            borderRadius: 9999,
            background: i === current ? 'transparent' : 'rgba(255,255,255,0.2)',
          }}
        >
          {i === current && (
            <>
              <div className="absolute inset-0 rounded-full" style={{ background: 'rgba(255,60,78,0.3)' }} />
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ background: 'linear-gradient(90deg, #FF3C4E, #C2375A)', transformOrigin: 'left' }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: autoPlayDuration / 1000, ease: 'linear' }}
              />
            </>
          )}
        </div>
      ))}
    </div>
  );
}

/* ── Glassmorphic input field ────────────────────────────────────────────── */
function InputField({ icon: Icon, type = 'text', placeholder, value, onChange, id }) {
  const [show, setShow] = useState(false);
  const [focused, setFocused] = useState(false);
  const isPassword = type === 'password';

  return (
    <motion.div
      className="relative"
      animate={{ scale: focused ? 1.02 : 1 }}
      transition={{ duration: 0.2 }}
    >
      <div
        className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 pointer-events-none"
        style={{
          opacity: focused ? 1 : 0,
          background: 'linear-gradient(135deg, rgba(255,60,78,0.15), rgba(107,45,94,0.1))',
          boxShadow: '0 0 20px rgba(255,60,78,0.1)',
        }}
      />
      <Icon
        className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 ${focused ? 'text-[#FF3C4E]' : 'text-[#8892b0]'}`}
        size={16}
      />
      <input
        id={id}
        type={isPassword ? (show ? 'text' : 'password') : type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="relative w-full bg-white/[0.04] border border-white/10 rounded-xl pl-11 pr-11 py-3.5 text-white placeholder:text-white/30 outline-none focus:border-[#FF3C4E]/50 focus:bg-white/[0.06] transition-all duration-300 text-sm backdrop-blur-sm"
        required
      />
      {isPassword && (
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
        >
          {show ? <FiEyeOff size={16} /> : <FiEye size={16} />}
        </button>
      )}
    </motion.div>
  );
}

/* ── Main Auth Layout with cinematic backdrop ────────────────────────────── */
const AUTOPLAY_DURATION = 6000;

function AuthLayout({ title, subtitle, children, footer }) {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % BACKDROP_MOVIES.length);
  }, []);

  useEffect(() => {
    const id = setInterval(next, AUTOPLAY_DURATION);
    return () => clearInterval(id);
  }, [next]);

  return (
    <div className="min-h-screen flex relative overflow-hidden" style={{ background: '#08080c' }}>
      {/* ── Full-screen cinematic backdrop ──────────────────────────────── */}
      <CinemaBackdrop current={current} />
      <FloatingParticles />

      {/* ── Movie info overlay (left side) ─────────────────────────────── */}
      <MovieInfoOverlay current={current} />

      {/* ── Slideshow dots ─────────────────────────────────────────────── */}
      <SlideshowDots total={BACKDROP_MOVIES.length} current={current} autoPlayDuration={AUTOPLAY_DURATION} />

      {/* ── Form container (right side on desktop, centered on mobile) ── */}
      <div className="relative z-20 w-full flex items-center justify-center lg:justify-end px-4 sm:px-8 lg:pr-16 xl:pr-24 py-8">
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="w-full max-w-[420px]"
        >
          {/* Logo */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/" className="inline-flex items-center gap-2.5 font-bold text-2xl group">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/20 transition-transform group-hover:scale-110" style={{ background: 'linear-gradient(135deg, #FF3C4E, #C2375A)' }}>
                <FiFilm className="text-white" size={20} />
              </div>
              <span className="text-gradient text-2xl font-black tracking-tight">MovieWebPro</span>
            </Link>
          </motion.div>

          {/* Glassmorphic card */}
          <motion.div
            className="rounded-2xl p-8 sm:p-9 shadow-2xl"
            style={{
              background: 'rgba(14, 14, 20, 0.65)',
              backdropFilter: 'blur(24px) saturate(1.4)',
              WebkitBackdropFilter: 'blur(24px) saturate(1.4)',
              border: '1px solid rgba(255, 255, 255, 0.07)',
              boxShadow: '0 25px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04) inset',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <motion.h1
              className="text-2xl font-black text-white mb-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {title}
            </motion.h1>
            <motion.p
              className="text-white/40 text-sm mb-7"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              {subtitle}
            </motion.p>
            {children}
          </motion.div>

          {/* Footer link */}
          <motion.div
            className="text-center mt-5 text-sm text-white/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {footer}
          </motion.div>

          {/* Now playing indicator */}
          <motion.div
            className="mt-6 flex items-center justify-center gap-2 text-white/20 text-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <div className="flex gap-0.5">
              {[1, 2, 3].map(i => (
                <motion.div
                  key={i}
                  className="w-0.5 rounded-full bg-[#FF3C4E]"
                  animate={{ height: [3, 10, 3] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </div>
            <span>Now Streaming: <span className="text-white/40 font-medium">{BACKDROP_MOVIES[current].title}</span></span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

/* ── Divider ─────────────────────────────────────────────────────────────── */
function Divider({ text }) {
  return (
    <div className="flex items-center gap-3 my-5">
      <div className="flex-1 h-px bg-white/10" />
      <span className="text-white/25 text-xs font-medium uppercase tracking-wider">{text}</span>
      <div className="flex-1 h-px bg-white/10" />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   LOGIN PAGE
   ══════════════════════════════════════════════════════════════════════════ */
export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form);
      toast.success('Welcome back! 🎬');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to continue your cinematic journey"
      footer={<>Don't have an account? <Link to="/register" className="text-[#FF3C4E] hover:text-[#ff6472] font-semibold transition-colors">Sign Up Free</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <InputField id="login-email" icon={FiMail} type="email" placeholder="Email address" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <InputField id="login-password" icon={FiLock} type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer group">
            <input type="checkbox" className="w-3.5 h-3.5 rounded border-white/20 bg-white/5 text-[#FF3C4E] focus:ring-[#FF3C4E]/30 focus:ring-offset-0 cursor-pointer" />
            <span className="text-xs text-white/35 group-hover:text-white/50 transition-colors">Remember me</span>
          </label>
          <Link to="/forgot-password" className="text-xs text-[#FF3C4E]/80 hover:text-[#FF3C4E] transition-colors">Forgot password?</Link>
        </div>

        <motion.button
          id="login-submit"
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-xl font-bold text-white text-sm flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            background: 'linear-gradient(135deg, #FF3C4E, #C2375A)',
            boxShadow: '0 8px 25px rgba(255,60,78,0.3)',
          }}
          whileHover={{ scale: 1.02, boxShadow: '0 12px 35px rgba(255,60,78,0.4)' }}
          whileTap={{ scale: 0.98 }}
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <FiPlay size={14} fill="currentColor" />
              Sign In
            </>
          )}
        </motion.button>

        <Divider text="demo access" />

        {/* Demo credentials — styled as quick-login buttons */}
        <div className="grid grid-cols-2 gap-2">
          <motion.button
            type="button"
            onClick={() => { setForm({ email: 'user@moviehub.com', password: 'user123' }); }}
            className="py-2.5 px-3 rounded-lg border border-white/8 bg-white/[0.03] text-xs text-white/50 hover:text-white hover:border-white/15 hover:bg-white/[0.06] transition-all duration-300 flex items-center justify-center gap-1.5"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <FiUser size={11} />
            User Demo
          </motion.button>
          <motion.button
            type="button"
            onClick={() => { setForm({ email: 'admin@moviehub.com', password: 'admin123' }); }}
            className="py-2.5 px-3 rounded-lg border border-white/8 bg-white/[0.03] text-xs text-white/50 hover:text-white hover:border-[#FF3C4E]/30 hover:bg-[#FF3C4E]/5 transition-all duration-300 flex items-center justify-center gap-1.5"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <FiStar size={11} />
            Admin Demo
          </motion.button>
        </div>
      </form>
    </AuthLayout>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   REGISTER PAGE
   ══════════════════════════════════════════════════════════════════════════ */
export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form);
      toast.success('Account created! Welcome! 🎉');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  /* Password strength indicator */
  const pwStrength = form.password.length === 0 ? 0
    : form.password.length < 4 ? 1
    : form.password.length < 6 ? 2
    : form.password.length < 8 ? 3 : 4;
  const pwColors = ['', '#e63946', '#f9a825', '#06d6a0', '#06d6a0'];
  const pwLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join millions of movie lovers worldwide"
      footer={<>Already have an account? <Link to="/login" className="text-[#FF3C4E] hover:text-[#ff6472] font-semibold transition-colors">Sign In</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <InputField id="register-name" icon={FiUser} placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <InputField id="register-email" icon={FiMail} type="email" placeholder="Email address" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <div>
          <InputField id="register-password" icon={FiLock} type="password" placeholder="Password (min 6 chars)" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          {/* Password strength bar */}
          {form.password.length > 0 && (
            <motion.div
              className="mt-2 flex items-center gap-2"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
            >
              <div className="flex-1 flex gap-1">
                {[1, 2, 3, 4].map(i => (
                  <div
                    key={i}
                    className="h-1 flex-1 rounded-full transition-all duration-300"
                    style={{
                      background: i <= pwStrength ? pwColors[pwStrength] : 'rgba(255,255,255,0.08)',
                    }}
                  />
                ))}
              </div>
              <span className="text-[10px] font-medium" style={{ color: pwColors[pwStrength] }}>
                {pwLabels[pwStrength]}
              </span>
            </motion.div>
          )}
        </div>

        {/* Feature bullets */}
        <div className="py-2 space-y-1.5">
          {['Unlimited streaming in 4K', 'Download for offline viewing', 'No ads, no interruptions'].map((feat, i) => (
            <motion.div
              key={feat}
              className="flex items-center gap-2 text-xs text-white/30"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
            >
              <FiCheckCircle size={12} className="text-[#FF3C4E]/60" />
              {feat}
            </motion.div>
          ))}
        </div>

        <motion.button
          id="register-submit"
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-xl font-bold text-white text-sm flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            background: 'linear-gradient(135deg, #FF3C4E, #C2375A)',
            boxShadow: '0 8px 25px rgba(255,60,78,0.3)',
          }}
          whileHover={{ scale: 1.02, boxShadow: '0 12px 35px rgba(255,60,78,0.4)' }}
          whileTap={{ scale: 0.98 }}
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <FiArrowRight size={14} />
              Create Account
            </>
          )}
        </motion.button>

        <p className="text-[10px] text-white/20 text-center leading-relaxed">
          By creating an account, you agree to our <span className="text-white/35 hover:text-white/50 cursor-pointer">Terms</span> and <span className="text-white/35 hover:text-white/50 cursor-pointer">Privacy Policy</span>.
        </p>
      </form>
    </AuthLayout>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   FORGOT PASSWORD PAGE
   ══════════════════════════════════════════════════════════════════════════ */
export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { authAPI } = await import('../services/api');
      await authAPI.forgotPassword({ email });
      setSent(true);
      toast.success('Reset instructions sent!');
    } catch (err) {
      toast.error('Error sending reset email');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Forgot Password"
      subtitle="We'll send you reset instructions"
      footer={<><Link to="/login" className="text-[#FF3C4E] hover:text-[#ff6472] font-semibold transition-colors">← Back to Login</Link></>}
    >
      {sent ? (
        <motion.div
          className="text-center py-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <motion.div
            className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, rgba(255,60,78,0.15), rgba(107,45,94,0.15))' }}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-3xl">✉️</span>
          </motion.div>
          <p className="text-white font-semibold mb-1">Check your email</p>
          <p className="text-white/40 text-sm">We've sent password reset instructions to your email address.</p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField id="forgot-email" icon={FiMail} type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} />
          <motion.button
            id="forgot-submit"
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl font-bold text-white text-sm flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: 'linear-gradient(135deg, #FF3C4E, #C2375A)',
              boxShadow: '0 8px 25px rgba(255,60,78,0.3)',
            }}
            whileHover={{ scale: 1.02, boxShadow: '0 12px 35px rgba(255,60,78,0.4)' }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              'Send Reset Link'
            )}
          </motion.button>
        </form>
      )}
    </AuthLayout>
  );
}
