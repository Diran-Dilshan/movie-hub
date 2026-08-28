import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI, usersAPI } from '../services/api';
import toast from 'react-hot-toast';

const defaultAuthContext = {
  user: null,
  loading: false,
  watchlist: [],
  login: async () => {},
  register: async () => {},
  logout: () => {},
  toggleWatchlist: async () => {},
  isInWatchlist: () => false,
  loadUser: async () => {},
};

const AuthContext = createContext(defaultAuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [watchlist, setWatchlist] = useState([]);

  const loadUser = useCallback(async () => {
    const token = localStorage.getItem('mh_token');
    if (!token) { setLoading(false); return; }
    try {
      const { data } = await authAPI.getMe();
      setUser(data.user);
      setWatchlist(data.user.watchlist?.map(m => m._id || m) || []);
    } catch {
      localStorage.removeItem('mh_token');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadUser(); }, [loadUser]);

  const login = async (credentials) => {
    const { data } = await authAPI.login(credentials);
    localStorage.setItem('mh_token', data.token);
    setUser(data.user);
    setWatchlist(data.user.watchlist || []);
    return data;
  };

  const register = async (userData) => {
    const { data } = await authAPI.register(userData);
    localStorage.setItem('mh_token', data.token);
    setUser(data.user);
    setWatchlist([]);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('mh_token');
    setUser(null);
    setWatchlist([]);
    toast.success('Logged out successfully');
  };

  const toggleWatchlist = async (movieId) => {
    if (!user) { toast.error('Please login to add to watchlist'); return; }
    const inList = watchlist.includes(movieId);
    try {
      if (inList) {
        await usersAPI.removeFromWatchlist(movieId);
        setWatchlist(prev => prev.filter(id => id !== movieId));
        toast.success('Removed from watchlist');
      } else {
        await usersAPI.addToWatchlist(movieId);
        setWatchlist(prev => [...prev, movieId]);
        toast.success('Added to watchlist!');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error updating watchlist');
    }
  };

  const isInWatchlist = (movieId) => watchlist.includes(movieId);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, watchlist, toggleWatchlist, isInWatchlist, loadUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx || !ctx.login || !ctx.logout) {
    console.warn('useAuth called outside AuthProvider; returning safe default auth state.');
    return defaultAuthContext;
  }
  return ctx;
}
