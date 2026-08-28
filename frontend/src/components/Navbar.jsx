import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiSearch, FiX, FiBell, FiUser, FiLogOut, FiHeart,
  FiSettings, FiBarChart2, FiMenu, FiFilm
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/movies?search=${encodeURIComponent(search.trim())}`);
      setSearch('');
      setSearchOpen(false);
    }
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/movies', label: 'Movies' },
    { to: '/ratings', label: 'Ratings' },
    { to: '/movies?genre=Action', label: 'Action' },
    { to: '/movies?genre=Sci-Fi', label: 'Sci-Fi' },
    { to: '/movies?genre=Drama', label: 'Drama' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-dark shadow-lg shadow-black/30' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shadow-lg animate-pulse-glow">
              <FiFilm className="text-white" size={16} />
            </div>
            <span className="text-gradient hidden sm:block">MovieWebPro</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors hover:text-[#FF3C4E] ${
                  location.pathname === link.to ? 'text-[#FF3C4E]' : 'text-[#8892b0]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <AnimatePresence>
              {searchOpen ? (
                <motion.form
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 220, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  onSubmit={handleSearch}
                  className="relative overflow-hidden"
                >
                  <input
                    autoFocus
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search movies..."
                    className="w-full bg-[#1e2140] border border-[#2a2d4a] rounded-full px-4 py-1.5 text-sm text-white placeholder:text-[#8892b0] outline-none focus:border-[#FF3C4E] transition-colors"
                  />
                  <button type="button" onClick={() => setSearchOpen(false)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8892b0] hover:text-white">
                    <FiX size={14} />
                  </button>
                </motion.form>
              ) : (
                <button onClick={() => setSearchOpen(true)} className="p-2 text-[#8892b0] hover:text-[#FF3C4E] transition-colors">
                  <FiSearch size={18} />
                </button>
              )}
            </AnimatePresence>

            {user ? (
              <>
                {/* Profile dropdown */}
                <div ref={profileRef} className="relative">
                  <button
                    id="profile-btn"
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 p-1 rounded-full hover:bg-white/10 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-sm">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                  </button>

                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="absolute right-0 top-12 w-52 glass-dark rounded-xl shadow-2xl overflow-hidden"
                      >
                        <div className="px-4 py-3 border-b border-[#2a2d4a]">
                          <p className="font-semibold text-white text-sm">{user.name}</p>
                          <p className="text-xs text-[#8892b0]">{user.email}</p>
                        </div>
                        <div className="py-1">
                          <DropdownItem to="/profile" icon={<FiHeart size={14} />} label="My Watchlist" onClick={() => setProfileOpen(false)} />
                          {user.role === 'admin' && (
                            <DropdownItem to="/admin" icon={<FiBarChart2 size={14} />} label="Admin Dashboard" onClick={() => setProfileOpen(false)} />
                          )}
                          <button
                            onClick={() => { logout(); setProfileOpen(false); }}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                          >
                            <FiLogOut size={14} />
                            Logout
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-ghost text-sm py-1.5 px-4">Login</Link>
                <Link to="/register" className="btn-primary text-sm py-1.5 px-4 hidden sm:flex">Sign Up</Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-[#8892b0] hover:text-white">
              {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden border-t border-[#2a2d4a] py-4"
            >
              {navLinks.map(link => (
                <Link key={link.to} to={link.to} className="block py-2.5 px-2 text-[#8892b0] hover:text-[#FF3C4E] transition-colors text-sm font-medium">
                  {link.label}
                </Link>
              ))}
              {!user && (
                <div className="flex gap-2 mt-3">
                  <Link to="/login" className="btn-ghost text-sm py-1.5 px-4 flex-1 text-center">Login</Link>
                  <Link to="/register" className="btn-primary text-sm py-1.5 px-4 flex-1 justify-center">Sign Up</Link>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

function DropdownItem({ to, icon, label, onClick }) {
  return (
    <Link to={to} onClick={onClick} className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#ccd6f6] hover:bg-white/10 transition-colors">
      {icon}
      {label}
    </Link>
  );
}
