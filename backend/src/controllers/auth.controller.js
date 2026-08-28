const jwt      = require('jsonwebtoken');
const bcrypt   = require('bcryptjs');
const supabase = require('../lib/supabase');
const { userToApi } = require('../lib/mappers');

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

// POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ success: false, message: 'All fields are required.' });

    // Check for existing user
    const { data: existing } = await supabase
      .from('users').select('id').eq('email', email.toLowerCase()).single();
    if (existing)
      return res.status(409).json({ success: false, message: 'Email already in use.' });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    const { data: user, error } = await supabase
      .from('users')
      .insert({ name, email: email.toLowerCase(), password: hashedPassword })
      .select('id, name, email, role, avatar')
      .single();

    if (error) throw new Error(error.message);

    const token = signToken(user.id);
    res.status(201).json({
      success: true,
      token,
      user: userToApi(user),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ success: false, message: 'Email and password required.' });

    // Fetch user including password
    const { data: user, error } = await supabase
      .from('users')
      .select('id, name, email, role, avatar, password')
      .eq('email', email.toLowerCase())
      .single();

    if (error || !user)
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch)
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });

    // Fetch watchlist IDs for this user
    const { data: wl } = await supabase
      .from('watchlist')
      .select('movie_id')
      .eq('user_id', user.id);

    const watchlist = (wl || []).map(r => r.movie_id);
    const token = signToken(user.id);

    res.json({
      success: true,
      token,
      user: userToApi(user, watchlist),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/auth/forgot-password
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const { data: user } = await supabase
      .from('users').select('id').eq('email', email.toLowerCase()).single();
    if (!user)
      return res.status(404).json({ success: false, message: 'No user with that email.' });

    const resetToken = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '15m' });
    res.json({ success: true, message: 'Password reset token generated.', resetToken });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/auth/reset-password
exports.resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const hashedPassword = await bcrypt.hash(newPassword, 12);
    const { error } = await supabase
      .from('users')
      .update({ password: hashedPassword })
      .eq('id', decoded.id);

    if (error) throw new Error(error.message);
    res.json({ success: true, message: 'Password reset successful.' });
  } catch (err) {
    res.status(400).json({ success: false, message: 'Invalid or expired token.' });
  }
};

// GET /api/auth/me
exports.getMe = async (req, res) => {
  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('id, name, email, role, avatar')
      .eq('id', req.user.id)
      .single();

    if (error || !user)
      return res.status(404).json({ success: false, message: 'User not found.' });

    // Fetch full watchlist movie data
    const { data: wlRows } = await supabase
      .from('watchlist')
      .select('movie_id, movies(*)')
      .eq('user_id', user.id);

    const watchlist = (wlRows || []).map(r => r.movies).filter(Boolean);

    res.json({ success: true, user: userToApi(user, watchlist) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
