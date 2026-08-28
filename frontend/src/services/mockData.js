import { getFallbackPoster, getFallbackBackdrop } from '../utils/imageUtils';

// Built-in mock movie data — used when the backend is unavailable
export const MOCK_MOVIES = [
  {
    _id: 'm1', title: 'Interstellar', year: 2014, duration: '2h 49m', rating: 8.7, numReviews: 1243,
    plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    genres: ['Sci-Fi', 'Drama', 'Adventure'], director: 'Christopher Nolan',
    cast: [{ name: 'Matthew McConaughey', character: 'Cooper' }, { name: 'Anne Hathaway', character: 'Brand' }],
    language: 'English', quality: '4K',
    poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=zSWdZVtXT7E',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '4.2 GB', url: '#' }, { format: 'MP4 SD', size: '1.8 GB', url: '#' }],
    views: 98420, downloads: 23100, isTrending: true, isFeatured: true, reviews: []
  },
  {
    _id: 'm2', title: 'The Dark Knight', year: 2008, duration: '2h 32m', rating: 9.0, numReviews: 2341,
    plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    genres: ['Action', 'Crime', 'Drama'], director: 'Christopher Nolan',
    cast: [{ name: 'Christian Bale', character: 'Bruce Wayne' }, { name: 'Heath Ledger', character: 'The Joker' }],
    language: 'English', quality: '4K',
    poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/dqK9Hag1054tghRQSqLSfrkvmXA.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=EXeTwQWrcwY',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '5.1 GB', url: '#' }],
    views: 145200, downloads: 41500, isTrending: true, isFeatured: true, reviews: []
  },
  {
    _id: 'm3', title: 'Inception', year: 2010, duration: '2h 28m', rating: 8.8, numReviews: 1876,
    plot: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    genres: ['Action', 'Sci-Fi', 'Thriller'], director: 'Christopher Nolan',
    cast: [{ name: 'Leonardo DiCaprio', character: 'Cobb' }, { name: 'Joseph Gordon-Levitt', character: 'Arthur' }],
    language: 'English', quality: '4K',
    poster: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/8ZTVqvKDQ8emSGUEMjsS4yHAiol.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=YoHD9XEInc0',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '4.7 GB', url: '#' }],
    views: 121300, downloads: 33700, isTrending: true, isFeatured: false, reviews: []
  },
  {
    _id: 'm4', title: 'Dune', year: 2021, duration: '2h 35m', rating: 8.0, numReviews: 987,
    plot: "Feature adaptation of Frank Herbert's science fiction novel about the son of a noble family entrusted with the protection of the most valuable asset in the galaxy.",
    genres: ['Sci-Fi', 'Adventure', 'Drama'], director: 'Denis Villeneuve',
    cast: [{ name: 'Timothée Chalamet', character: 'Paul Atreides' }, { name: 'Zendaya', character: 'Chani' }],
    language: 'English', quality: 'FHD',
    poster: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/iopYFB1b6Bh7FWZh3onQhph1sih.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=n9xhJrPXop4',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '5.8 GB', url: '#' }],
    views: 87400, downloads: 21200, isTrending: true, isFeatured: false, reviews: []
  },
  {
    _id: 'm5', title: 'Avengers: Endgame', year: 2019, duration: '3h 1m', rating: 8.4, numReviews: 2100,
    plot: "After the devastating events of Infinity War, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
    genres: ['Action', 'Adventure', 'Sci-Fi'], director: 'Anthony Russo',
    cast: [{ name: 'Robert Downey Jr.', character: 'Tony Stark' }, { name: 'Chris Evans', character: 'Steve Rogers' }],
    language: 'English', quality: '4K',
    poster: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=TcMBFSGVi1c',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '6.2 GB', url: '#' }],
    views: 198700, downloads: 67800, isTrending: false, isFeatured: true, reviews: []
  },
  {
    _id: 'm6', title: 'The Shawshank Redemption', year: 1994, duration: '2h 22m', rating: 9.3, numReviews: 3200,
    plot: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    genres: ['Drama', 'Crime'], director: 'Frank Darabont',
    cast: [{ name: 'Tim Robbins', character: 'Andy Dufresne' }, { name: 'Morgan Freeman', character: 'Ellis Boyd' }],
    language: 'English', quality: 'HD',
    poster: 'https://image.tmdb.org/t/p/w500/9cqN1wXHQ3B6ChPbeVhioyvL6wB.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/zfbjg21uJPBhZ42GGoMYwNvODmt.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=PLl99DlL6b4',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '2.8 GB', url: '#' }],
    views: 210500, downloads: 72400, isTrending: false, isFeatured: false, reviews: []
  },
  {
    _id: 'm7', title: 'Parasite', year: 2019, duration: '2h 12m', rating: 8.6, numReviews: 1654,
    plot: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    genres: ['Thriller', 'Drama', 'Comedy'], director: 'Bong Joon-ho',
    cast: [{ name: 'Song Kang-ho', character: 'Ki-taek' }],
    language: 'Korean', quality: 'FHD',
    poster: 'https://image.tmdb.org/t/p/w500/7ssT523eeWSAWC5v9bFfaZaBEvw.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/hiAs1xrCGnJ4J21t9l28vRxnvqB.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=5xH0HfJHsaY',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '3.5 GB', url: '#' }],
    subtitles: [{ language: 'English', url: '#' }, { language: 'Spanish', url: '#' }],
    views: 78900, downloads: 19800, isTrending: false, isFeatured: false, reviews: []
  },
  {
    _id: 'm8', title: 'Spider-Man: No Way Home', year: 2021, duration: '2h 28m', rating: 8.3, numReviews: 1890,
    plot: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.",
    genres: ['Action', 'Adventure', 'Sci-Fi'], director: 'Jon Watts',
    cast: [{ name: 'Tom Holland', character: 'Peter Parker' }, { name: 'Zendaya', character: 'MJ' }],
    language: 'English', quality: '4K',
    poster: 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/iQFcwSGbZXMkeyKrxbPnwnRo5fl.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=JfVOs4VSpmA',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '4.9 GB', url: '#' }],
    views: 156800, downloads: 48200, isTrending: true, isFeatured: false, reviews: []
  },
  {
    _id: 'm9', title: 'Avatar: The Way of Water', year: 2022, duration: '3h 12m', rating: 7.6, numReviews: 1120,
    plot: "Jake Sully lives with his newfound family on Pandora. Once a familiar threat returns, Jake must work with Neytiri and the Na'vi race to protect their home.",
    genres: ['Action', 'Adventure', 'Sci-Fi'], director: 'James Cameron',
    cast: [{ name: 'Sam Worthington', character: 'Jake Sully' }, { name: 'Zoe Saldaña', character: 'Neytiri' }],
    language: 'English', quality: '4K',
    poster: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/ovM06PdF3M8wvKb06i4sjW3xoww.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=d9MyW72ELq0',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '7.4 GB', url: '#' }],
    views: 93200, downloads: 28600, isTrending: false, isFeatured: true, reviews: []
  },
  {
    _id: 'm10', title: 'Top Gun: Maverick', year: 2022, duration: '2h 11m', rating: 8.3, numReviews: 1560,
    plot: "After more than thirty years of service as one of the Navy's top aviators, Pete Mitchell is where he belongs, pushing the envelope as a courageous test pilot.",
    genres: ['Action', 'Drama'], director: 'Joseph Kosinski',
    cast: [{ name: 'Tom Cruise', character: 'Maverick' }, { name: 'Miles Teller', character: 'Rooster' }],
    language: 'English', quality: 'FHD',
    poster: 'https://image.tmdb.org/t/p/w500/n0YuM4f5lvGAP6MAW2kBIzugXnc.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/AaV1YIdWKnjAIAOe8UUKBFm327v.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=giXco2jaZ_4',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '4.3 GB', url: '#' }],
    views: 112400, downloads: 35900, isTrending: true, isFeatured: false, reviews: []
  },
  {
    _id: 'm11', title: 'The Matrix', year: 1999, duration: '2h 16m', rating: 8.7, numReviews: 2890,
    plot: 'When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth – the life he knows is the elaborate deception of an evil cyber-intelligence.',
    genres: ['Action', 'Sci-Fi'], director: 'The Wachowskis',
    cast: [{ name: 'Keanu Reeves', character: 'Neo' }, { name: 'Laurence Fishburne', character: 'Morpheus' }],
    language: 'English', quality: 'HD',
    poster: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=vKQi3bBA1y8',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '3.2 GB', url: '#' }],
    views: 178300, downloads: 58700, isTrending: false, isFeatured: false, reviews: []
  },
  {
    _id: 'm12', title: 'Oppenheimer', year: 2023, duration: '3h', rating: 8.5, numReviews: 1320,
    plot: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
    genres: ['Drama', 'History', 'Thriller'], director: 'Christopher Nolan',
    cast: [{ name: 'Cillian Murphy', character: 'J. Robert Oppenheimer' }, { name: 'Emily Blunt', character: 'Kitty Oppenheimer' }],
    language: 'English', quality: '4K',
    poster: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=uYPbbksJxIg',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '6.5 GB', url: '#' }],
    views: 134600, downloads: 42300, isTrending: true, isFeatured: true, reviews: []
  },
  {
    _id: 'm13', title: 'The Batman', year: 2022, duration: '2h 56m', rating: 7.8, numReviews: 1780,
    plot: 'In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing a serial killer known as the Riddler.',
    genres: ['Action', 'Crime', 'Drama'], director: 'Matt Reeves',
    cast: [{ name: 'Robert Pattinson', character: 'Bruce Wayne' }, { name: 'Zoe Kravitz', character: 'Selina Kyle' }],
    language: 'English', quality: '4K',
    poster: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',
    backdrop: getFallbackBackdrop('The Batman', 'Crime'),
    streamUrl: 'https://www.youtube.com/watch?v=mqqft2x_Aa4',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '4.8 GB', url: '#' }],
    views: 143500, downloads: 44700, isTrending: false, isFeatured: true, reviews: []
  },
  {
    _id: 'm14', title: 'John Wick: Chapter 4', year: 2023, duration: '2h 49m', rating: 7.8, numReviews: 1100,
    plot: 'John Wick uncovers a path to defeating the High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe.',
    genres: ['Action', 'Crime', 'Thriller'], director: 'Chad Stahelski',
    cast: [{ name: 'Keanu Reeves', character: 'John Wick' }, { name: 'Donnie Yen', character: 'Caine' }],
    language: 'English', quality: '4K',
    poster: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg',
    backdrop: getFallbackBackdrop('John Wick: Chapter 4', 'Action'),
    streamUrl: 'https://www.youtube.com/watch?v=qEVUtrk8_B4',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '5.3 GB', url: '#' }],
    views: 102300, downloads: 31400, isTrending: true, isFeatured: false, reviews: []
  },
  {
    _id: 'm15', title: 'The Godfather', year: 1972, duration: '2h 55m', rating: 9.2, numReviews: 4100,
    plot: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    genres: ['Crime', 'Drama'], director: 'Francis Ford Coppola',
    cast: [{ name: 'Marlon Brando', character: 'Vito Corleone' }, { name: 'Al Pacino', character: 'Michael Corleone' }],
    language: 'English', quality: 'HD',
    poster: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLeMLoZe4N6o.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/rSPw7tgCH9c6NqICZef4kZjFOQ5.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=UaVTIH8mujA',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '4.8 GB', url: '#' }],
    views: 234800, downloads: 84300, isTrending: false, isFeatured: true, reviews: []
  },
  {
    _id: 'm16', title: 'Pulp Fiction', year: 1994, duration: '2h 34m', rating: 8.9, numReviews: 3450,
    plot: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
    genres: ['Crime', 'Drama', 'Thriller'], director: 'Quentin Tarantino',
    cast: [{ name: 'John Travolta', character: 'Vincent Vega' }, { name: 'Samuel L. Jackson', character: 'Jules Winnfield' }],
    language: 'English', quality: 'HD',
    poster: 'https://image.tmdb.org/t/p/w500/fIE3lAGcZDV1G6XM5KmuWnNsPp1.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=s7EdQ4FqbhY',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '3.9 GB', url: '#' }],
    views: 192400, downloads: 65700, isTrending: false, isFeatured: false, reviews: []
  },
  {
    _id: 'm17', title: 'Gladiator', year: 2000, duration: '2h 35m', rating: 8.5, numReviews: 2780,
    plot: 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.',
    genres: ['Action', 'Adventure', 'Drama'], director: 'Ridley Scott',
    cast: [{ name: 'Russell Crowe', character: 'Maximus' }, { name: 'Joaquin Phoenix', character: 'Commodus' }],
    language: 'English', quality: 'FHD',
    poster: 'https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/ch4Du2u0tB5U0c5e7Tf5L5h3.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=owK1qxDselE',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '5.1 GB', url: '#' }],
    views: 148700, downloads: 49200, isTrending: false, isFeatured: false, reviews: []
  },
  {
    _id: 'm18', title: 'Gravity', year: 2013, duration: '1h 31m', rating: 7.7, numReviews: 1340,
    plot: 'Two astronauts work together to survive after an accident leaves them stranded in space.',
    genres: ['Sci-Fi', 'Thriller', 'Drama'], director: 'Alfonso Cuarón',
    cast: [{ name: 'Sandra Bullock', character: 'Dr. Ryan Stone' }, { name: 'George Clooney', character: 'Matt Kowalski' }],
    language: 'English', quality: 'FHD',
    poster: 'https://image.tmdb.org/t/p/w500/6LopSPFfrAUXjr4VHgOIQQnbpns.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/bUuINxsqGc6MWe6Z2dMmH4JVpla.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=OiTiKOy59o4',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '2.6 GB', url: '#' }],
    views: 94300, downloads: 27800, isTrending: false, isFeatured: false, reviews: []
  },
  {
    _id: 'm19', title: 'Guardians of the Galaxy', year: 2014, duration: '2h 1m', rating: 8.0, numReviews: 1780,
    plot: 'A group of intergalactic criminals must pull together to stop a fanatical warrior with plans to purge the universe.',
    genres: ['Action', 'Comedy', 'Sci-Fi'], director: 'James Gunn',
    cast: [{ name: 'Chris Pratt', character: 'Star-Lord' }, { name: 'Zoe Saldaña', character: 'Gamora' }],
    language: 'English', quality: '4K',
    poster: 'https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/uLtVGaIbGlBWg4m5BGoBEj7h8lA.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=d96cjJhvlMA',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '4.2 GB', url: '#' }],
    views: 132100, downloads: 39800, isTrending: true, isFeatured: false, reviews: []
  },
  {
    _id: 'm20', title: 'Everything Everywhere All at Once', year: 2022, duration: '2h 19m', rating: 7.8, numReviews: 1450,
    plot: 'An aging Chinese immigrant is swept up in an insane adventure where she alone can save the world by exploring other universes.',
    genres: ['Action', 'Comedy', 'Sci-Fi'], director: 'Daniel Kwan',
    cast: [{ name: 'Michelle Yeoh', character: 'Evelyn Wang' }, { name: 'Ke Huy Quan', character: 'Waymond Wang' }],
    language: 'English', quality: 'FHD',
    poster: 'https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/ss0Os3uWJfQAENILHZUdX8Tt1OC.jpg',
    streamUrl: 'https://www.youtube.com/watch?v=wxN1T1qdQ9g',
    downloadUrl: '#', downloadFormats: [{ format: 'MP4 HD', size: '4.1 GB', url: '#' }],
    views: 76500, downloads: 18900, isTrending: false, isFeatured: false, reviews: []
  },
];

