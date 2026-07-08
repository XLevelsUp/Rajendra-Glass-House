"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type SubCategory } from "@/lib/products-data";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SubCategoryChipsProps {
  subCategories: SubCategory[];
  active: string | null;
  onChange: (id: string | null) => void;
}

export function SubCategoryChips({ subCategories, active, onChange }: SubCategoryChipsProps) {
  const tabsRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  const checkScroll = () => {
    if (tabsRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = tabsRef.current;
      setShowLeftArrow(scrollLeft > 2);
      setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 2);
    }
  };

  useEffect(() => {
    checkScroll();
    const currentTabs = tabsRef.current;
    if (currentTabs) {
      const resizeObserver = new ResizeObserver(() => checkScroll());
      resizeObserver.observe(currentTabs);
      return () => resizeObserver.disconnect();
    }
  }, [subCategories.length]);

  useEffect(() => {
    if (active) {
      const activeEl = document.getElementById(`subtab-${active}`);
      if (activeEl && tabsRef.current) {
        const container = tabsRef.current;
        const rect = activeEl.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();

        if (rect.left < containerRect.left || rect.right > containerRect.right) {
          activeEl.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center",
          });
        }
      }
    }
    const timer = setTimeout(checkScroll, 300);
    return () => clearTimeout(timer);
  }, [active]);

  const handleScroll = (direction: "left" | "right") => {
    if (tabsRef.current) {
      const { clientWidth } = tabsRef.current;
      const scrollAmount = clientWidth * 0.6;
      tabsRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <AnimatePresence>
      {subCategories.length > 0 && (
        <motion.div
          key="sub-chips"
          initial={{ opacity: 0, height: 0, y: -8 }}
          animate={{ opacity: 1, height: "auto", y: 0 }}
          exit={{ opacity: 0, height: 0, y: -8 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="overflow-hidden"
        >
          <div className="relative w-full flex items-center group/subtabs pt-3">
            {/* Left scroll chevron */}
            {showLeftArrow && (
              <button
                onClick={() => handleScroll("left")}
                className="absolute left-0 z-20 h-[calc(100%_-_0.75rem)] top-3 px-1.5 flex items-center justify-center bg-gradient-to-r from-[#F4F5F7] via-[#F4F5F7]/90 to-transparent text-ink-600 hover:text-ink-950 transition-colors cursor-pointer"
                aria-label="Scroll left"
              >
                <div className="w-6 h-6 rounded-full bg-white shadow-md border border-ink-100 flex items-center justify-center hover:border-gold hover:shadow-lg transition-all duration-200">
                  <ChevronLeft className="w-3 h-3 text-ink-700 hover:text-gold" />
                </div>
              </button>
            )}

            {/* Chips container */}
            <div
              ref={tabsRef}
              onScroll={checkScroll}
              className="flex gap-2 overflow-x-auto w-full [&::-webkit-scrollbar]:hidden"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              role="group"
              aria-label="Sub-category filters"
            >
              {/* All sub-categories chip */}
              <button
                id="subtab-all"
                onClick={() => onChange(null)}
                className={cn(
                  "flex-shrink-0 px-4 py-1.5 text-[10px] font-semibold tracking-[0.1em] uppercase transition-all duration-200 cursor-pointer rounded-full border whitespace-nowrap",
                  active === null
                    ? "bg-gold text-ink-950 border-gold shadow-sm shadow-gold/30"
                    : "bg-transparent text-ink-600 border-ink-300 hover:border-gold/60 hover:text-ink-800"
                )}
              >
                All
              </button>

              {subCategories.map((sub) => {
                const isActive = active === sub.id;
                return (
                  <button
                    key={sub.id}
                    id={`subtab-${sub.id}`}
                    onClick={() => onChange(isActive ? null : sub.id)}
                    className={cn(
                      "flex-shrink-0 px-4 py-1.5 text-[10px] font-semibold tracking-[0.1em] uppercase transition-all duration-200 cursor-pointer rounded-full border whitespace-nowrap",
                      isActive
                        ? "bg-gold text-ink-950 border-gold shadow-sm shadow-gold/30"
                        : "bg-transparent text-ink-600 border-ink-300 hover:border-gold/60 hover:text-ink-800"
                    )}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>

            {/* Right scroll chevron */}
            {showRightArrow && (
              <button
                onClick={() => handleScroll("right")}
                className="absolute right-0 z-20 h-[calc(100%_-_0.75rem)] top-3 px-1.5 flex items-center justify-center bg-gradient-to-l from-[#F4F5F7] via-[#F4F5F7]/90 to-transparent text-ink-600 hover:text-ink-950 transition-colors cursor-pointer"
                aria-label="Scroll right"
              >
                <div className="w-6 h-6 rounded-full bg-white shadow-md border border-ink-100 flex items-center justify-center hover:border-gold hover:shadow-lg transition-all duration-200">
                  <ChevronRight className="w-3 h-3 text-ink-700 hover:text-gold" />
                </div>
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
