"use client";

import { MotionConfig } from "framer-motion";
import ScrollProgress from "@/components/ui/ScrollProgress";
import StudioLoader from "@/components/ui/StudioLoader";

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <StudioLoader />
      {children}
    </MotionConfig>
  );
}
