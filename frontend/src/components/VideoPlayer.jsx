import { useEffect, useRef } from 'react';
import Hls from 'hls.js';

/**
 * Extract YouTube video ID from various URL formats, or return null.
 */
function getYouTubeId(url) {
  if (!url) return null;
  // Match: youtube.com/watch?v=ID, youtu.be/ID, youtube.com/embed/ID
  const regex = /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regex);
  return match ? match[1] : null;
}

export default function VideoPlayer({ src, poster, title }) {
  const videoRef = useRef(null);
  const hlsRef = useRef(null);

  const youtubeId = getYouTubeId(src);

  useEffect(() => {
    if (youtubeId) return; // YouTube uses iframe, no HLS setup needed

    const video = videoRef.current;
    if (!video || !src) return;

    if (Hls.isSupported() && (src.includes('.m3u8') || src.includes('hls'))) {
      hlsRef.current = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
      });
      hlsRef.current.loadSource(src);
      hlsRef.current.attachMedia(video);
      hlsRef.current.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(() => {});
      });
    } else {
      video.src = src;
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [src, youtubeId]);

  // YouTube embed
  if (youtubeId) {
    return (
      <div className="relative w-full bg-black rounded-xl overflow-hidden shadow-2xl" style={{ aspectRatio: '16/9' }}>
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&showinfo=0`}
          title={title || 'Video Player'}
          className="w-full h-full"
          style={{ border: 'none' }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
        {/* Title overlay */}
        {title && (
          <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/70 to-transparent pointer-events-none">
            <p className="text-white font-semibold text-sm sm:text-base">{title}</p>
          </div>
        )}
      </div>
    );
  }

  // HLS / direct video
  return (
    <div className="relative w-full bg-black rounded-xl overflow-hidden shadow-2xl" style={{ aspectRatio: '16/9' }}>
      <video
        ref={videoRef}
        controls
        poster={poster}
        className="w-full h-full"
        style={{ background: '#000' }}
        preload="metadata"
      >
        <source src={src} />
        Your browser does not support the video tag.
      </video>
      {/* Title overlay */}
      {title && (
        <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/70 to-transparent pointer-events-none">
          <p className="text-white font-semibold text-sm sm:text-base">{title}</p>
        </div>
      )}
    </div>
  );
}
