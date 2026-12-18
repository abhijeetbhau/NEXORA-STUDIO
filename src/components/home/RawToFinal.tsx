"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BeforeAfterSlider from "@/components/ui/BeforeAfterSlider";
import SectionHeader from "@/components/ui/SectionHeader";

interface TransformationPreset {
  id: string;
  tabLabel: string;
  headline: string;
  beforeImg: string;
  afterImg: string;
  beforeBadge: string;
  afterBadge: string;
  description: string;
  rawDetails: string[];
  finalDetails: string[];
}

const PRESETS: TransformationPreset[] = [
  {
    id: "video",
    tabLabel: "RAW FOOTAGE → FINAL EDIT",
    headline: "FLAT SENSOR LOG TO MASTERED 4K CINE EDIT",
    beforeImg: "/images/raw-final/video-raw.webp",
    afterImg: "/images/raw-final/video-final.webp",
    beforeBadge: "S-LOG3 FLAT PROFILE",
    afterBadge: "ACES 4K MASTER GRADE",
    description: "Raw footage from high-end cinema sensors arrives flat and desaturated. We reconstruct highlight roll-off, sculpt deep shadow contrasts, and synchronize frame-accurate Foley sound design.",
    rawDetails: ["Flat uncorrected gamma curve", "Muted dynamic range", "Raw scratch audio guide"],
    finalDetails: ["Custom ACES color transform", "Organic 35mm grain blend", "Full multi-stem sound design"],
  },
  {
    id: "photo",
    tabLabel: "RAW PHOTO → FINAL GRADE",
    headline: "RAW SENSOR DATA TO COMMERCIAL EDITORIAL",
    beforeImg: "/images/raw-final/photo-raw.webp",
    afterImg: "/images/raw-final/photo-final.webp",
    beforeBadge: "RAW .CR3 FILE",
    afterBadge: "EDITORIAL MASTER",
    description: "Camera sensors record raw photometric data without artistic intent. Through surgical micro-contrast retouching and tonal curve calibration, we bring tactile texture and editorial elegance to the surface.",
    rawDetails: ["Flat exposure distribution", "Uncalibrated color casts", "Unshaped shadow textures"],
    finalDetails: ["Localized dodge & burn", "Skin tone harmonization", "300 DPI print-ready clarity"],
  },
  {
    id: "web",
    tabLabel: "OLD WEBSITE → NEW WEBSITE",
    headline: "BLOATED CMS TO HIGH-PERFORMANCE WEB ARCHITECTURE",
    beforeImg: "/images/raw-final/web-raw.webp",
    afterImg: "/images/raw-final/web-final.webp",
    beforeBadge: "LEGACY CLUTTERED UI",
    afterBadge: "NEXORA BESPOKE NEXT.JS",
    description: "Replacing slow, generic WordPress themes with bespoke modern web engineering. Sub-second initial load, dark minimalist aesthetics, and responsive interfaces built to convert.",
    rawDetails: ["3.8s average load latency", "Generic stock appearance", "Disjointed mobile navigation"],
    finalDetails: ["Sub-second Vercel edge loads", "Hand-crafted typography & motion", "Built-in lead capture pipeline"],
  },
  {
    id: "event",
    tabLabel: "RAW EVENT → FINAL AFTERMOVIE",
    headline: "FIELD FOOTAGE TO ELECTRIC FESTIVAL AFTERMOVIE",
    beforeImg: "/images/raw-final/event-raw.webp",
    afterImg: "/images/raw-final/event-final.webp",
    beforeBadge: "RAW MULTI-CAM DUMP",
    afterBadge: "FESTIVAL AFTERMOVIE",
    description: "Transforming 8 hours of chaotic multicam coverage and crowd footage into a high-octane 3-minute recap synchronized with stage audio desks and bass drops.",
    rawDetails: ["Unsorted camera card clips", "Shaky handheld camera takes", "Raw arena ambient noise"],
    finalDetails: ["Beat-matched speed ramping", "Soundboard audio master sync", "72-hour delivery turnaround"],
  },
];

export default function RawToFinal() {
  const [activeTab, setActiveTab] = useState<string>("video");

  const currentPreset = PRESETS.find((p) => p.id === activeTab) || PRESETS[0];

  return (
    <section className="py-24 sm:py-32 bg-[#070709] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <SectionHeader
          label="The Nexora Standard"
          number="04"
          title="FROM RAW → FINAL"
          subtitle="Real craft is revealed in the transformation. Drag the divider to inspect how raw assets evolve into polished studio deliverables."
          align="center"
        />

        {/* Preset Selector Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          <div className="inline-flex p-1.5 rounded-full bg-[#0e0e14] border border-white/8 max-w-full overflow-x-auto">
            {PRESETS.map((preset) => {
              const isActive = activeTab === preset.id;
              return (
                <button
                  key={preset.id}
                  onClick={() => setActiveTab(preset.id)}
                  className={`relative px-4 sm:px-6 py-2 rounded-full text-xs font-mono tracking-wider transition-all duration-300 whitespace-nowrap focus:outline-none ${
                    isActive
                      ? "text-black font-bold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="raw-final-tab"
                      className="absolute inset-0 rounded-full bg-white"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{preset.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Comparison Slider Container */}
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPreset.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-8"
            >
              <BeforeAfterSlider
                beforeImage={currentPreset.beforeImg}
                afterImage={currentPreset.afterImg}
                beforeLabel={currentPreset.beforeBadge}
                afterLabel={currentPreset.afterBadge}
              />

              {/* Transformation Breakdown Panel */}
              <div className="p-6 sm:p-8 rounded-2xl bg-[#0b0b10] border border-white/8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6 space-y-2">
                  <span className="text-[10px] font-mono tracking-[0.25em] text-zinc-500 uppercase">
                    {"// Creative Transformation"}
                  </span>
                  <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    {currentPreset.headline}
                  </h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {currentPreset.description}
                  </p>
                </div>

                {/* Specs comparison */}
                <div className="md:col-span-6 grid grid-cols-2 gap-4 border-t md:border-t-0 md:border-l border-white/8 pt-6 md:pt-0 md:pl-8">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono tracking-widest text-rose-400 uppercase font-bold block">
                      [ Raw State ]
                    </span>
                    <ul className="space-y-1.5">
                      {currentPreset.rawDetails.map((item) => (
                        <li key={item} className="text-xs text-zinc-400 font-mono">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase font-bold block">
                      [ Nexora Final ]
                    </span>
                    <ul className="space-y-1.5">
                      {currentPreset.finalDetails.map((item) => (
                        <li key={item} className="text-xs text-zinc-300 font-mono">
                          ✓ {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
