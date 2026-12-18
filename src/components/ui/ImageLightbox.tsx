"use client";

import { useEffect, useCallback, useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Minimize2, 
  ZoomIn, 
  ZoomOut,
  Download,
  Info
} from "lucide-react";

interface ImageLightboxProps {
  images: string[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
  title?: string;
  captions?: string[];
}

export default function ImageLightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
  title,
  captions,
}: ImageLightboxProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const handlePrev = useCallback(() => {
    setIsZoomed(false);
    onNavigate((currentIndex - 1 + images.length) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  const handleNext = useCallback(() => {
    setIsZoomed(false);
    onNavigate((currentIndex + 1) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "f" || e.key === "F") toggleFullscreen();
      if (e.key === "z" || e.key === "Z") setIsZoomed((prev) => !prev);
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  // Touch swipe support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (isZoomed) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (isZoomed || touchStartX.current === null || touchStartY.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;

    // Only swipe if horizontal motion exceeds vertical motion by reasonable margin
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
      if (deltaX > 0) {
        handlePrev();
      } else {
        handleNext();
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];
  const currentCaption = captions?.[currentIndex];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[100] flex flex-col justify-between bg-black/98 backdrop-blur-2xl p-3 sm:p-6 select-none"
        onClick={onClose}
      >
        {/* Top Control Bar */}
        <div
          className="flex items-center justify-between z-20 w-full max-w-7xl mx-auto py-2"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
              {title ? (
                <span className="text-xs font-mono font-bold tracking-widest text-zinc-200 uppercase truncate max-w-xs sm:max-w-md">
                  {title}
                </span>
              ) : (
                <span className="text-xs font-mono font-bold tracking-widest text-zinc-200 uppercase">
                  PHOTOGRAPHY VIEWER
                </span>
              )}
            </div>
            <span className="text-[11px] font-mono text-zinc-500 pl-3.5 mt-0.5">
              FRAME {String(currentIndex + 1).padStart(2, "0")} OF {String(images.length).padStart(2, "0")}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Zoom Toggle */}
            <button
              onClick={() => setIsZoomed((prev) => !prev)}
              className="p-2 sm:p-2.5 rounded-full bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors border border-white/10"
              aria-label={isZoomed ? "Zoom out" : "Zoom in"}
              title="Toggle Zoom (Z)"
            >
              {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
            </button>

            {/* Fullscreen Toggle */}
            <button
              onClick={toggleFullscreen}
              className="hidden sm:flex p-2.5 rounded-full bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors border border-white/10"
              aria-label="Toggle Fullscreen"
              title="Fullscreen (F)"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors border border-white/15 focus:outline-none"
              aria-label="Close Lightbox (Esc)"
              title="Close (Esc)"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Central Stage with Next / Prev buttons & Touch Gestures */}
        <div
          className="relative flex-grow flex items-center justify-center my-2 sm:my-4 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Previous Button */}
          {images.length > 1 && (
            <button
              onClick={handlePrev}
              className="absolute left-1 sm:left-6 z-20 p-3 sm:p-4 rounded-full bg-black/70 hover:bg-white/20 text-white border border-white/15 backdrop-blur-md transition-all hover:scale-105 active:scale-95 focus:outline-none"
              aria-label="Previous Frame (Arrow Left)"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          )}

          {/* Main Image Frame */}
          <div className="relative w-full h-[68vh] sm:h-[75vh] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ 
                  opacity: 1, 
                  scale: isZoomed ? 1.6 : 1,
                  cursor: isZoomed ? "zoom-out" : "zoom-in"
                }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                onClick={() => setIsZoomed((prev) => !prev)}
                className="relative w-full h-full flex items-center justify-center transition-transform duration-300"
              >
                <Image
                  src={currentImage}
                  alt={`${title || "Photograph"} - Frame ${currentIndex + 1}`}
                  fill
                  sizes="100vw"
                  className="object-contain pointer-events-none"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Next Button */}
          {images.length > 1 && (
            <button
              onClick={handleNext}
              className="absolute right-1 sm:right-6 z-20 p-3 sm:p-4 rounded-full bg-black/70 hover:bg-white/20 text-white border border-white/15 backdrop-blur-md transition-all hover:scale-105 active:scale-95 focus:outline-none"
              aria-label="Next Frame (Arrow Right)"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          )}

          {/* Caption Overlay if present */}
          {currentCaption && (
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-full bg-black/70 border border-white/15 backdrop-blur-md text-xs font-mono text-zinc-300 pointer-events-none">
              {currentCaption}
            </div>
          )}
        </div>

        {/* Bottom Thumbnail Filmstrip */}
        {images.length > 1 && (
          <div
            className="w-full max-w-5xl mx-auto overflow-x-auto py-2 flex items-center justify-start sm:justify-center gap-2 no-scrollbar z-20 px-2"
            onClick={(e) => e.stopPropagation()}
          >
            {images.map((img, idx) => (
              <button
                key={img + idx}
                onClick={() => {
                  setIsZoomed(false);
                  onNavigate(idx);
                }}
                className={`relative w-12 h-12 sm:w-16 sm:h-16 rounded-lg overflow-hidden shrink-0 border-2 transition-all duration-200 ${
                  idx === currentIndex
                    ? "border-white scale-105 shadow-[0_0_15px_rgba(255,255,255,0.35)]"
                    : "border-white/15 opacity-40 hover:opacity-90 hover:border-white/40"
                }`}
                aria-label={`Jump to Frame ${idx + 1}`}
              >
                <Image
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
