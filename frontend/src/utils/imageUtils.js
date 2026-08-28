// SVG-based fallback image generator to ensure every movie image is 100% visible

export function getFallbackPoster(title = 'Movie', genre = 'Cinema') {
  const safeTitle = (title || 'Movie').replace(/["'<>]/g, '');
  const safeGenre = (genre || 'Film').replace(/["'<>]/g, '');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0c0d17"/>
        <stop offset="50%" stop-color="#1d1124"/>
        <stop offset="100%" stop-color="#090910"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="35%" r="60%">
        <stop offset="0%" stop-color="#FF3C4E" stop-opacity="0.52"/>
        <stop offset="100%" stop-color="#0c0d17" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="300" height="450" fill="url(#bg)"/>
    <rect width="300" height="450" fill="url(#glow)"/>
    <circle cx="150" cy="150" r="78" fill="none" stroke="#FF3C4E" stroke-width="3" opacity="0.8"/>
    <circle cx="150" cy="150" r="54" fill="none" stroke="#FF3C4E" stroke-width="2.5" opacity="0.7"/>
    <circle cx="150" cy="150" r="18" fill="#FF3C4E" opacity="0.9"/>
    <rect x="34" y="28" width="92" height="26" rx="13" fill="#FF3C4E" fill-opacity="0.2" stroke="#FF3C4E" stroke-opacity="0.5"/>
    <text x="80" y="45" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#FF3C4E" text-anchor="middle">${safeGenre}</text>
    <rect x="0" y="288" width="300" height="162" fill="#080910" fill-opacity="0.96"/>
    <line x1="24" y1="302" x2="276" y2="302" stroke="#FF3C4E" stroke-width="2" opacity="0.7"/>
    <text x="150" y="348" font-family="Arial, sans-serif" font-size="20" font-weight="900" fill="#ffffff" text-anchor="middle">${safeTitle.slice(0, 22)}</text>
    ${safeTitle.length > 22 ? `<text x="150" y="372" font-family="Arial, sans-serif" font-size="12" fill="#cbd5e1" text-anchor="middle">${safeTitle.slice(22, 40)}</text>` : ''}
    <text x="150" y="410" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="#8892b0" letter-spacing="2" text-anchor="middle">MOVIE HUB</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function getFallbackBackdrop(title = 'Movie', genre = 'Cinema') {
  const safeTitle = (title || 'Movie').replace(/["'<>]/g, '');
  const safeGenre = (genre || 'Film').replace(/["'<>]/g, '');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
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
    <text x="640" y="540" font-family="Arial, sans-serif" font-size="52" font-weight="900" fill="#ffffff" text-anchor="middle">${safeTitle}</text>
    <text x="640" y="590" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#FF3C4E" letter-spacing="3" text-anchor="middle">${safeGenre.toUpperCase()} • CINEMATIC EXPERIENCE</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function handlePosterError(e, title, genre) {
  e.target.onerror = null;
  e.target.src = getFallbackPoster(title, genre);
}

export function handleBackdropError(e, title, genre) {
  e.target.onerror = null;
  e.target.src = getFallbackBackdrop(title, genre);
}
