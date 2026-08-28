/**
 * mappers.js
 * Converts between Supabase snake_case DB rows and
 * the camelCase API shape the frontend expects.
 * We keep `_id` aliases so frontend code doesn't need changing.
 */

function movieToApi(row) {
  if (!row) return null;
  return {
    _id:             row.id,
    title:           row.title,
    year:            row.year,
    duration:        row.duration,
    rating:          row.rating ? Number(row.rating) : 0,
    numReviews:      row.num_reviews || 0,
    plot:            row.plot,
    genres:          row.genres || [],
    cast:            row.movie_cast || [],
    director:        row.director,
    language:        row.language,
    poster:          row.poster,
    backdrop:        row.backdrop,
    trailer:         row.trailer,
    streamUrl:       row.stream_url,
    downloadUrl:     row.download_url,
    downloadFormats: row.download_formats || [],
    subtitles:       row.subtitles        || [],
    audioTracks:     row.audio_tracks     || [],
    quality:         row.quality,
    views:           row.views     || 0,
    downloads:       row.downloads || 0,
    isTrending:      row.is_trending,
    isFeatured:      row.is_featured,
    reviews:         (row.reviews || []).map(reviewToApi),
    createdAt:       row.created_at,
  };
}

function reviewToApi(row) {
  if (!row) return null;
  return {
    _id:       row.id,
    user:      row.user_id,
    name:      row.name,
    avatar:    row.avatar,
    rating:    row.rating ? Number(row.rating) : 0,
    comment:   row.comment,
    createdAt: row.created_at,
  };
}

function userToApi(row, watchlist = []) {
  if (!row) return null;
  return {
    _id:       row.id,
    name:      row.name,
    email:     row.email,
    role:      row.role,
    avatar:    row.avatar,
    watchlist: watchlist,
    createdAt: row.created_at,
  };
}

/** Convert camelCase body to snake_case DB columns for movies */
function movieFromBody(body) {
  const fields = {};
  if (body.title           !== undefined) fields.title            = body.title;
  if (body.year            !== undefined) fields.year             = body.year;
  if (body.duration        !== undefined) fields.duration         = body.duration;
  if (body.rating          !== undefined) fields.rating           = body.rating;
  if (body.numReviews      !== undefined) fields.num_reviews      = body.numReviews;
  if (body.plot            !== undefined) fields.plot             = body.plot;
  if (body.genres          !== undefined) fields.genres           = body.genres;
  if (body.cast            !== undefined) fields.movie_cast     = body.cast;
  if (body.director        !== undefined) fields.director         = body.director;
  if (body.language        !== undefined) fields.language         = body.language;
  if (body.poster          !== undefined) fields.poster           = body.poster;
  if (body.backdrop        !== undefined) fields.backdrop         = body.backdrop;
  if (body.trailer         !== undefined) fields.trailer          = body.trailer;
  if (body.streamUrl       !== undefined) fields.stream_url       = body.streamUrl;
  if (body.downloadUrl     !== undefined) fields.download_url     = body.downloadUrl;
  if (body.downloadFormats !== undefined) fields.download_formats = body.downloadFormats;
  if (body.subtitles       !== undefined) fields.subtitles        = body.subtitles;
  if (body.audioTracks     !== undefined) fields.audio_tracks     = body.audioTracks;
  if (body.quality         !== undefined) fields.quality          = body.quality;
  if (body.views           !== undefined) fields.views            = body.views;
  if (body.downloads       !== undefined) fields.downloads        = body.downloads;
  if (body.isTrending      !== undefined) fields.is_trending      = body.isTrending;
  if (body.isFeatured      !== undefined) fields.is_featured      = body.isFeatured;
  return fields;
}

module.exports = { movieToApi, reviewToApi, userToApi, movieFromBody };
