"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Tracks scroll direction and returns true once the user has scrolled past
 * `revealOffset` and is moving down; false near the top or moving up.
 * Used to auto-hide sticky filter bars so more content fits above the fold.
 */
export function useHideOnScroll(revealOffset = 80, threshold = 5) {
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY.current;

      if (currentScrollY < revealOffset) {
        setHidden(false);
      } else if (delta > threshold) {
        setHidden(true);
      } else if (delta < -threshold) {
        setHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [revealOffset, threshold]);

  return hidden;
}