// ── Filter & sort helpers ─────────────────────────────────────────────────────
function applyFilters(movies, { genre, search, trending, featured }) {
  let r = [...movies];
  if (featured === 'true') r = r.filter(m => m.isFeatured);
  if (trending === 'true') r = r.filter(m => m.isTrending);
  if (genre && genre !== 'All') r = r.filter(m => m.genres.includes(genre));
  if (search) r = r.filter(m => m.title.toLowerCase().includes(search.toLowerCase()));
  return r;
}

function applySort(movies, sort) {
  const m = [...movies];
  if (sort === 'popular') return m.sort((a, b) => b.views - a.views);
  if (sort === 'rating')  return m.sort((a, b) => b.rating - a.rating);
  if (sort === 'title')   return m.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'oldest')  return m.sort((a, b) => a.year - b.year);
  return m.sort((a, b) => b.year - a.year);
}

// ── Mock API — mirrors real backend response shape ────────────────────────────
export const mockMoviesAPI = {
  getAll: ({ genre, search, sort, page = 1, limit = 20, featured, trending } = {}) => {
    let result = applyFilters(MOCK_MOVIES, { genre, search, trending, featured });
    result = applySort(result, sort);
    const total = result.length;
    const start = (Number(page) - 1) * Number(limit);
    const movies = result.slice(start, start + Number(limit));
    return { data: { movies, total, page: Number(page), pages: Math.ceil(total / Number(limit)) } };
  },

  getById: (id) => {
    const movie = MOCK_MOVIES.find(m => m._id === id);
    if (!movie) throw new Error('Movie not found');
    return { data: { movie: { ...movie, views: movie.views + 1 } } };
  },

  getAnalytics: () => {
    const totalViews = MOCK_MOVIES.reduce((s, m) => s + m.views, 0);
    const totalDownloads = MOCK_MOVIES.reduce((s, m) => s + m.downloads, 0);
    const topMovies = [...MOCK_MOVIES].sort((a, b) => b.views - a.views).slice(0, 5);
    const genreMap = {};
    MOCK_MOVIES.forEach(m => m.genres.forEach(g => { genreMap[g] = (genreMap[g] || 0) + 1; }));
    const genreStats = Object.entries(genreMap).map(([_id, count]) => ({ _id, count })).sort((a, b) => b.count - a.count);
    const monthlyViews = [1,2,3,4,5,6,7,8,9,10,11,12].map(_id => ({
      _id,
      views: Math.floor(Math.random() * 50000 + 10000)
    }));
    return { data: { analytics: { totalMovies: MOCK_MOVIES.length, totalViews, totalDownloads, topMovies, genreStats, monthlyViews } } };
  },
};
