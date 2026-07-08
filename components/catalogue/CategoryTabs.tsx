"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { type Category } from "@/lib/products-data";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CategoryTabsProps {
  categories: Category[];
  active: string;
  onChange: (id: string) => void;
}

export function CategoryTabs({ categories, active, onChange }: CategoryTabsProps) {
  const tabsRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  const all = [
    { id: "all", label: "All" },
    ...categories.map((c) => ({ id: c.id, label: c.label })),
  ];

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
  }, [all.length]);

  useEffect(() => {
    if (active) {
      const activeEl = document.getElementById(`tab-${active}`);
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
    <div className="relative w-full flex items-center group/tabs">
      {/* Left scroll chevron */}
      {showLeftArrow && (
        <button
          onClick={() => handleScroll("left")}
          className="absolute left-0 z-20 h-full px-2 flex items-center justify-center bg-gradient-to-r from-[#F4F5F7] via-[#F4F5F7]/90 to-transparent text-ink-600 hover:text-ink-950 transition-colors cursor-pointer"
          aria-label="Scroll left"
        >
          <div className="w-8 h-8 rounded-full bg-white shadow-md border border-ink-100 flex items-center justify-center hover:border-gold hover:shadow-lg transition-all duration-200">
            <ChevronLeft className="w-4 h-4 text-ink-700 hover:text-gold" />
          </div>
        </button>
      )}

      {/* Tabs container */}
      <div
        ref={tabsRef}
        onScroll={checkScroll}
        className="flex gap-0 overflow-x-auto w-full [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        role="tablist"
        aria-label="Product categories"
      >
        {all.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              id={`tab-${tab.id}`}
              onClick={() => onChange(tab.id)}
              className={cn(
                "relative flex-shrink-0 px-5 py-3 text-[11px] font-bold tracking-[0.14em] uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap min-h-[44px]",
                isActive
                  ? "text-ink-950"
                  : "text-ink-600 hover:text-ink-700"
              )}
            >
              {tab.label}
              {/* Animated underline */}
              {isActive && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold rounded-full"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Right scroll chevron */}
      {showRightArrow && (
        <button
          onClick={() => handleScroll("right")}
          className="absolute right-0 z-20 h-full px-2 flex items-center justify-center bg-gradient-to-l from-[#F4F5F7] via-[#F4F5F7]/90 to-transparent text-ink-600 hover:text-ink-950 transition-colors cursor-pointer"
          aria-label="Scroll right"
        >
          <div className="w-8 h-8 rounded-full bg-white shadow-md border border-ink-100 flex items-center justify-center hover:border-gold hover:shadow-lg transition-all duration-200">
            <ChevronRight className="w-4 h-4 text-ink-700 hover:text-gold" />
          </div>
        </button>
      )}
    </div>
  );
}
