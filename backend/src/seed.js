require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY,
  { auth: { persistSession: false } }
);

const BATMAN_BACKDROP = 'https://image.tmdb.org/t/p/w1280/b0PlSFdDwbyFAJlB1lnhkHRSKBd.jpg';

const movies = [
  {
    title: 'Interstellar', year: 2014, duration: '2h 49m', rating: 8.7, num_reviews: 1243,
    plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    genres: ['Sci-Fi', 'Drama', 'Adventure'], director: 'Christopher Nolan',
    movie_cast: [{ name: 'Matthew McConaughey', character: 'Cooper' }, { name: 'Anne Hathaway', character: 'Brand' }],
    language: 'English', quality: '4K',
    poster:   'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',
    stream_url: 'https://www.youtube.com/watch?v=zSWdZVtXT7E',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '4.2 GB', url: '#' }],
    views: 98420, downloads: 23100, is_trending: true, is_featured: true
  },
  {
    title: 'The Dark Knight', year: 2008, duration: '2h 32m', rating: 9.0, num_reviews: 2341,
    plot: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest tests of his ability to fight injustice.',
    genres: ['Action', 'Crime', 'Drama'], director: 'Christopher Nolan',
    movie_cast: [{ name: 'Christian Bale', character: 'Bruce Wayne' }, { name: 'Heath Ledger', character: 'The Joker' }],
    language: 'English', quality: '4K',
    poster:   'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/dqK9Hag1054tghRQSqLSfrkvmXA.jpg',
    stream_url: 'https://www.youtube.com/watch?v=EXeTwQWrcwY',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '5.1 GB', url: '#' }],
    views: 145200, downloads: 41500, is_trending: true, is_featured: true
  },
  {
    title: 'Inception', year: 2010, duration: '2h 28m', rating: 8.8, num_reviews: 1876,
    plot: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    genres: ['Action', 'Sci-Fi', 'Thriller'], director: 'Christopher Nolan',
    movie_cast: [{ name: 'Leonardo DiCaprio', character: 'Cobb' }, { name: 'Joseph Gordon-Levitt', character: 'Arthur' }],
    language: 'English', quality: '4K',
    poster:   'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/8ZTVqvKDQ8emSGUEMjsS4yHAiol.jpg',
    stream_url: 'https://www.youtube.com/watch?v=YoHD9XEInc0',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '4.7 GB', url: '#' }],
    views: 121300, downloads: 33700, is_trending: true, is_featured: false
  },
  {
    title: 'Dune', year: 2021, duration: '2h 35m', rating: 8.0, num_reviews: 987,
    plot: "Feature adaptation of Frank Herbert's science fiction novel about the son of a noble family entrusted with the protection of the most valuable asset in the galaxy.",
    genres: ['Sci-Fi', 'Adventure', 'Drama'], director: 'Denis Villeneuve',
    movie_cast: [{ name: 'Timothée Chalamet', character: 'Paul Atreides' }, { name: 'Zendaya', character: 'Chani' }],
    language: 'English', quality: 'FHD',
    poster:   'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/iopYFB1b6Bh7FWZh3onQhph1sih.jpg',
    stream_url: 'https://www.youtube.com/watch?v=n9xhJrPXop4',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '5.8 GB', url: '#' }],
    views: 87400, downloads: 21200, is_trending: true, is_featured: false
  },
  {
    title: 'Avengers: Endgame', year: 2019, duration: '3h 1m', rating: 8.4, num_reviews: 2100,
    plot: "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.",
    genres: ['Action', 'Adventure', 'Sci-Fi'], director: 'Anthony Russo',
    movie_cast: [{ name: 'Robert Downey Jr.', character: 'Tony Stark' }, { name: 'Chris Evans', character: 'Steve Rogers' }],
    language: 'English', quality: '4K',
    poster:   'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg',
    stream_url: 'https://www.youtube.com/watch?v=TcMBFSGVi1c',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '6.2 GB', url: '#' }],
    views: 198700, downloads: 67800, is_trending: false, is_featured: true
  },
  {
    title: 'The Shawshank Redemption', year: 1994, duration: '2h 22m', rating: 9.3, num_reviews: 3200,
    plot: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    genres: ['Drama', 'Crime'], director: 'Frank Darabont',
    movie_cast: [{ name: 'Tim Robbins', character: 'Andy Dufresne' }, { name: 'Morgan Freeman', character: 'Ellis Boyd' }],
    language: 'English', quality: 'HD',
    poster:   'https://image.tmdb.org/t/p/w500/9cqN1wXHQ3B6ChPbeVhioyvL6wB.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/zfbjg21uJPBhZ42GGoMYwNvODmt.jpg',
    stream_url: 'https://www.youtube.com/watch?v=PLl99DlL6b4',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '2.8 GB', url: '#' }],
    views: 210500, downloads: 72400, is_trending: false, is_featured: false
  },
  {
    title: 'Parasite', year: 2019, duration: '2h 12m', rating: 8.6, num_reviews: 1654,
    plot: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    genres: ['Thriller', 'Drama', 'Comedy'], director: 'Bong Joon-ho',
    movie_cast: [{ name: 'Song Kang-ho', character: 'Ki-taek' }, { name: 'Lee Sun-kyun', character: 'Park Dong-ik' }],
    language: 'Korean', quality: 'FHD',
    poster:   'https://image.tmdb.org/t/p/w500/7ssT523eeWSAWC5v9bFfaZaBEvw.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/hiAs1xrCGnJ4J21t9l28vRxnvqB.jpg',
    stream_url: 'https://www.youtube.com/watch?v=5xH0HfJHsaY',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '3.5 GB', url: '#' }],
    views: 78900, downloads: 19800, is_trending: false, is_featured: false
  },
  {
    title: 'Spider-Man: No Way Home', year: 2021, duration: '2h 28m', rating: 8.3, num_reviews: 1890,
    plot: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.",
    genres: ['Action', 'Adventure', 'Sci-Fi'], director: 'Jon Watts',
    movie_cast: [{ name: 'Tom Holland', character: 'Peter Parker' }, { name: 'Zendaya', character: 'MJ' }],
    language: 'English', quality: '4K',
    poster:   'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/iQFcwSGbZXMkeyKrxbPnwnRo5fl.jpg',
    stream_url: 'https://www.youtube.com/watch?v=JfVOs4VSpmA',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '4.9 GB', url: '#' }],
    views: 156800, downloads: 48200, is_trending: true, is_featured: false
  },
  {
    title: 'Avatar: The Way of Water', year: 2022, duration: '3h 12m', rating: 7.6, num_reviews: 1120,
    plot: "Jake Sully lives with his newfound family on Pandora. Once a familiar threat returns, Jake must work with Neytiri and the Na'vi race to protect their home.",
    genres: ['Action', 'Adventure', 'Sci-Fi'], director: 'James Cameron',
    movie_cast: [{ name: 'Sam Worthington', character: 'Jake Sully' }, { name: 'Zoe Saldaña', character: 'Neytiri' }],
    language: 'English', quality: '4K',
    poster:   'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/ovM06PdF3M8wvKb06i4sjW3xoww.jpg',
    stream_url: 'https://www.youtube.com/watch?v=d9MyW72ELq0',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '7.4 GB', url: '#' }],
    views: 93200, downloads: 28600, is_trending: false, is_featured: true
  },
  {
    title: 'Top Gun: Maverick', year: 2022, duration: '2h 11m', rating: 8.3, num_reviews: 1560,
    plot: "After more than thirty years of service, Pete Mitchell is where he belongs, pushing the envelope as a courageous test pilot.",
    genres: ['Action', 'Drama'], director: 'Joseph Kosinski',
    movie_cast: [{ name: 'Tom Cruise', character: 'Pete "Maverick" Mitchell' }, { name: 'Miles Teller', character: 'Bradley "Rooster" Bradshaw' }],
    language: 'English', quality: 'FHD',
    poster:   'https://image.tmdb.org/t/p/w500/62HCnUTHJl8klk74a44ojbpjU7.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/AaV1YIdWKnjAIAOe8StWKG2wme.jpg',
    stream_url: 'https://www.youtube.com/watch?v=giXco2jaZ_4',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '4.3 GB', url: '#' }],
    views: 112400, downloads: 35900, is_trending: true, is_featured: false
  },
  {
    title: 'The Matrix', year: 1999, duration: '2h 16m', rating: 8.7, num_reviews: 2890,
    plot: 'When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth — the life he knows is the elaborate deception of an evil cyber-intelligence.',
    genres: ['Action', 'Sci-Fi'], director: 'The Wachowskis',
    movie_cast: [{ name: 'Keanu Reeves', character: 'Neo' }, { name: 'Laurence Fishburne', character: 'Morpheus' }],
    language: 'English', quality: 'HD',
    poster:   'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg',
    stream_url: 'https://www.youtube.com/watch?v=vKQi3bBA1y8',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '3.2 GB', url: '#' }],
    views: 178300, downloads: 58700, is_trending: false, is_featured: false
  },
  {
    title: 'Oppenheimer', year: 2023, duration: '3h', rating: 8.5, num_reviews: 1320,
    plot: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
    genres: ['Drama', 'History', 'Thriller'], director: 'Christopher Nolan',
    movie_cast: [{ name: 'Cillian Murphy', character: 'J. Robert Oppenheimer' }, { name: 'Emily Blunt', character: 'Kitty Oppenheimer' }],
    language: 'English', quality: '4K',
    poster:   'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
    stream_url: 'https://www.youtube.com/watch?v=uYPbbksJxIg',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '6.5 GB', url: '#' }],
    views: 134600, downloads: 42300, is_trending: true, is_featured: true
  },
  {
    title: 'Barbie', year: 2023, duration: '1h 54m', rating: 7.0, num_reviews: 980,
    plot: 'Barbie and Ken are having the time of their lives in the colorful world of Barbie Land. When they get a chance to visit the real world, Barbie faces an identity crisis.',
    genres: ['Comedy', 'Fantasy', 'Adventure'], director: 'Greta Gerwig',
    movie_cast: [{ name: 'Margot Robbie', character: 'Barbie' }, { name: 'Ryan Gosling', character: 'Ken' }],
    language: 'English', quality: 'FHD',
    poster:   'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/3N5QNUqS76GFYNoEayfkkJyAyTN.jpg',
    stream_url: 'https://www.youtube.com/watch?v=pBk4NYhWNMM',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '3.7 GB', url: '#' }],
    views: 89700, downloads: 22100, is_trending: false, is_featured: false
  },
  {
    title: 'John Wick: Chapter 4', year: 2023, duration: '2h 49m', rating: 7.8, num_reviews: 1100,
    plot: 'John Wick uncovers a path to defeating the High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe.',
    genres: ['Action', 'Crime', 'Thriller'], director: 'Chad Stahelski',
    movie_cast: [{ name: 'Keanu Reeves', character: 'John Wick' }, { name: 'Donnie Yen', character: 'Caine' }],
    language: 'English', quality: '4K',
    poster:   'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/7I6VUdPj6tQECNHdviJkUHD2u89.jpg',
    stream_url: 'https://www.youtube.com/watch?v=qEVUtrk8_B4',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '5.6 GB', url: '#' }],
    views: 102300, downloads: 31200, is_trending: true, is_featured: true
  },
  {
    title: 'Killers of the Flower Moon', year: 2023, duration: '3h 26m', rating: 7.6, num_reviews: 890,
    plot: 'Members of the Osage Nation are murdered under mysterious circumstances in 1920s Oklahoma, sparking a major FBI investigation.',
    genres: ['Crime', 'Drama', 'History'], director: 'Martin Scorsese',
    movie_cast: [{ name: 'Leonardo DiCaprio', character: 'Ernest Burkhart' }, { name: 'Lily Gladstone', character: 'Mollie Burkhart' }],
    language: 'English', quality: '4K',
    poster:   'https://image.tmdb.org/t/p/w500/dB6ByTRiRLrMJMTYMhFoqrGpJOp.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/ss0Os3uWJfQAENILHZUdX8Tt1OC.jpg',
    stream_url: 'https://www.youtube.com/watch?v=EP34Yoxs3FQ',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '7.8 GB', url: '#' }],
    views: 67400, downloads: 18900, is_trending: false, is_featured: true
  },
  {
    title: 'Poor Things', year: 2023, duration: '2h 21m', rating: 8.0, num_reviews: 760,
    plot: 'The incredible tale about the fantastical evolution of Bella Baxter, a young woman brought back to life by the brilliant and unorthodox scientist Dr. Godwin Baxter.',
    genres: ['Comedy', 'Drama', 'Fantasy'], director: 'Yorgos Lanthimos',
    movie_cast: [{ name: 'Emma Stone', character: 'Bella Baxter' }, { name: 'Mark Ruffalo', character: 'Duncan Wedderburn' }],
    language: 'English', quality: 'FHD',
    poster:   'https://image.tmdb.org/t/p/w500/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/rSPw7tgCH9c6NqICZef4kZjFOQ5.jpg',
    stream_url: 'https://www.youtube.com/watch?v=RlbR5N6veqw',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '4.1 GB', url: '#' }],
    views: 54200, downloads: 14800, is_trending: false, is_featured: false
  },
  {
    title: 'Past Lives', year: 2023, duration: '1h 45m', rating: 7.9, num_reviews: 620,
    plot: 'Two childhood friends are separated, then reconnected over two decades, only for fate to deliver them one final reunion.',
    genres: ['Drama', 'Romance'], director: 'Celine Song',
    movie_cast: [{ name: 'Greta Lee', character: 'Nora' }, { name: 'Teo Yoo', character: 'Hae Sung' }],
    language: 'English', quality: 'HD',
    poster:   'https://image.tmdb.org/t/p/w500/k3waqVXSnFLXSaFHAqyDXGtZwZR.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg',
    stream_url: 'https://www.youtube.com/watch?v=kA244xewjcI',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '2.6 GB', url: '#' }],
    views: 38900, downloads: 11200, is_trending: false, is_featured: false
  },
  {
    title: 'Guardians of the Galaxy Vol. 3', year: 2023, duration: '2h 30m', rating: 7.9, num_reviews: 1340,
    plot: 'Still reeling from the loss of Gamora, Peter Quill rallies his team to defend the universe and protect one of their own on a mission that could mean the end of the Guardians.',
    genres: ['Action', 'Adventure', 'Comedy'], director: 'James Gunn',
    movie_cast: [{ name: 'Chris Pratt', character: 'Peter Quill' }, { name: 'Zoe Saldaña', character: 'Gamora' }],
    language: 'English', quality: '4K',
    poster:   'https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/5YZbUmjbMa3ClvSW1Wj3D6XGkVA.jpg',
    stream_url: 'https://www.youtube.com/watch?v=u3V5KDHRQvk',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '5.2 GB', url: '#' }],
    views: 118700, downloads: 36400, is_trending: true, is_featured: false
  },
  {
    title: 'The Batman', year: 2022, duration: '2h 56m', rating: 7.8, num_reviews: 1780,
    plot: "In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing a serial killer known as the Riddler.",
    genres: ['Action', 'Crime', 'Drama'], director: 'Matt Reeves',
    movie_cast: [{ name: 'Robert Pattinson', character: 'Bruce Wayne' }, { name: 'Zoë Kravitz', character: 'Selina Kyle' }],
    language: 'English', quality: '4K',
    poster: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',
    backdrop: BATMAN_BACKDROP,
    stream_url: 'https://www.youtube.com/watch?v=mqqft2x_Aa4',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '6.1 GB', url: '#' }],
    views: 143500, downloads: 44700, is_trending: false, is_featured: true
  },
  {
    title: 'Everything Everywhere All at Once', year: 2022, duration: '2h 19m', rating: 8.0, num_reviews: 1450,
    plot: 'An aging Chinese immigrant is swept up in an insane adventure, where she alone can save the world by exploring other universes connecting with the lives she could have led.',
    genres: ['Action', 'Adventure', 'Comedy'], director: 'Daniel Kwan, Daniel Scheinert',
    movie_cast: [{ name: 'Michelle Yeoh', character: 'Evelyn Wang' }, { name: 'Ke Huy Quan', character: 'Waymond Wang' }],
    language: 'English', quality: 'FHD',
    poster:   'https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/ss0Os3uWJfQAENILHZUdX8Tt1OC.jpg',
    stream_url: 'https://www.youtube.com/watch?v=wxN1T1qdQ9g',
    download_url: '#', download_formats: [{ format: 'MP4 HD', size: '4.8 GB', url: '#' }],
    views: 96200, downloads: 27800, is_trending: false, is_featured: false
  },
];

async function seed() {
  console.log('\n🎬 MovieHub Supabase Seeder\n');

  // Clear existing movies
  console.log('🗑  Clearing existing movies table...');
  const { error: delErr } = await supabase.from('movies').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  if (delErr) {
    console.error('❌ Failed to clear movies:', delErr.message);
    process.exit(1);
  }

  // Insert all movies
  console.log(`📥 Inserting ${movies.length} movies...\n`);
  const { data, error } = await supabase.from('movies').insert(movies).select('id, title');
  if (error) {
    console.error('❌ Insert failed:', error.message);
    process.exit(1);
  }

  data.forEach(m => console.log(`  ✅  ${m.title}`));

  console.log(`\n──────────────────────────────────────────`);
  console.log(`✅  Successfully seeded ${data.length} movies into Supabase!`);
  console.log(`──────────────────────────────────────────\n`);
  process.exit(0);
}

seed().catch(err => {
  console.error('❌ Seed error:', err.message);
  process.exit(1);
});
