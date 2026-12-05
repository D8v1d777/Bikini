import React from 'react';
import { cn } from '../../utils/helpers';
import type { VideoPlacement } from '../../data/collection-themes';

/**
 * VideoPlaceholder Component
 *
 * Displays a placeholder with "VIDEO HERE" label that will be replaced
 * with actual video content. This component is used during development
 * and in production until actual videos are generated and uploaded.
 */

export interface VideoPlaceholderProps {
  /** Video placement metadata from the manifest */
  video: VideoPlacement;
  /** CSS class name */
  className?: string;
  /** Additional container styles */
  style?: React.CSSProperties;
  /** Whether to show the placeholder label (default: true) */
  showPlaceholder?: boolean;
  /** Optional fallback image path (uses posterPath if not provided) */
  fallbackImage?: string;
  /** Optional actual video source (if video is ready) */
  videoSrc?: string;
  /** Autoplay behavior */
  autoPlay?: boolean;
  /** Loop the video */
  loop?: boolean;
  /** Muted state */
  muted?: boolean;
  /** Callback when video element is ready */
  onVideoReady?: () => void;
  /** Callback when video plays */
  onVideoPlay?: () => void;
  /** Callback when video ends */
  onVideoEnd?: () => void;
}

export const VideoPlaceholder: React.FC<VideoPlaceholderProps> = ({
  video,
  className,
  style,
  showPlaceholder = true,
  fallbackImage,
  videoSrc,
  autoPlay = false,
  loop = false,
  muted = true,
  onVideoReady,
  onVideoPlay,
  onVideoEnd,
}) => {
  const aspectRatio = (() => {
    switch (video.aspectRatio) {
      case '16:9':
        return 'aspect-video';
      case '4:3':
        return 'aspect-[4/3]';
      case '3:4':
        return 'aspect-[3/4]';
      case '1:1':
        return 'aspect-square';
      case '21:9':
        return 'aspect-[21/9]';
      case '16:10':
        return 'aspect-[16/10]';
      case '4:5':
        return 'aspect-[4/5]';
      case '9:16':
        return 'aspect-[9/16]';
      default:
        return 'aspect-video';
    }
  })();

  // Render video element if source exists
  if (videoSrc) {
    return (
      <div
        className={cn('relative w-full overflow-hidden rounded-lg', aspectRatio, className)}
        style={style}
      >
        <video
          src={videoSrc}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay={autoPlay}
          loop={loop}
          muted={muted}
          playsInline
          onLoadedMetadata={onVideoReady}
          onPlay={onVideoPlay}
          onEnded={onVideoEnd}
          preload="metadata"
        />

        {/* Loading overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 mx-auto border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-muted-foreground">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show placeholder
  return (
    <div
      className={cn(
        'relative flex items-center justify-center bg-gradient-to-br from-surface-card to-surface-panel rounded-lg overflow-hidden',
        aspectRatio,
        className
      )}
      style={style}
    >
      {/* Background texture pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-16 h-16 absolute top-4 right-4 animate-pulse" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)' }} />
      </div>

      {/* Placeholder content */}
      {showPlaceholder && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-accent"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
          </div>

          <div>
            <h3 className="text-lg font-display text-foreground mb-1">
              {video.label || 'Video Placeholder'}
            </h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              {video.description || video.label}
            </p>
          </div>

          {/* "VIDEO HERE" indicator */}
          <div className="flex items-center gap-2 px-4 py-2 bg-background/50 rounded-full text-sm text-muted-foreground">
            <span className="font-medium text-accent">VIDEO</span>
            <span className="font-bold text-foreground">HERE</span>
          </div>

          {/* Duration hint */}
          <p className="text-xs text-muted-foreground/70">
            Duration: {video.minDuration}-{video.maxDuration}s
          </p>
        </div>
      )}

      {/* Fallback image (uses poster or provided fallback) */}
      {(fallbackImage || video.posterPath) && (
        <img
          src={fallbackImage || video.posterPath}
          alt={video.label || 'Video placeholder'}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'saturate(0.88) contrast(1.04)' }}
        />
      )}
    </div>
  );
};

export default VideoPlaceholder;