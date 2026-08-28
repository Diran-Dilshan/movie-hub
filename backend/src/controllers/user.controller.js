const supabase = require('../lib/supabase');
const { movieToApi, userToApi } = require('../lib/mappers');

// GET /api/users/watchlist
exports.getWatchlist = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('watchlist')
      .select('movie_id, movies(*)')
      .eq('user_id', req.user.id);

    if (error) throw new Error(error.message);
    const watchlist = (data || []).map(r => movieToApi(r.movies)).filter(Boolean);
    res.json({ success: true, watchlist });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/users/watchlist/:movieId
exports.addToWatchlist = async (req, res) => {
  try {
    const { movieId } = req.params;
    const userId = req.user.id;

    // Check already in watchlist
    const { data: existing } = await supabase
      .from('watchlist').select('user_id').eq('user_id', userId).eq('movie_id', movieId).single();
    if (existing)
      return res.status(400).json({ success: false, message: 'Already in watchlist.' });

    const { error } = await supabase.from('watchlist').insert({ user_id: userId, movie_id: movieId });
    if (error) throw new Error(error.message);

    // Return updated watchlist IDs
    const { data: wl } = await supabase.from('watchlist').select('movie_id').eq('user_id', userId);
    res.json({ success: true, message: 'Added to watchlist.', watchlist: (wl || []).map(r => r.movie_id) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/users/watchlist/:movieId
exports.removeFromWatchlist = async (req, res) => {
  try {
    const { movieId } = req.params;
    const userId = req.user.id;

    const { error } = await supabase
      .from('watchlist').delete().eq('user_id', userId).eq('movie_id', movieId);
    if (error) throw new Error(error.message);

    const { data: wl } = await supabase.from('watchlist').select('movie_id').eq('user_id', userId);
    res.json({ success: true, message: 'Removed from watchlist.', watchlist: (wl || []).map(r => r.movie_id) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/users/notifications  (stub — not stored in Supabase schema yet)
exports.getNotifications = async (req, res) => {
  res.json({ success: true, notifications: [] });
};

// PUT /api/users/notifications/read
exports.markNotificationsRead = async (req, res) => {
  res.json({ success: true, message: 'All notifications marked as read.' });
};

// GET /api/users (admin only)
exports.getAllUsers = async (req, res) => {
  try {
    const { data: users, error } = await supabase
      .from('users').select('id, name, email, role, avatar, created_at');
    if (error) throw new Error(error.message);
    res.json({ success: true, users: users.map(u => userToApi(u)) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
