import React, { useEffect, useRef, memo } from 'react';
import Hls from 'hls.js';

interface VideoPlayerProps {
  src: string;
  className?: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, className }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let hls: Hls | null = null;
    const video = videoRef.current;

    if (!video) return;

    if (Hls.isSupported()) {
      hls = new Hls({
        capLevelToPlayerSize: false, // Don't limit quality to player size
        autoStartLoad: true,
        startLevel: -1,
        debug: false,
        enableWorker: true, // Use a worker for better performance
      });
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        // Manually select the highest quality level
        if (hls && hls.levels.length > 0) {
          hls.currentLevel = hls.levels.length - 1; 
        }
        video.play().catch(e => console.error("Auto-play failed:", e));
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // For Safari which has native support
      video.src = src;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(e => console.error("Auto-play failed:", e));
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={className}
      muted
      loop
      playsInline
      autoPlay
      style={{ pointerEvents: 'none', objectFit: 'cover' }}
    />
  );
};

export default memo(VideoPlayer);
