"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import ImageLightbox from "@/components/ui/ImageLightbox";

interface ProjectGalleryProps {
  images: string[];
  title: string;
}

export default function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  const imageItems = images.filter((item) => !item.endsWith(".mp4"));

  if (imageItems.length === 0) return null;

  return (
    <>
      <div className="space-y-6 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono tracking-[0.25em] text-zinc-500 uppercase">
            {"// High-Resolution Photograph Gallery ("}{imageItems.length}{" Frames)"}
          </span>
          <span className="text-xs font-mono text-zinc-400">
            CLICK TO EXPAND LIGHTBOX
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {imageItems.map((img, idx) => (
            <div
              key={img + idx}
              onClick={() => openLightbox(idx)}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden bg-[#0c0c12] border border-white/8 hover:border-white/30 transition-all duration-300 cursor-pointer shadow-lg"
            >
              <Image
                src={img}
                alt={`${title} Frame ${idx + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </div>

              <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur-sm border border-white/10 text-[10px] font-mono text-zinc-300 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                FRAME {String(idx + 1).padStart(2, "0")}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ImageLightbox
        images={imageItems}
        currentIndex={activeIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setActiveIndex}
        title={title}
      />
    </>
  );
}
