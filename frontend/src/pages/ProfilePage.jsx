import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usersAPI } from '../services/api';
import MovieCard from '../components/MovieCard';
import { MovieCardSkeleton } from '../components/Skeleton';
import { motion } from 'framer-motion';
import { FiHeart, FiUser, FiLogOut, FiBell, FiSettings } from 'react-icons/fi';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [watchlist, setWatchlist] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('watchlist');

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    const load = async () => {
      try {
        const [wlRes, notifRes] = await Promise.all([
          usersAPI.getWatchlist(),
          usersAPI.getNotifications(),
        ]);
        setWatchlist(wlRes.data.watchlist);
        setNotifications(notifRes.data.notifications);
      } catch { /* ignore */ }
      finally { setLoading(false); }
    };
    load();
  }, [user, navigate]);

  const handleLogout = () => { logout(); navigate('/'); };

  const tabs = [
    { id: 'watchlist', label: 'Watchlist', icon: <FiHeart size={15} />, count: watchlist.length },
    { id: 'notifications', label: 'Notifications', icon: <FiBell size={15} />, count: notifications.filter(n => !n.read).length },
    { id: 'account', label: 'Account', icon: <FiUser size={15} /> },
  ];

  if (!user) return null;

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Profile Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-6 mb-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center text-white text-3xl font-black shadow-lg animate-pulse-glow">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div className="text-center sm:text-left flex-1">
              <h1 className="text-2xl font-black text-white">{user.name}</h1>
              <p className="text-[#8892b0]">{user.email}</p>
              <div className="flex items-center gap-2 mt-2 justify-center sm:justify-start">
                <span className={`badge ${user.role === 'admin' ? 'badge-quality' : 'bg-[#1e2140] text-[#ccd6f6] border border-[#2a2d4a]'}`}>
                  {user.role === 'admin' ? '👑 Admin' : '👤 Member'}
                </span>
                <span className="badge bg-[#1e2140] text-[#ccd6f6] border border-[#2a2d4a]">
                  {watchlist.length} in watchlist
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              {user.role === 'admin' && (
                <Link to="/admin" className="btn-ghost py-2 px-4 text-sm">Dashboard</Link>
              )}
              <button onClick={handleLogout} className="btn-ghost py-2 px-4 text-sm text-red-400 border-red-400/30 hover:bg-red-500/10">
                <FiLogOut size={14} />
                Logout
              </button>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-[#2a2d4a] pb-0">
          {tabs.map(tab => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all duration-200 ${
                activeTab === tab.id
                  ? 'border-[#FF3C4E] text-[#FF3C4E]'
                  : 'border-transparent text-[#8892b0] hover:text-white'
              }`}
            >
              {tab.icon}
              {tab.label}
              {tab.count > 0 && (
                <span className={`w-5 h-5 rounded-full text-xs flex items-center justify-center ${
                  activeTab === tab.id ? 'bg-[#FF3C4E] text-white' : 'bg-[#2a2d4a] text-[#8892b0]'
                }`}>{tab.count}</span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Panels */}
        {activeTab === 'watchlist' && (
          <div>
            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {Array(5).fill(0).map((_, i) => <MovieCardSkeleton key={i} />)}
              </div>
            ) : watchlist.length === 0 ? (
              <div className="text-center py-20">
                <FiHeart className="mx-auto text-[#2a2d4a] mb-4" size={48} />
                <h3 className="text-xl font-bold text-white mb-2">Your watchlist is empty</h3>
                <p className="text-[#8892b0] mb-4">Start adding movies to keep track of what you want to watch.</p>
                <Link to="/movies" className="btn-primary">Browse Movies</Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {watchlist.map((m, i) => <MovieCard key={m._id} movie={m} index={i} />)}
              </div>
            )}
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-3 max-w-2xl">
            {notifications.length === 0 ? (
              <div className="text-center py-16 text-[#8892b0]">
                <FiBell className="mx-auto mb-3 text-[#2a2d4a]" size={40} />
                <p>No notifications yet.</p>
              </div>
            ) : notifications.map((n, i) => (
              <div key={i} className={`card p-4 border ${n.read ? 'opacity-60' : 'border-[#FF3C4E]/30'}`}>
                <div className="flex items-start gap-3">
                  {!n.read && <div className="w-2 h-2 rounded-full bg-[#FF3C4E] mt-1.5 flex-shrink-0" />}
                  <div>
                    <p className="text-[#ccd6f6] text-sm">{n.message}</p>
                    <p className="text-[#8892b0] text-xs mt-1">{new Date(n.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'account' && (
          <div className="max-w-lg">
            <div className="card p-6 space-y-4">
              <h2 className="text-lg font-bold text-white">Account Details</h2>
              {[
                { label: 'Full Name', value: user.name },
                { label: 'Email', value: user.email },
                { label: 'Account Type', value: user.role === 'admin' ? 'Administrator' : 'Standard Member' },
                { label: 'Member Since', value: new Date(user.createdAt || Date.now()).toLocaleDateString() },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center py-3 border-b border-[#2a2d4a] last:border-0">
                  <span className="text-[#8892b0] text-sm">{label}</span>
                  <span className="text-white text-sm font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
