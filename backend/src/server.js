require('dotenv').config();
const express = require('express');
const cors    = require('cors');

const authRoutes  = require('./routes/auth.routes');
const movieRoutes = require('./routes/movie.routes');
const userRoutes  = require('./routes/user.routes');

const app = express();

const BATMAN_BACKDROP = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#110d18"/>
      <stop offset="45%" stop-color="#2d0f19"/>
      <stop offset="100%" stop-color="#090b10"/>
    </linearGradient>
    <radialGradient id="glow1" cx="30%" cy="38%" r="55%">
      <stop offset="0%" stop-color="#FF3C4E" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#110d18" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="75%" cy="60%" r="50%">
      <stop offset="0%" stop-color="#6B2D5E" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#110d18" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#bg)"/>
  <rect width="1280" height="720" fill="url(#glow1)"/>
  <rect width="1280" height="720" fill="url(#glow2)"/>
  <circle cx="640" cy="246" r="120" fill="none" stroke="#FF3C4E" stroke-width="3" opacity="0.8"/>
  <circle cx="640" cy="246" r="84" fill="none" stroke="#FF3C4E" stroke-width="2.5" opacity="0.72"/>
  <circle cx="640" cy="246" r="28" fill="#FF3C4E" opacity="0.92"/>
  <rect y="450" width="1280" height="270" fill="#070910" fill-opacity="0.9"/>
  <text x="640" y="540" font-family="Arial, sans-serif" font-size="52" font-weight="900" fill="#ffffff" text-anchor="middle">The Batman</text>
  <text x="640" y="590" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#FF3C4E" letter-spacing="3" text-anchor="middle">CRIME • CINEMATIC EXPERIENCE</text>
