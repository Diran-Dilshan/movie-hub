import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { moviesAPI, usersAPI } from '../services/api';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import {
  FiFilm, FiUsers, FiEye, FiDownload, FiTrendingUp,
  FiPlus, FiEdit2, FiTrash2, FiX, FiStar, FiBarChart2
} from 'react-icons/fi';
import { handlePosterError, getFallbackPoster } from '../utils/imageUtils';

const CHART_COLORS = ['#FF3C4E', '#C2375A', '#6B2D5E', '#8892b0', '#FF6472', '#3a3d5a'];

function StatCard({ icon, label, value, color = '#FF3C4E', delta }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-5">
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}20` }}>
          <span style={{ color }}>{icon}</span>
        </div>
        {delta && <span className="text-green-400 text-xs font-medium">+{delta}%</span>}
      </div>
      <p className="text-[#8892b0] text-xs uppercase tracking-wider">{label}</p>
      <p className="text-2xl font-black text-white mt-1">{typeof value === 'number' ? value.toLocaleString() : value}</p>
    </motion.div>
  );
}

function MovieFormModal({ movie, onClose, onSave }) {
  const [form, setForm] = useState(movie || {
    title: '', year: new Date().getFullYear(), rating: 7, plot: '', genres: [],
    director: '', language: 'English', poster: '', backdrop: '', streamUrl: '',
    downloadUrl: '', quality: 'HD', isFeatured: false, isTrending: false
  });
  const [saving, setSaving] = useState(false);
  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (movie?._id) {
        await moviesAPI.update(movie._id, form);
        toast.success('Movie updated!');
      } else {
        await moviesAPI.create(form);
        toast.success('Movie added!');
      }
      onSave();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving movie');
    } finally {
      setSaving(false);
    }
  };

  const inputClass = "w-full bg-[#141528] border border-[#2a2d4a] rounded-lg px-3 py-2 text-white placeholder:text-[#8892b0] outline-none focus:border-[#FF3C4E] transition-colors text-sm";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-[#2a2d4a]">
          <h2 className="text-xl font-bold text-white">{movie?._id ? 'Edit Movie' : 'Add New Movie'}</h2>
          <button onClick={onClose} className="p-2 text-[#8892b0] hover:text-white transition-colors"><FiX size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-xs text-[#8892b0] mb-1 block uppercase tracking-wider">Title *</label>
              <input className={inputClass} value={form.title} onChange={e => setF('title', e.target.value)} placeholder="Movie title" required />
            </div>
            <div>
              <label className="text-xs text-[#8892b0] mb-1 block uppercase tracking-wider">Year</label>
              <input className={inputClass} type="number" value={form.year} onChange={e => setF('year', +e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-[#8892b0] mb-1 block uppercase tracking-wider">Rating (0-10)</label>
              <input className={inputClass} type="number" step="0.1" min="0" max="10" value={form.rating} onChange={e => setF('rating', +e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-[#8892b0] mb-1 block uppercase tracking-wider">Quality</label>
              <select className={inputClass} value={form.quality} onChange={e => setF('quality', e.target.value)}>
                {['SD', 'HD', 'FHD', '4K'].map(q => <option key={q} value={q}>{q}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-[#8892b0] mb-1 block uppercase tracking-wider">Language</label>
              <input className={inputClass} value={form.language} onChange={e => setF('language', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-[#8892b0] mb-1 block uppercase tracking-wider">Director</label>
              <input className={inputClass} value={form.director} onChange={e => setF('director', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-[#8892b0] mb-1 block uppercase tracking-wider">Duration</label>
              <input className={inputClass} value={form.duration || ''} onChange={e => setF('duration', e.target.value)} placeholder="e.g. 2h 15m" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs text-[#8892b0] mb-1 block uppercase tracking-wider">Plot</label>
              <textarea className={inputClass} rows={3} value={form.plot} onChange={e => setF('plot', e.target.value)} placeholder="Movie plot..." />
            </div>
            <div>
              <label className="text-xs text-[#8892b0] mb-1 block uppercase tracking-wider">Poster URL</label>
              <input className={inputClass} value={form.poster} onChange={e => setF('poster', e.target.value)} placeholder="https://..." />
            </div>
            <div>
              <label className="text-xs text-[#8892b0] mb-1 block uppercase tracking-wider">Backdrop URL</label>
              <input className={inputClass} value={form.backdrop} onChange={e => setF('backdrop', e.target.value)} placeholder="https://..." />
            </div>
            <div>
              <label className="text-xs text-[#8892b0] mb-1 block uppercase tracking-wider">Stream URL (HLS .m3u8)</label>
              <input className={inputClass} value={form.streamUrl} onChange={e => setF('streamUrl', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-[#8892b0] mb-1 block uppercase tracking-wider">Download URL</label>
              <input className={inputClass} value={form.downloadUrl} onChange={e => setF('downloadUrl', e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs text-[#8892b0] mb-1 block uppercase tracking-wider">Genres (comma-separated)</label>
              <input
                className={inputClass}
                value={Array.isArray(form.genres) ? form.genres.join(', ') : form.genres}
                onChange={e => setF('genres', e.target.value.split(',').map(g => g.trim()).filter(Boolean))}
                placeholder="Action, Sci-Fi, Drama"
              />
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isFeatured} onChange={e => setF('isFeatured', e.target.checked)} className="accent-[#FF3C4E]" />
                <span className="text-sm text-[#ccd6f6]">Featured</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isTrending} onChange={e => setF('isTrending', e.target.checked)} className="accent-[#FF3C4E]" />
                <span className="text-sm text-[#ccd6f6]">Trending</span>
              </label>
            </div>
          </div>
          <div className="flex gap-3 pt-4 border-t border-[#2a2d4a]">
            <button type="submit" disabled={saving} className="btn-primary py-2.5 px-6 disabled:opacity-50">
              {saving ? 'Saving...' : (movie?._id ? 'Update Movie' : 'Add Movie')}
            </button>
            <button type="button" onClick={onClose} className="btn-ghost py-2.5 px-6">Cancel</button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState(null);
  const [movies, setMovies] = useState([]);
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('analytics');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editMovie, setEditMovie] = useState(null);

  useEffect(() => {
    if (!user || user.role !== 'admin') { navigate('/'); return; }
    loadData();
  }, [user]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [aRes, mRes, uRes] = await Promise.all([
        moviesAPI.getAnalytics(),
        moviesAPI.getAll({ limit: 100 }),
        usersAPI.getAllUsers(),
      ]);
      setAnalytics(aRes.data.analytics);
      setMovies(mRes.data.movies);
      setUsers(uRes.data.users);
    } catch (err) {
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this movie?')) return;
    try {
      await moviesAPI.delete(id);
      toast.success('Movie deleted');
      loadData();
    } catch {
      toast.error('Error deleting movie');
    }
  };

  const tabs = [
    { id: 'analytics', label: 'Analytics', icon: <FiBarChart2 size={15} /> },
    { id: 'movies', label: 'Movies', icon: <FiFilm size={15} /> },
    { id: 'users', label: 'Users', icon: <FiUsers size={15} /> },
  ];

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-white">Admin Dashboard</h1>
            <p className="text-[#8892b0] text-sm">Manage movies, users, and analytics</p>
          </div>
          {activeTab === 'movies' && (
            <button onClick={() => { setEditMovie(null); setShowForm(true); }} className="btn-primary">
              <FiPlus size={16} />
              Add Movie
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-[#2a2d4a]">
          {tabs.map(tab => (
            <button
              key={tab.id}
              id={`admin-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                activeTab === tab.id ? 'border-[#FF3C4E] text-[#FF3C4E]' : 'border-transparent text-[#8892b0] hover:text-white'
              }`}
            >
              {tab.icon}{tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-[#FF3C4E] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            {/* Analytics Tab */}
            {activeTab === 'analytics' && analytics && (
              <div className="space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatCard icon={<FiFilm size={20} />} label="Total Movies" value={analytics.totalMovies} color="#FF3C4E" />
                  <StatCard icon={<FiEye size={20} />} label="Total Views" value={analytics.totalViews} color="#C2375A" delta="12" />
                  <StatCard icon={<FiDownload size={20} />} label="Total Downloads" value={analytics.totalDownloads} color="#6B2D5E" delta="8" />
                  <StatCard icon={<FiUsers size={20} />} label="Registered Users" value={users.length} color="#8892b0" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Genre Distribution */}
                  <div className="card p-5">
                    <h3 className="text-white font-semibold mb-4">Genre Distribution</h3>
                    <ResponsiveContainer width="100%" height={240}>
                      <PieChart>
                        <Pie data={analytics.genreStats} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="count" nameKey="_id">
                          {analytics.genreStats.map((_, i) => (
                            <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ background: '#1e2140', border: '1px solid #2a2d4a', borderRadius: 8, color: '#ccd6f6' }} />
                        <Legend formatter={(v) => <span style={{ color: '#8892b0', fontSize: 12 }}>{v}</span>} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Top Movies */}
                  <div className="card p-5">
                    <h3 className="text-white font-semibold mb-4">Top Movies by Views</h3>
                    <ResponsiveContainer width="100%" height={240}>
                      <BarChart data={analytics.topMovies} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="#2a2d4a" />
                        <XAxis type="number" tick={{ fill: '#8892b0', fontSize: 11 }} />
                        <YAxis type="category" dataKey="title" tick={{ fill: '#8892b0', fontSize: 10 }} width={80} />
                        <Tooltip contentStyle={{ background: '#1e2140', border: '1px solid #2a2d4a', borderRadius: 8, color: '#ccd6f6' }} />
                        <Bar dataKey="views" fill="#FF3C4E" radius={[0, 4, 4, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Monthly views line chart */}
                {analytics.monthlyViews?.length > 0 && (
                  <div className="card p-5">
                    <h3 className="text-white font-semibold mb-4">Monthly Views</h3>
                    <ResponsiveContainer width="100%" height={200}>
                      <LineChart data={analytics.monthlyViews}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#2a2d4a" />
                        <XAxis dataKey="_id" tick={{ fill: '#8892b0', fontSize: 11 }} />
                        <YAxis tick={{ fill: '#8892b0', fontSize: 11 }} />
                        <Tooltip contentStyle={{ background: '#1e2140', border: '1px solid #2a2d4a', borderRadius: 8, color: '#ccd6f6' }} />
                        <Line type="monotone" dataKey="views" stroke="#FF3C4E" strokeWidth={2} dot={{ fill: '#FF3C4E', r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            )}

            {/* Movies Management Tab */}
            {activeTab === 'movies' && (
              <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#2a2d4a]">
                        {['Poster', 'Title', 'Year', 'Genre', 'Rating', 'Views', 'Quality', 'Actions'].map(h => (
                          <th key={h} className="text-left px-4 py-3 text-xs text-[#8892b0] uppercase tracking-wider font-semibold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {movies.map((m, i) => (
                        <motion.tr
                          key={m._id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: i * 0.02 }}
                          className="border-b border-[#1e2140] hover:bg-[#1e2140]/50 transition-colors"
                        >
                          <td className="px-4 py-3">
                            <img
                              src={m.poster || getFallbackPoster(m.title, m.genres?.[0])}
                              alt={m.title}
                              className="w-10 h-14 object-cover rounded"
                              onError={(e) => handlePosterError(e, m.title, m.genres?.[0])}
                            />
                          </td>
                          <td className="px-4 py-3">
                            <p className="text-white font-medium truncate max-w-[160px]">{m.title}</p>
                            {m.isFeatured && <span className="text-[10px] text-[#FF3C4E]">Featured</span>}
                          </td>
                          <td className="px-4 py-3 text-[#8892b0]">{m.year}</td>
                          <td className="px-4 py-3">
                            <div className="flex flex-wrap gap-1">
                              {m.genres?.slice(0, 2).map(g => (
                                <span key={g} className="text-[10px] bg-[#2a2d4a] text-[#ccd6f6] px-1.5 py-0.5 rounded">{g}</span>
                              ))}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1 text-yellow-400 text-xs">
                              <FiStar size={11} fill="currentColor" />{m.rating?.toFixed(1)}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-[#8892b0] text-xs">{m.views?.toLocaleString()}</td>
                          <td className="px-4 py-3"><span className="badge badge-quality text-[10px]">{m.quality}</span></td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              <button
                                id={`edit-movie-${m._id}`}
                                onClick={() => { setEditMovie(m); setShowForm(true); }}
                                className="p-1.5 text-[#8892b0] hover:text-white hover:bg-[#2a2d4a] rounded transition-all"
                                title="Edit"
                              >
                                <FiEdit2 size={14} />
                              </button>
                              <button
                                id={`delete-movie-${m._id}`}
                                onClick={() => handleDelete(m._id)}
                                className="p-1.5 text-[#8892b0] hover:text-red-400 hover:bg-red-500/10 rounded transition-all"
                                title="Delete"
                              >
                                <FiTrash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Users Tab */}
            {activeTab === 'users' && (
              <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#2a2d4a]">
                        {['Avatar', 'Name', 'Email', 'Role', 'Watchlist', 'Joined'].map(h => (
                          <th key={h} className="text-left px-4 py-3 text-xs text-[#8892b0] uppercase tracking-wider font-semibold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u, i) => (
                        <tr key={u._id} className="border-b border-[#1e2140] hover:bg-[#1e2140]/50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold">
                              {u.name?.charAt(0)}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-white font-medium">{u.name}</td>
                          <td className="px-4 py-3 text-[#8892b0]">{u.email}</td>
                          <td className="px-4 py-3">
                            <span className={`badge ${u.role === 'admin' ? 'badge-quality' : 'bg-[#1e2140] text-[#ccd6f6] border border-[#2a2d4a]'}`}>
                              {u.role}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-[#8892b0]">{u.watchlist?.length || 0}</td>
                          <td className="px-4 py-3 text-[#8892b0] text-xs">{new Date(u.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Movie Form Modal */}
      {showForm && (
        <MovieFormModal
          movie={editMovie}
          onClose={() => setShowForm(false)}
          onSave={() => { setShowForm(false); loadData(); }}
        />
      )}
    </div>
  );
}
