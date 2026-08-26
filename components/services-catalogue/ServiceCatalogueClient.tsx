"use client";
import { useState, useMemo, useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { type Service } from "@/lib/services-data";
import { ServiceFilterTabs } from "./ServiceFilterTabs";
import { ServiceCard } from "./ServiceCard";
import { SearchX } from "lucide-react";
import { useHideOnScroll } from "@/hooks/useHideOnScroll";

interface CatalogueContentProps {
  services: Service[];
}

function CatalogueContent({ services }: CatalogueContentProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const filterBarHidden = useHideOnScroll();
  const filterBarRef = useRef<HTMLDivElement>(null);

  // Initialize category from URL query parameter if present
  const [activeCategory, setActiveCategory] = useState<string>("all");

  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam === "residential" || categoryParam === "commercial") {
      setActiveCategory(categoryParam);
    } else {
      setActiveCategory("all");
    }
  }, [searchParams]);

  const handleCategoryChange = (id: string) => {
    setActiveCategory(id);
    // Update URL query parameters seamlessly
    const params = new URLSearchParams(window.location.search);
    if (id === "all") {
      params.delete("category");
    } else {
      params.set("category", id);
    }
    router.push(`/services?${params.toString()}`, { scroll: false });
  };

  // Filtered services
  const filtered = useMemo(() => {
    if (activeCategory === "all") return services;
    return services.filter(
      (s) => s.categoryId === activeCategory || s.categoryId === "both"
    );
  }, [activeCategory, services]);

  // Scroll to and briefly highlight a shared service once the grid has settled.
  // The hash is read inside an effect (not a useState initializer) so the
  // first client render matches the server-rendered HTML — reading it eagerly
  // would mismatch during hydration since the server always sees no hash.
  const [sharedServiceId, setSharedServiceId] = useState<string | null>(null);
  const [highlightId, setHighlightId] = useState<string | null>(null);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) setSharedServiceId(hash);
  }, []);

  useEffect(() => {
    if (!sharedServiceId) return;
    const isTarget = filtered.some((s) => s.id === sharedServiceId);
    if (!isTarget) return;

    const timer = setTimeout(() => {
      const el = document.getElementById(sharedServiceId);
      if (!el) return;

      const barRect = filterBarRef.current?.getBoundingClientRect();
      const barBottom = barRect ? barRect.bottom : window.innerWidth >= 1024 ? 56 : 68;
      const top = el.getBoundingClientRect().top + window.scrollY - barBottom - 24;
      window.scrollTo({ top, behavior: "smooth" });

      setHighlightId(sharedServiceId);
      setTimeout(() => setHighlightId(null), 2000);
    }, 500);
    return () => clearTimeout(timer);
  }, [sharedServiceId, filtered]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6">
      {/* ── Filter Bar — sticky; auto-hides on scroll-down ────── */}
      <div
        ref={filterBarRef}
        className={`sticky top-[68px] lg:top-[56px] z-30 -mx-4 sm:-mx-6 lg:-mx-10 px-4 sm:px-6 lg:px-10 bg-[#F4F5F7]/95 backdrop-blur-md border-b border-ink-200 transition-transform duration-300 ease-out ${
          filterBarHidden ? "-translate-y-[calc(100%_+_68px)] lg:-translate-y-[calc(100%_+_56px)]" : "translate-y-0"
        }`}
      >
        <ServiceFilterTabs active={activeCategory} onChange={handleCategoryChange} />
      </div>

      {/* ── Count label ─────────────────────────────────────────── */}
      <motion.p
        key={activeCategory}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="text-[11px] font-bold tracking-[0.14em] uppercase text-ink-600 mt-4 mb-4"
      >
        {filtered.length} {filtered.length === 1 ? "service" : "services"} found
      </motion.p>

      {/* ── Services Grid ───────────────────────────────────────── */}
      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-32 gap-4 text-center"
        >
          <SearchX className="w-10 h-10 text-ink-300" />
          <p className="text-ink-600 font-medium">No services found in this category.</p>
          <button
            onClick={() => handleCategoryChange("all")}
            className="text-[11px] font-bold tracking-[0.1em] uppercase text-gold hover:text-gold-dark underline underline-offset-4 transition-colors cursor-pointer"
          >
            View All Services
          </button>
        </motion.div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5 lg:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((service, i) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={i}
                highlighted={highlightId === service.id}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

interface ServiceCatalogueClientProps {
  services: Service[];
}

export function ServiceCatalogueClient({ services }: ServiceCatalogueClientProps) {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-32 text-center text-ink-600 font-medium">
        Loading services catalogue...
      </div>
    }>
      <CatalogueContent services={services} />
    </Suspense>
  );
}
