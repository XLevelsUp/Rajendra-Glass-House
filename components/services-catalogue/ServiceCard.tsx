"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { type Service } from "@/lib/services-data";
import { ChevronLeft, ChevronRight, ArrowRight, ImageOff } from "lucide-react";

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const [imgIndex, setImgIndex] = useState(0);
  const hasImages = service.images && service.images.length > 0;
  const hasMultiple = service.images.length > 1;

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((i) => (i === 0 ? service.images.length - 1 : i - 1));
  };
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((i) => (i === service.images.length - 1 ? 0 : i + 1));
  };

  const contactUrl = `/contact?service=${encodeURIComponent(service.name)}`;

  const categoryLabel =
    service.categoryId === "residential"
      ? "Residential"
      : service.categoryId === "commercial"
      ? "Commercial"
      : "Residential · Commercial";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: index * 0.05,
      }}
      className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-ink-950/10 transition-shadow duration-300 border border-ink-100"
    >
      {/* ── Image ──────────────────────────────────────────────── */}
      <div className={`relative aspect-square overflow-hidden ${hasImages && service.imageFit === "contain" ? "bg-white p-4" : "bg-ink-100"}`}>
        {!hasImages ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-ink-50 to-ink-100/40 p-6 text-center select-none">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center border border-ink-100 shadow-sm mb-3 group-hover:border-gold/30 group-hover:bg-gold/5 transition-colors duration-300">
              <ImageOff size={20} className="text-ink-400 stroke-[1.5] group-hover:text-gold transition-colors duration-300" />
            </div>
            <p className="text-[11px] font-bold tracking-widest uppercase text-ink-400 leading-normal max-w-[180px]">
              Image will be added soon
            </p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={imgIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0"
            >
              <Image
                src={service.images[imgIndex]}
                alt={`${service.name} – Rajendra Glass House`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className={`transition-transform duration-700 ease-out group-hover:scale-[1.04] ${service.imageFit === "contain" ? "object-contain p-4" : "object-cover"}`}
                priority={index < 4}
              />
            </motion.div>
          </AnimatePresence>
        )}

        {/* Category badge */}
        <div className="absolute top-3.5 left-3.5 z-10">
          <span className="bg-white text-ink-800 text-[9px] font-black tracking-[0.2em] uppercase px-3 py-1 rounded shadow-sm">
            {categoryLabel}
          </span>
        </div>

        {/* Arrow navigation */}
        {hasMultiple && (
          <>
            <button
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-ink-900 flex items-center justify-center shadow-md cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95 opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-ink-900 flex items-center justify-center shadow-md cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95 opacity-0 group-hover:opacity-100"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}

        {/* Dot indicators */}
        {hasMultiple && (
          <div className="absolute bottom-3.5 left-0 right-0 flex justify-center gap-1.5 z-10">
            {service.images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setImgIndex(i); }}
                aria-label={`Go to image ${i + 1}`}
                className="p-3 cursor-pointer group flex items-center justify-center -mx-1.5"
              >
                <div
                  className={`rounded-full transition-all duration-200 ${
                    i === imgIndex
                      ? "bg-white w-5 h-1.5 shadow-sm"
                      : "bg-white/60 group-hover:bg-white/90 w-1.5 h-1.5"
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ── Text Content ─────────────────────────────────────────── */}
      <div className="flex flex-col flex-1 p-4 md:p-5">

        <h3 className="font-sans text-[1.0625rem] md:text-[1.125rem] font-bold text-ink-950 leading-snug tracking-tight mb-1.5 group-hover:text-gold transition-colors duration-250">
          {service.name}
        </h3>

        <p className="text-ink-500 text-[0.8125rem] leading-relaxed mb-3 line-clamp-2 font-medium">
          {service.description}
        </p>

        {/* Key Attributes divider */}
        <div className="flex items-center gap-3 mb-2.5">
          <div className="h-px flex-1 bg-gold/35" />
          <span className="text-[8.5px] font-black tracking-[0.22em] uppercase text-gold whitespace-nowrap">
            Key Attributes
          </span>
          <div className="h-px flex-1 bg-gold/35" />
        </div>

        {/* Specs */}
        <div className="flex-1 mb-4 space-y-0">
          {service.specs.map((spec, i) => (
            <div
              key={spec.label}
              className={`flex items-baseline justify-between py-1.5 text-[12px] ${
                i < service.specs.length - 1 ? "border-b border-ink-100" : ""
              }`}
            >
              <span className="text-ink-600 font-medium">{spec.label}</span>
              <span className="text-ink-800 font-bold text-right ml-6 leading-snug">{spec.value}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <Link
          href={contactUrl}
          id={`enquire-${service.id}`}
          className="inline-flex items-center justify-center gap-2 w-full py-3 bg-gold hover:bg-gold-dark text-ink-950 text-[10px] font-black tracking-[0.2em] uppercase rounded-full transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md hover:shadow-gold/30 hover:-translate-y-0.5 group/btn"
        >
          Enquire Now
          <ArrowRight size={13} className="transition-transform duration-200 group-hover/btn:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
}