</svg>
`);

const allowedOrigins = new Set([
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'http://localhost:5176',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174',
  'http://127.0.0.1:5175',
  'http://127.0.0.1:5176',
  'http://0.0.0.0:5173',
  'http://0.0.0.0:5174',
  'http://0.0.0.0:5175',
  'http://0.0.0.0:5176',
  process.env.FRONTEND_URL,
].filter(Boolean));

const isAllowedOrigin = (origin) => {
  if (!origin) return true;
  if (allowedOrigins.has(origin)) return true;

  return /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+):\d+$/.test(origin);
};

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({
  origin: (origin, callback) => {
    if (isAllowedOrigin(origin)) {
      return callback(null, true);
    }

    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.options('*', cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/auth',   authRoutes);
app.use('/api/movies', movieRoutes);
app.use('/api/users',  userRoutes);

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'MovieWebPro API is running 🎬 (Supabase)' });
});

// ── ONE-TIME SEED ROUTE (visit http://localhost:5000/api/seed in browser) ─────
app.get('/api/seed', async (req, res) => {
  try {
    const supabase = require('./lib/supabase');
    const movies = [
      { title: 'Interstellar', year: 2014, duration: '2h 49m', rating: 8.7, num_reviews: 1243, plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", genres: ['Sci-Fi', 'Drama', 'Adventure'], director: 'Christopher Nolan', movie_cast: [{ name: 'Matthew McConaughey', character: 'Cooper' }, { name: 'Anne Hathaway', character: 'Brand' }], language: 'English', quality: '4K', poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [{ format: 'MP4 HD', size: '4.2 GB', url: '#' }], views: 98420, downloads: 23100, is_trending: true, is_featured: true },
      { title: 'The Dark Knight', year: 2008, duration: '2h 32m', rating: 9.0, num_reviews: 2341, plot: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest tests of his ability to fight injustice.', genres: ['Action', 'Crime', 'Drama'], director: 'Christopher Nolan', movie_cast: [{ name: 'Christian Bale', character: 'Bruce Wayne' }, { name: 'Heath Ledger', character: 'The Joker' }], language: 'English', quality: '4K', poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/dqK9Hag1054tghRQSqLSfrkvmXA.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 145200, downloads: 41500, is_trending: true, is_featured: true },
      { title: 'Inception', year: 2010, duration: '2h 28m', rating: 8.8, num_reviews: 1876, plot: 'A thief who steals corporate secrets through dream-sharing technology is given the task of planting an idea into the mind of a C.E.O.', genres: ['Action', 'Sci-Fi', 'Thriller'], director: 'Christopher Nolan', movie_cast: [{ name: 'Leonardo DiCaprio', character: 'Cobb' }, { name: 'Joseph Gordon-Levitt', character: 'Arthur' }], language: 'English', quality: '4K', poster: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/8ZTVqvKDQ8emSGUEMjsS4yHAiol.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 121300, downloads: 33700, is_trending: true, is_featured: false },
      { title: 'Dune', year: 2021, duration: '2h 35m', rating: 8.0, num_reviews: 987, plot: "Feature adaptation of Frank Herbert's science fiction novel about the son of a noble family.", genres: ['Sci-Fi', 'Adventure', 'Drama'], director: 'Denis Villeneuve', movie_cast: [{ name: 'Timothée Chalamet', character: 'Paul Atreides' }, { name: 'Zendaya', character: 'Chani' }], language: 'English', quality: 'FHD', poster: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/iopYFB1b6Bh7FWZh3onQhph1sih.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 87400, downloads: 21200, is_trending: true, is_featured: false },
      { title: 'Avengers: Endgame', year: 2019, duration: '3h 1m', rating: 8.4, num_reviews: 2100, plot: "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos' actions.", genres: ['Action', 'Adventure', 'Sci-Fi'], director: 'Anthony Russo', movie_cast: [{ name: 'Robert Downey Jr.', character: 'Tony Stark' }, { name: 'Chris Evans', character: 'Steve Rogers' }], language: 'English', quality: '4K', poster: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 198700, downloads: 67800, is_trending: false, is_featured: true },
      { title: 'The Shawshank Redemption', year: 1994, duration: '2h 22m', rating: 9.3, num_reviews: 3200, plot: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.', genres: ['Drama', 'Crime'], director: 'Frank Darabont', movie_cast: [{ name: 'Tim Robbins', character: 'Andy Dufresne' }, { name: 'Morgan Freeman', character: 'Ellis Boyd' }], language: 'English', quality: 'HD', poster: 'https://image.tmdb.org/t/p/w500/9cqN1wXHQ3B6ChPbeVhioyvL6wB.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/zfbjg21uJPBhZ42GGoMYwNvODmt.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 210500, downloads: 72400, is_trending: false, is_featured: false },
      { title: 'Parasite', year: 2019, duration: '2h 12m', rating: 8.6, num_reviews: 1654, plot: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.', genres: ['Thriller', 'Drama', 'Comedy'], director: 'Bong Joon-ho', movie_cast: [{ name: 'Song Kang-ho', character: 'Ki-taek' }, { name: 'Lee Sun-kyun', character: 'Park Dong-ik' }], language: 'Korean', quality: 'FHD', poster: 'https://image.tmdb.org/t/p/w500/7ssT523eeWSAWC5v9bFfaZaBEvw.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/hiAs1xrCGnJ4J21t9l28vRxnvqB.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 78900, downloads: 19800, is_trending: false, is_featured: false },
      { title: 'Spider-Man: No Way Home', year: 2021, duration: '2h 28m', rating: 8.3, num_reviews: 1890, plot: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes start to appear.", genres: ['Action', 'Adventure', 'Sci-Fi'], director: 'Jon Watts', movie_cast: [{ name: 'Tom Holland', character: 'Peter Parker' }, { name: 'Zendaya', character: 'MJ' }], language: 'English', quality: '4K', poster: 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/iQFcwSGbZXMkeyKrxbPnwnRo5fl.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 156800, downloads: 48200, is_trending: true, is_featured: false },
      { title: 'Avatar: The Way of Water', year: 2022, duration: '3h 12m', rating: 7.6, num_reviews: 1120, plot: "Jake Sully lives with his newfound family on Pandora. Once a familiar threat returns, Jake must work with Neytiri and the Na'vi race to protect their home.", genres: ['Action', 'Adventure', 'Sci-Fi'], director: 'James Cameron', movie_cast: [{ name: 'Sam Worthington', character: 'Jake Sully' }, { name: 'Zoe Saldaña', character: 'Neytiri' }], language: 'English', quality: '4K', poster: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg', backdrop: 'https://image.tmdb.org/t/p/original/ovM06PdF3M8wvKb06i4sjW3xoww.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 93200, downloads: 28600, is_trending: false, is_featured: true },
      { title: 'Top Gun: Maverick', year: 2022, duration: '2h 11m', rating: 8.3, num_reviews: 1560, plot: 'After more than thirty years of service as one of the Navy top aviators, Pete Mitchell is where he belongs, pushing the envelope as a courageous test pilot.', genres: ['Action', 'Drama'], director: 'Joseph Kosinski', movie_cast: [{ name: 'Tom Cruise', character: 'Pete Maverick Mitchell' }, { name: 'Miles Teller', character: 'Bradley Rooster Bradshaw' }], language: 'English', quality: 'FHD', poster: 'https://image.tmdb.org/t/p/w500/62HCnUTHJl8klk74a44ojbpjU7.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/AaV1YIdWKnjAIAOe8StWKG2wme.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 112400, downloads: 35900, is_trending: true, is_featured: false },
      { title: 'The Matrix', year: 1999, duration: '2h 16m', rating: 8.7, num_reviews: 2890, plot: 'When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth about the life he knows.', genres: ['Action', 'Sci-Fi'], director: 'The Wachowskis', movie_cast: [{ name: 'Keanu Reeves', character: 'Neo' }, { name: 'Laurence Fishburne', character: 'Morpheus' }], language: 'English', quality: 'HD', poster: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 178300, downloads: 58700, is_trending: false, is_featured: false },
      { title: 'Oppenheimer', year: 2023, duration: '3h', rating: 8.5, num_reviews: 1320, plot: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.", genres: ['Drama', 'History', 'Thriller'], director: 'Christopher Nolan', movie_cast: [{ name: 'Cillian Murphy', character: 'J. Robert Oppenheimer' }, { name: 'Emily Blunt', character: 'Kitty Oppenheimer' }], language: 'English', quality: '4K', poster: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 134600, downloads: 42300, is_trending: true, is_featured: true },
      { title: 'Barbie', year: 2023, duration: '1h 54m', rating: 7.0, num_reviews: 980, plot: 'Barbie and Ken are having the time of their lives in Barbie Land. When they visit the real world, Barbie faces an identity crisis.', genres: ['Comedy', 'Fantasy', 'Adventure'], director: 'Greta Gerwig', movie_cast: [{ name: 'Margot Robbie', character: 'Barbie' }, { name: 'Ryan Gosling', character: 'Ken' }], language: 'English', quality: 'FHD', poster: 'https://image.tmdb.org/t/p/w500/iuFNMS8vlbwuWKBGlJYgNk0nUZe.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/ctMserH8g2SeOAnCmh3oXMNnYkG.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 89700, downloads: 22100, is_trending: false, is_featured: false },
      { title: 'John Wick: Chapter 4', year: 2023, duration: '2h 49m', rating: 7.8, num_reviews: 1100, plot: 'John Wick uncovers a path to defeating the High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances.', genres: ['Action', 'Crime', 'Thriller'], director: 'Chad Stahelski', movie_cast: [{ name: 'Keanu Reeves', character: 'John Wick' }, { name: 'Donnie Yen', character: 'Caine' }], language: 'English', quality: '4K', poster: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/7I6VUdPj6tQECNHdviJkUHD2u89.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 102300, downloads: 31200, is_trending: true, is_featured: true },
      { title: 'Killers of the Flower Moon', year: 2023, duration: '3h 26m', rating: 7.6, num_reviews: 890, plot: 'Members of the Osage Nation are murdered under mysterious circumstances in 1920s Oklahoma, sparking a major FBI investigation.', genres: ['Crime', 'Drama', 'History'], director: 'Martin Scorsese', movie_cast: [{ name: 'Leonardo DiCaprio', character: 'Ernest Burkhart' }, { name: 'Lily Gladstone', character: 'Mollie Burkhart' }], language: 'English', quality: '4K', poster: 'https://image.tmdb.org/t/p/w500/dB6ByTRiRLrMJMTYMhFoqrGpJOp.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/ss0Os3uWJfQAENILHZUdX8Tt1OC.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 67400, downloads: 18900, is_trending: false, is_featured: true },
      { title: 'Poor Things', year: 2023, duration: '2h 21m', rating: 8.0, num_reviews: 760, plot: 'The incredible tale about the fantastical evolution of Bella Baxter, a young woman brought back to life by an unorthodox scientist.', genres: ['Comedy', 'Drama', 'Fantasy'], director: 'Yorgos Lanthimos', movie_cast: [{ name: 'Emma Stone', character: 'Bella Baxter' }, { name: 'Mark Ruffalo', character: 'Duncan Wedderburn' }], language: 'English', quality: 'FHD', poster: 'https://image.tmdb.org/t/p/w500/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/rSPw7tgCH9c6NqICZef4kZjFOQ5.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 54200, downloads: 14800, is_trending: false, is_featured: false },
      { title: 'Past Lives', year: 2023, duration: '1h 45m', rating: 7.9, num_reviews: 620, plot: 'Two childhood friends are separated, then reconnected over two decades, only for fate to deliver them one final reunion.', genres: ['Drama', 'Romance'], director: 'Celine Song', movie_cast: [{ name: 'Greta Lee', character: 'Nora' }, { name: 'Teo Yoo', character: 'Hae Sung' }], language: 'English', quality: 'HD', poster: 'https://image.tmdb.org/t/p/w500/k3waqVXSnFLXSaFHAqyDXGtZwZR.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 38900, downloads: 11200, is_trending: false, is_featured: false },
      { title: 'Guardians of the Galaxy Vol. 3', year: 2023, duration: '2h 30m', rating: 7.9, num_reviews: 1340, plot: 'Still reeling from the loss of Gamora, Peter Quill rallies his team to defend the universe and protect one of their own on a mission that could mean the end of the Guardians.', genres: ['Action', 'Adventure', 'Comedy'], director: 'James Gunn', movie_cast: [{ name: 'Chris Pratt', character: 'Peter Quill' }, { name: 'Zoe Saldana', character: 'Gamora' }], language: 'English', quality: '4K', poster: 'https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/5YZbUmjbMa3ClvSW1Wj3D6XGkVA.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 118700, downloads: 36400, is_trending: true, is_featured: false },
      { title: 'The Batman', year: 2022, duration: '2h 56m', rating: 7.8, num_reviews: 1780, plot: 'In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing a serial killer known as the Riddler.', genres: ['Action', 'Crime', 'Drama'], director: 'Matt Reeves', movie_cast: [{ name: 'Robert Pattinson', character: 'Bruce Wayne' }, { name: 'Zoe Kravitz', character: 'Selina Kyle' }], language: 'English', quality: '4K', poster: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg', backdrop: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720"><defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#110d18"/><stop offset="45%" stop-color="#2d0f19"/><stop offset="100%" stop-color="#090b10"/></linearGradient><radialGradient id="glow1" cx="30%" cy="38%" r="55%"><stop offset="0%" stop-color="#FF3C4E" stop-opacity="0.46"/><stop offset="100%" stop-color="#110d18" stop-opacity="0"/></radialGradient><radialGradient id="glow2" cx="75%" cy="60%" r="50%"><stop offset="0%" stop-color="#6B2D5E" stop-opacity="0.38"/><stop offset="100%" stop-color="#110d18" stop-opacity="0"/></radialGradient></defs><rect width="1280" height="720" fill="url(#bg)"/><rect width="1280" height="720" fill="url(#glow1)"/><rect width="1280" height="720" fill="url(#glow2)"/><circle cx="640" cy="246" r="120" fill="none" stroke="#FF3C4E" stroke-width="3" opacity="0.8"/><circle cx="640" cy="246" r="84" fill="none" stroke="#FF3C4E" stroke-width="2.5" opacity="0.72"/><circle cx="640" cy="246" r="28" fill="#FF3C4E" opacity="0.92"/><rect y="450" width="1280" height="270" fill="#070910" fill-opacity="0.9"/><text x="640" y="540" font-family="Arial, sans-serif" font-size="52" font-weight="900" fill="#ffffff" text-anchor="middle">The Batman</text><text x="640" y="590" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#FF3C4E" letter-spacing="3" text-anchor="middle">CRIME • CINEMATIC EXPERIENCE</text></svg>`), stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 143500, downloads: 44700, is_trending: false, is_featured: true },
      { title: 'Everything Everywhere All at Once', year: 2022, duration: '2h 19m', rating: 8.0, num_reviews: 1450, plot: 'An aging Chinese immigrant is swept up in an insane adventure where she alone can save the world by exploring other universes connecting with the lives she could have led.', genres: ['Action', 'Adventure', 'Comedy'], director: 'Daniel Kwan, Daniel Scheinert', movie_cast: [{ name: 'Michelle Yeoh', character: 'Evelyn Wang' }, { name: 'Ke Huy Quan', character: 'Waymond Wang' }], language: 'English', quality: 'FHD', poster: 'https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/ss0Os3uWJfQAENILHZUdX8Tt1OC.jpg', stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', download_url: '#', download_formats: [], views: 96200, downloads: 27800, is_trending: false, is_featured: false },
    ];

    // Clear existing
    await supabase.from('movies').delete().neq('id', '00000000-0000-0000-0000-000000000000');

    // Insert all
    const { data, error } = await supabase.from('movies').insert(movies).select('id, title');
    if (error) return res.status(500).json({ success: false, error: error.message });

    res.json({
      success: true,
      message: `✅ Seeded ${data.length} movies into Supabase!`,
      movies: data.map(m => m.title)
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── Global error handler ──────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// ── Start ─────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

// Verify Supabase connection on startup
const supabase = require('./lib/supabase');
supabase.from('movies').select('id').limit(1)
  .then(({ error }) => {
    if (error) {
      console.error('❌ Supabase connection check failed:', error.message);
      console.error('   → Make sure you ran the SQL schema in Supabase SQL Editor first!');
    } else {
      console.log('✅ Supabase connected successfully');
    }
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Fatal startup error:', err.message);
    process.exit(1);
  });

module.exports = app;
