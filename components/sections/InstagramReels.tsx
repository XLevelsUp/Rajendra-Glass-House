"use client";

import { useState } from "react";
import { Instagram, ExternalLink, Play } from "lucide-react";
import { AnimatedContainer } from "@/components/ui/AnimatedContainer";
import { SOCIAL_LINKS } from "@/lib/constants";
import type { } from "@/types";

interface Reel {
  id: string;
  title: string;
  thumbnail: string;
  url: string;
  views?: string;
}

const REELS: Reel[] = [
  {
    id: "reel-1",
    title: "Glass Cutting Demo",
    thumbnail: "/images/reels/reel-1.jpg",
    url: SOCIAL_LINKS.instagram,
    views: "1.2K",
  },
  {
    id: "reel-2",
    title: "Custom Mirror Work",
    thumbnail: "/images/reels/reel-2.jpg",
    url: SOCIAL_LINKS.instagram,
    views: "980",
  },
  {
    id: "reel-3",
    title: "Decorative Glass Install",
    thumbnail: "/images/reels/reel-3.jpg",
    url: SOCIAL_LINKS.instagram,
    views: "2.1K",
  },
  {
    id: "reel-4",
    title: "Bend Glass Process",
    thumbnail: "/images/reels/reel-4.jpg",
    url: SOCIAL_LINKS.instagram,
    views: "760",
  },
  {
    id: "reel-5",
    title: "Showroom Tour",
    thumbnail: "/images/reels/reel-5.jpg",
    url: SOCIAL_LINKS.instagram,
    views: "3.4K",
  },
  {
    id: "reel-6",
    title: "Polished Glass Finish",
    thumbnail: "/images/reels/reel-6.jpg",
    url: SOCIAL_LINKS.instagram,
    views: "1.8K",
  },
];

export function InstagramReels() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="py-20 bg-ink-950 relative overflow-hidden">
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle 600px at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 80%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <AnimatedContainer className="max-w-2xl mx-auto text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-8 h-px bg-gold/50" />
            <span className="text-[10px] font-black tracking-[0.35em] uppercase text-gold">
              Follow Us
            </span>
            <div className="w-8 h-px bg-gold/50" />
          </div>
          <h2 className="font-serif text-[2.5rem] md:text-[3.2rem] text-white font-bold leading-tight tracking-tight">
            On Instagram
          </h2>
          <p className="mt-4 text-white/50 text-sm leading-relaxed">
            See our work in action — from the workshop floor to stunning
            installations.
          </p>
        </AnimatedContainer>

        {/* Reels Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {REELS.map((reel, i) => (
            <AnimatedContainer key={reel.id} delay={i * 0.06}>
              <a
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View Instagram reel: ${reel.title}`}
                className="group relative block aspect-[9/16] rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-gold/40 transition-all duration-300 shadow-lg hover:shadow-gold/10"
                onMouseEnter={() => setHoveredId(reel.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Thumbnail */}
                <img
                  src={reel.thumbnail}
                  alt={reel.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.style.display = "none";
                  }}
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Play button */}
                <div
                  className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                    hoveredId === reel.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center">
                    <Play size={18} className="text-white fill-white ml-0.5" />
                  </div>
                </div>

                {/* Instagram badge */}
                <div className="absolute top-2.5 right-2.5">
                  <div className="w-7 h-7 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center">
                    <Instagram size={13} className="text-gold" />
                  </div>
                </div>

                {/* Bottom label */}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white text-[11px] font-semibold leading-tight line-clamp-2">
                    {reel.title}
                  </p>
                  {reel.views && (
                    <p className="text-white/50 text-[10px] mt-0.5">
                      {reel.views} views
                    </p>
                  )}
                </div>
              </a>
            </AnimatedContainer>
          ))}
        </div>

        {/* CTA */}
        <AnimatedContainer className="mt-10 text-center" delay={0.4}>
          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Rajendra Glass House on Instagram"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/5 hover:bg-gold/10 border border-white/10 hover:border-gold/50 text-white hover:text-gold text-sm font-semibold tracking-wide transition-all duration-300 group"
          >
            <Instagram size={16} />
            <span>@rajendra_glass_house</span>
            <ExternalLink
              size={13}
              className="opacity-50 group-hover:opacity-100 transition-opacity"
            />
          </a>
        </AnimatedContainer>
      </div>
    </section>
  );
}
