/**
 * patchBackdropsMigration.js
 * One-time migration: adds backdrop & poster URLs to all movies that are missing them.
 * Called at server startup in dev mode, exits gracefully once done.
 * Safe to run multiple times (only patches missing fields).
 */

const BACKDROPS = {
  'Interstellar':               'https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',
  'The Dark Knight':            'https://image.tmdb.org/t/p/original/dqK9Hag1054tghRQSqLSfrkvmXA.jpg',
  'Inception':                  'https://image.tmdb.org/t/p/original/8ZTVqvKDQ8emSGUEMjsS4yHAiol.jpg',
  'Dune':                       'https://image.tmdb.org/t/p/original/iopYFB1b6Bh7FWZh3onQhph1sih.jpg',
  'Avengers: Endgame':          'https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg',
  'The Shawshank Redemption':   'https://image.tmdb.org/t/p/original/zfbjg21uJPBhZ42GGoMYwNvODmt.jpg',
  'Parasite':                   'https://image.tmdb.org/t/p/original/hiAs1xrCGnJ4J21t9l28vRxnvqB.jpg',
  'Spider-Man: No Way Home':    'https://image.tmdb.org/t/p/original/iQFcwSGbZXMkeyKrxbPnwnRo5fl.jpg',
  'Avatar: The Way of Water':   'https://image.tmdb.org/t/p/original/ovM06PdF3M8wvKb06i4sjW3xoww.jpg',
  'Top Gun: Maverick':          'https://image.tmdb.org/t/p/original/AaV1YIdWKnjAIAOe8StWKG2wme.jpg',
  'The Matrix':                 'https://image.tmdb.org/t/p/original/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg',
  'Oppenheimer':                'https://image.tmdb.org/t/p/original/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
  'Barbie':                     'https://image.tmdb.org/t/p/original/3N5QNUqS76GFYNoEayfkkJyAyTN.jpg',
  'John Wick: Chapter 4':       'https://image.tmdb.org/t/p/original/7I6VUdPj6tQECNHdviJkUHD2u89.jpg',
  'Killers of the Flower Moon': 'https://image.tmdb.org/t/p/original/ss0Os3uWJfQAENILHZUdX8Tt1OC.jpg',
  'Poor Things':                'https://image.tmdb.org/t/p/original/rSPw7tgCH9c6NqICZef4kZjFOQ5.jpg',
  'Past Lives':                 'https://image.tmdb.org/t/p/original/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg',
  'The Zone of Interest':       'https://image.tmdb.org/t/p/original/ch4Du2u0tB5U0c5e7Tf5L5h3.jpg',
  'Maestro':                    'https://image.tmdb.org/t/p/original/bUuINxsqGc6MWe6Z2dMmH4JVpla.jpg',
  'May December':               'https://image.tmdb.org/t/p/original/uLtVGaIbGlBWg4m5BGoBEj7h8lA.jpg',
};

const POSTERS = {
  'Interstellar':               'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
  'The Dark Knight':            'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
  'Inception':                  'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
  'Dune':                       'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
  'Avengers: Endgame':          'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
  'The Shawshank Redemption':   'https://image.tmdb.org/t/p/w500/9cqN1wXHQ3B6ChPbeVhioyvL6wB.jpg',
  'Parasite':                   'https://image.tmdb.org/t/p/w500/7ssT523eeWSAWC5v9bFfaZaBEvw.jpg',
  'Spider-Man: No Way Home':    'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
  'Avatar: The Way of Water':   'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',
  'Top Gun: Maverick':          'https://image.tmdb.org/t/p/w500/62HCnUTHJl8klk74a44ojbpjU7.jpg',
  'The Matrix':                 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
  'Oppenheimer':                'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
  'Barbie':                     'https://image.tmdb.org/t/p/w500/iuFNMS8vlbwuWKBGlJYgNk0nUZe.jpg',
  'John Wick: Chapter 4':       'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg',
  'Killers of the Flower Moon': 'https://image.tmdb.org/t/p/w500/dB6ByTRiRLrMJMTYMhFoqrGpJOp.jpg',
  'Poor Things':                'https://image.tmdb.org/t/p/w500/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg',
  'Past Lives':                 'https://image.tmdb.org/t/p/w500/k3waqVXSnFLXSaFHAqyDXGtZwZR.jpg',
  'The Zone of Interest':       'https://image.tmdb.org/t/p/w500/hXber6a5rMfhPkGDXiETaYHBGNn.jpg',
  'Maestro':                    'https://image.tmdb.org/t/p/w500/qXChf3TpPLvRFdKd4yQ8sNfTOVo.jpg',
  'May December':               'https://image.tmdb.org/t/p/w500/vYiCt0eEjKqMNbqVRzYpkNLVlEU.jpg',
};

/**
 * Run the migration against an already-connected mongoose instance.
 * @param {import('mongoose')} mongoose - the connected mongoose instance
 */
async function runMigration(mongoose) {
  const Movie = mongoose.model('Movie');
  const movies = await Movie.find({});
  console.log(`\n🎬 [Migration] Found ${movies.length} movies — patching missing backdrops/posters...\n`);

  let updated = 0;
  let skipped = 0;

  for (const movie of movies) {
    const updateFields = {};

    const backdrop = BACKDROPS[movie.title];
    const poster   = POSTERS[movie.title];

    if (backdrop && !movie.backdrop) updateFields.backdrop = backdrop;
    if (poster   && !movie.poster)   updateFields.poster   = poster;

    if (Object.keys(updateFields).length === 0) {
      skipped++;
      continue;
    }

    await Movie.findByIdAndUpdate(movie._id, { $set: updateFields });
    console.log(`  ✅  "${movie.title}" → patched: ${Object.keys(updateFields).join(', ')}`);
    updated++;
  }

  console.log(`\n📊 [Migration] Done — Updated: ${updated}, Already OK: ${skipped}\n`);
}

module.exports = runMigration;
