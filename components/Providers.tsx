"use client";
import { MotionConfig } from "framer-motion";

// Respects the visitor's reduced-motion setting for all Framer Motion animations.
export default function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
