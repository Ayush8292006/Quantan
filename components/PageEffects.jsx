"use client";
import { useEffect } from "react";
import { initScroll } from "@/lib/scroll";
import { initHeroParallax, initAnchors } from "@/lib/ui";

/* Mount once per page: wires up the scroll-linked animation engine for that page's DOM. */
export default function PageEffects() {
  useEffect(() => {
    const stops = [initScroll(), initHeroParallax(), initAnchors()];
    return () => stops.forEach((s) => s());
  }, []);
  return null;
}
