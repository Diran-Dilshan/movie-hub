import axios from 'axios';
import { mockMoviesAPI, MOCK_MOVIES } from './mockData';

// ── Backend URL ───────────────────────────────────────────────────────────────
// In dev without proxy, call backend directly. Falls back to mock if unreachable.
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${BACKEND_URL}/api`,
  headers: { 'Content-Type': 'application/json' },
  timeout: 4000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('mh_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Backend availability check ───────────────────────────────────────────────
// Do not keep a stale false value forever: during startup, the backend can briefly
// be unavailable while nodemon is restarting. Re-check when the app is first used.
let _backendAlive = null;
let _backendCheckAt = 0;

async function isBackendAlive() {
  const now = Date.now();

  if (_backendAlive === true) return true;
  if (_backendAlive === false && now - _backendCheckAt < 3000) return false;

  try {
    await axios.get(`${BACKEND_URL}/api/health`, { timeout: 2000 });
    _backendAlive = true;
    _backendCheckAt = now;
    console.log('✅ Backend connected at', BACKEND_URL);
    return true;
  } catch {
    _backendAlive = false;
    _backendCheckAt = now;
    console.log('⚡ Backend not found — using built-in movie library (mock mode)');
    return false;
  }
}

// ── Movies API ────────────────────────────────────────────────────────────────
export const moviesAPI = {
  getAll: async (params = {}) => {
    if (await isBackendAlive()) return api.get('/movies', { params });
    return mockMoviesAPI.getAll(params);
  },
  getById: async (id) => {
    if (await isBackendAlive()) return api.get(`/movies/${id}`);
    return mockMoviesAPI.getById(id);
  },
  getAnalytics: async () => {
    if (await isBackendAlive()) return api.get('/movies/analytics');
    return mockMoviesAPI.getAnalytics();
  },
  create: (data) => api.post('/movies', data),
  update: (id, data) => api.put(`/movies/${id}`, data),
  delete: (id) => api.delete(`/movies/${id}`),
  addReview: (id, data) => api.post(`/movies/${id}/review`, data),
};

// ── Auth API ──────────────────────────────────────────────────────────────────
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: async (data) => {
    if (await isBackendAlive()) return api.post('/auth/login', data);
    // Mock login for demo mode
    const demos = {
      'admin@moviehub.com:admin123': { _id: 'a1', name: 'Admin User', email: 'admin@moviehub.com', role: 'admin', watchlist: [] },
      'user@moviehub.com:user123':   { _id: 'u1', name: 'John Doe',   email: 'user@moviehub.com',  role: 'user',  watchlist: [] },
    };
    const key = `${data.email}:${data.password}`;
    const user = demos[key];
    if (user) return { data: { success: true, token: 'mock-demo-token', user } };
    throw { response: { data: { message: 'Invalid credentials. Try user@moviehub.com / user123' } } };
  },
  forgotPassword: async (data) => {
    if (await isBackendAlive()) return api.post('/auth/forgot-password', data);
    return { data: { success: true, message: 'Reset link sent (demo mode).' } };
  },
  resetPassword: (data) => api.post('/auth/reset-password', data),
  getMe: async () => {
    if (await isBackendAlive()) return api.get('/auth/me');
    throw new Error('Backend not available — using session');
  },
};

// ── Users API  (localStorage for mock mode) ───────────────────────────────────
const wlKey = 'mh_watchlist';
const getWL = () => { try { return JSON.parse(localStorage.getItem(wlKey) || '[]'); } catch { return []; } };
const setWL = (l) => localStorage.setItem(wlKey, JSON.stringify(l));

export const usersAPI = {
  getWatchlist: async () => {
    if (await isBackendAlive()) return api.get('/users/watchlist');
    const ids = getWL();
    return { data: { watchlist: MOCK_MOVIES.filter(m => ids.includes(m._id)) } };
  },
  addToWatchlist: async (movieId) => {
    if (await isBackendAlive()) return api.post(`/users/watchlist/${movieId}`);
    const l = getWL(); if (!l.includes(movieId)) { l.push(movieId); setWL(l); }
    return { data: { success: true, watchlist: l } };
  },
  removeFromWatchlist: async (movieId) => {
    if (await isBackendAlive()) return api.delete(`/users/watchlist/${movieId}`);
    const l = getWL().filter(id => id !== movieId); setWL(l);
    return { data: { success: true, watchlist: l } };
  },
  getNotifications: async () => {
    if (await isBackendAlive()) return api.get('/users/notifications');
    return { data: { notifications: [
      { message: '🎬 Welcome to MovieWebPro! Running in demo mode.', read: false, createdAt: new Date() },
      { message: '⭐ Start adding movies to your watchlist!', read: true, createdAt: new Date() },
    ]}};
  },
  markNotificationsRead: async () => {
    if (await isBackendAlive()) return api.put('/users/notifications/read');
    return { data: { success: true } };
  },
  getAllUsers: async () => {
    if (await isBackendAlive()) return api.get('/users');
    return { data: { users: [
      { _id: 'a1', name: 'Admin User', email: 'admin@moviehub.com', role: 'admin', watchlist: [], createdAt: new Date() },
      { _id: 'u1', name: 'John Doe',   email: 'user@moviehub.com',  role: 'user',  watchlist: [], createdAt: new Date() },
    ]}};
  },
};

export default api;
