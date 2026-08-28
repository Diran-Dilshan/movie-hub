const supabase = require('../lib/supabase');
const { movieToApi, reviewToApi, movieFromBody } = require('../lib/mappers');

// GET /api/movies
exports.getMovies = async (req, res) => {
  try {
    const {
      genre, sort, search,
      page = 1, limit = 20,
      featured, trending
    } = req.query;

    let query = supabase.from('movies').select('*', { count: 'exact' });

    // Filters
    if (genre && genre !== 'All')  query = query.contains('genres', [genre]);
    if (search)                     query = query.ilike('title', `%${search}%`);
    if (featured === 'true')        query = query.eq('is_featured', true);
    if (trending === 'true')        query = query.eq('is_trending', true);

    // Sorting
    const sortMap = {
      newest:  { column: 'created_at', ascending: false },
      oldest:  { column: 'created_at', ascending: true  },
      popular: { column: 'views',      ascending: false },
      rating:  { column: 'rating',     ascending: false },
      title:   { column: 'title',      ascending: true  },
    };
    const sortOpt = sortMap[sort] || sortMap.newest;
    query = query.order(sortOpt.column, { ascending: sortOpt.ascending });

    // Pagination
    const pageNum  = parseInt(page);
    const limitNum = parseInt(limit);
    const from     = (pageNum - 1) * limitNum;
    const to       = from + limitNum - 1;
    query = query.range(from, to);

    const { data: movies, count, error } = await query;
    if (error) throw new Error(error.message);

    res.json({
      success: true,
      total:   count || 0,
      page:    pageNum,
      pages:   Math.ceil((count || 0) / limitNum),
      movies:  (movies || []).map(movieToApi),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/movies/:id
exports.getMovie = async (req, res) => {
  try {
    const { data: movie, error } = await supabase
      .from('movies')
      .select('*, reviews(*)')
      .eq('id', req.params.id)
      .single();

    if (error || !movie)
      return res.status(404).json({ success: false, message: 'Movie not found.' });

    // Increment views (fire-and-forget)
    supabase.from('movies')
      .update({ views: (movie.views || 0) + 1 })
      .eq('id', movie.id)
      .then(() => {});

    res.json({ success: true, movie: movieToApi(movie) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/movies (admin)
exports.createMovie = async (req, res) => {
  try {
    const fields = movieFromBody(req.body);
    const { data: movie, error } = await supabase
      .from('movies')
      .insert(fields)
      .select()
      .single();

    if (error) throw new Error(error.message);
    res.status(201).json({ success: true, movie: movieToApi(movie) });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// PUT /api/movies/:id (admin)
exports.updateMovie = async (req, res) => {
  try {
    const fields = movieFromBody(req.body);
    const { data: movie, error } = await supabase
      .from('movies')
      .update(fields)
      .eq('id', req.params.id)
      .select()
      .single();

    if (error || !movie)
      return res.status(404).json({ success: false, message: 'Movie not found.' });

    res.json({ success: true, movie: movieToApi(movie) });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// DELETE /api/movies/:id (admin)
exports.deleteMovie = async (req, res) => {
  try {
    const { error } = await supabase
      .from('movies')
      .delete()
      .eq('id', req.params.id);

    if (error) throw new Error(error.message);
    res.json({ success: true, message: 'Movie deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/movies/:id/review
exports.addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const movieId = req.params.id;
    const userId  = req.user.id;

    // Check movie exists
    const { data: movie, error: mErr } = await supabase
      .from('movies').select('id, rating, num_reviews').eq('id', movieId).single();
    if (mErr || !movie)
      return res.status(404).json({ success: false, message: 'Movie not found.' });

    // Check already reviewed
    const { data: existing } = await supabase
      .from('reviews')
      .select('id')
      .eq('movie_id', movieId)
      .eq('user_id', userId)
      .single();
    if (existing)
      return res.status(400).json({ success: false, message: 'Already reviewed.' });

    // Insert review
    const { error: rErr } = await supabase.from('reviews').insert({
      movie_id: movieId,
      user_id:  userId,
      name:     req.user.name,
      avatar:   req.user.avatar || '',
      rating:   Number(rating),
      comment,
    });
    if (rErr) throw new Error(rErr.message);

    // Recalculate rating
    const { data: allReviews } = await supabase
      .from('reviews').select('rating').eq('movie_id', movieId);
    const numReviews = (allReviews || []).length;
    const newRating  = numReviews > 0
      ? allReviews.reduce((a, r) => a + Number(r.rating), 0) / numReviews
      : 0;

    await supabase.from('movies')
      .update({ rating: Number(newRating.toFixed(1)), num_reviews: numReviews })
      .eq('id', movieId);

    // Return updated movie with reviews
    const { data: updatedMovie } = await supabase
      .from('movies').select('*, reviews(*)').eq('id', movieId).single();

    res.status(201).json({ success: true, movie: movieToApi(updatedMovie) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/movies/analytics (admin)
exports.getAnalytics = async (req, res) => {
  try {
    const { data: movies, error } = await supabase
      .from('movies').select('title, views, downloads, rating, genres, poster, created_at');
    if (error) throw new Error(error.message);

    const totalMovies    = movies.length;
    const totalViews     = movies.reduce((a, m) => a + (m.views     || 0), 0);
    const totalDownloads = movies.reduce((a, m) => a + (m.downloads || 0), 0);
    const topMovies      = [...movies]
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, 5)
      .map(m => ({ title: m.title, views: m.views, downloads: m.downloads, rating: m.rating, poster: m.poster }));

    // Genre stats
    const genreMap = {};
    movies.forEach(m => (m.genres || []).forEach(g => { genreMap[g] = (genreMap[g] || 0) + 1; }));
    const genreStats = Object.entries(genreMap)
      .map(([_id, count]) => ({ _id, count }))
      .sort((a, b) => b.count - a.count);

    res.json({
      success: true,
      analytics: { totalMovies, totalViews, totalDownloads, topMovies, genreStats }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
