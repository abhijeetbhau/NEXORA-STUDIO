"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Minimize2, 
  RotateCcw,
  Sparkles,
  Film
} from "lucide-react";

interface CinematicVideoPlayerProps {
  videoSrc: string;
  poster: string;
  title: string;
  category?: string;
  aspectRatio?: "16/9" | "9/16";
  duration?: string;
  resolution?: string;
  fps?: string;
  autoPlay?: boolean; // Always muted if autoPlay
  className?: string;
  onPlayStateChange?: (isPlaying: boolean) => void;
}

export default function CinematicVideoPlayer({
  videoSrc,
  poster,
  title,
  category,
  aspectRatio = "16/9",
  duration,
  resolution,
  fps = "30 FPS",
  autoPlay = false,
  className = "",
  onPlayStateChange,
}: CinematicVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const hideControlsTimer = useRef<NodeJS.Timeout | null>(null);

  const isVertical = aspectRatio === "9/16";

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().then(() => {
        setIsPlaying(true);
        setHasStarted(true);
        onPlayStateChange?.(true);
      }).catch(() => {
        // Autoplay policy or failure
      });
    } else {
      video.pause();
      setIsPlaying(false);
      onPlayStateChange?.(false);
    }
  }, [onPlayStateChange]);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.volume === 0) {
      video.volume = 0.8;
      setVolume(0.8);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    const video = videoRef.current;
    if (!video) return;
    video.volume = val;
    setVolume(val);
    if (val === 0) {
      video.muted = true;
      setIsMuted(true);
    } else if (isMuted) {
      video.muted = false;
      setIsMuted(false);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const bar = progressRef.current;
    const video = videoRef.current;
    if (!bar || !video || !videoDuration) return;

    const rect = bar.getBoundingClientRect();
    const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    video.currentTime = pos * videoDuration;
    setCurrentTime(video.currentTime);
  };

  const toggleFullscreen = async () => {
    const container = containerRef.current;
    if (!container) return;

    if (!document.fullscreenElement) {
      try {
        await container.requestFullscreen();
        setIsFullscreen(true);
      } catch (err) {
        // Fallback or ignore
      }
    } else {
      try {
        await document.exitFullscreen();
        setIsFullscreen(false);
      } catch (err) {}
    }
  };

  const resetControlsTimer = () => {
    setShowControls(true);
    if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
    if (isPlaying) {
      hideControlsTimer.current = setTimeout(() => {
        setShowControls(false);
      }, 2500);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onTimeUpdate = () => setCurrentTime(video.currentTime);
    const onLoadedMetadata = () => {
      setVideoDuration(video.duration);
    };
    const onWaiting = () => setIsBuffering(true);
    const onPlaying = () => {
      setIsBuffering(false);
      setIsPlaying(true);
    };
    const onEnded = () => {
      setIsPlaying(false);
      setShowControls(true);
      onPlayStateChange?.(false);
    };

    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("loadedmetadata", onLoadedMetadata);
    video.addEventListener("waiting", onWaiting);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("ended", onEnded);

    return () => {
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      video.removeEventListener("waiting", onWaiting);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("ended", onEnded);
    };
  }, [onPlayStateChange]);

  const progressPercent = videoDuration ? (currentTime / videoDuration) * 100 : 0;

  return (
    <div
      ref={containerRef}
      onMouseMove={resetControlsTimer}
      onMouseLeave={() => {
        if (isPlaying) setShowControls(false);
      }}
      className={`relative group rounded-2xl overflow-hidden bg-[#09090d] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.85)] select-none ${className}`}
    >
      {/* Blurred Ambient Backdrop for Vertical Videos in Widescreen container */}
      {isVertical && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
          <Image
            src={poster}
            alt=""
            fill
            className="object-cover blur-2xl scale-110 transform"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-[#09090d]/80 backdrop-blur-md" />
        </div>
      )}

      {/* Main Video Viewport */}
      <div 
        className={`relative mx-auto flex items-center justify-center ${
          isVertical ? "max-w-[420px] aspect-[9/16]" : "w-full aspect-[16/9]"
        }`}
      >
        <video
          ref={videoRef}
          src={videoSrc}
          poster={poster}
          playsInline
          muted={isMuted}
          preload="metadata"
          onClick={togglePlay}
          className="w-full h-full object-contain cursor-pointer bg-black"
        />

        {/* Poster / Play Overlay when not started */}
        {!hasStarted && (
          <div 
            onClick={togglePlay}
            className="absolute inset-0 bg-black/40 hover:bg-black/25 transition-all duration-300 flex items-center justify-center cursor-pointer z-10"
          >
            <div className="relative group/btn flex items-center justify-center">
              {/* Outer pulsing ring */}
              <div className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-cyan-500/20 animate-ping opacity-60" />
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black/75 border border-white/30 backdrop-blur-md flex items-center justify-center text-white shadow-[0_0_30px_rgba(6,182,212,0.4)] group-hover/btn:scale-110 group-hover/btn:border-cyan-400 transition-all duration-300">
                <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white translate-x-0.5 text-white" />
              </div>
            </div>

            {/* Tap to Play Audio Hint */}
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs font-mono text-zinc-300 pointer-events-none">
              <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                CLICK TO PLAY IN FULL QUALITY
              </span>
              <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
                {aspectRatio === "16/9" ? "16:9 WIDESCREEN" : "9:16 VERTICAL REEL"}
              </span>
            </div>
          </div>
        )}

        {/* Buffering Spinner */}
        {isBuffering && hasStarted && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 bg-black/20">
            <div className="w-10 h-10 border-2 border-white/20 border-t-cyan-400 rounded-full animate-spin" />
          </div>
        )}

        {/* Big Center Play/Pause Flash on Pause */}
        {hasStarted && !isPlaying && (
          <div 
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/35 cursor-pointer z-10 transition-opacity"
          >
            <div className="w-16 h-16 rounded-full bg-black/70 border border-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-xl hover:scale-110 transition-transform">
              <Play className="w-7 h-7 fill-white translate-x-0.5" />
            </div>
          </div>
        )}

        {/* Top Header Badge Overlay */}
        <div 
          className={`absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-20 transition-opacity duration-300 ${
            showControls ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex items-center gap-2">
            {category && (
              <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest bg-black/75 backdrop-blur-md text-cyan-300 border border-cyan-500/30 uppercase flex items-center gap-1.5">
                <Film className="w-3 h-3 text-cyan-400" />
                {category}
              </span>
            )}
            <span className="text-xs font-mono font-semibold text-white/90 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 truncate max-w-[200px] sm:max-w-xs">
              {title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {resolution && (
              <span className="hidden sm:inline-block px-2.5 py-1 rounded-full text-[10px] font-mono text-zinc-400 bg-black/70 backdrop-blur-md border border-white/10">
                {resolution}
              </span>
            )}
            <span className="px-2.5 py-1 rounded-full text-[10px] font-mono text-zinc-300 bg-black/70 backdrop-blur-md border border-white/10">
              {fps}
            </span>
          </div>
        </div>

        {/* Bottom Control Bar */}
        <div 
          className={`absolute bottom-0 left-0 right-0 p-4 sm:p-5 bg-gradient-to-t from-black/95 via-black/70 to-transparent z-20 transition-opacity duration-300 flex flex-col gap-2.5 ${
            showControls ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        >
          {/* Progress Scrubber */}
          <div
            ref={progressRef}
            onClick={handleProgressClick}
            className="relative w-full h-2 bg-white/15 hover:h-3 rounded-full cursor-pointer transition-all group/progress flex items-center"
          >
            <div
              className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full transition-all"
              style={{ width: `${progressPercent}%` }}
            />
            {/* Scrubber thumb */}
            <div
              className="absolute w-3.5 h-3.5 rounded-full bg-white shadow-md border border-cyan-400 scale-0 group-hover/progress:scale-100 transition-transform -translate-x-1/2"
              style={{ left: `${progressPercent}%` }}
            />
          </div>

          {/* Control Buttons & Timestamps */}
          <div className="flex items-center justify-between text-white text-xs font-mono pt-1">
            <div className="flex items-center gap-3">
              {/* Play / Pause Toggle */}
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-white" />
                ) : (
                  <Play className="w-4 h-4 fill-white translate-x-0.5" />
                )}
              </button>

              {/* Reset to Start */}
              <button
                type="button"
                onClick={() => {
                  if (videoRef.current) {
                    videoRef.current.currentTime = 0;
                  }
                }}
                title="Replay from start"
                className="text-zinc-400 hover:text-white transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              {/* Time Display */}
              <div className="text-[11px] font-mono tracking-wider text-zinc-300">
                <span>{formatTime(currentTime)}</span>
                <span className="text-zinc-500 mx-1">/</span>
                <span className="text-zinc-400">{duration || formatTime(videoDuration)}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              {/* Volume / Mute Controls */}
              <div className="flex items-center gap-1.5 group/vol">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-rose-400" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-cyan-400" />
                  )}
                </button>

                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-14 sm:w-20 h-1 accent-cyan-400 bg-white/20 rounded-lg cursor-pointer"
                  title="Volume"
                />
              </div>

              {/* Fullscreen Button */}
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
