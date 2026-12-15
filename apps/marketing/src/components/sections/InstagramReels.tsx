"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import {
  Volume2,
  VolumeX,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
  ExternalLink,
} from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";
import type { InstagramReel } from "@/types";

interface InstagramReelsProps {
  reels: InstagramReel[];
}

/* ── Instagram SVG glyph ─────────────────────────────────────────── */
function InstagramGlyph({ className = "h-4 w-4 fill-current" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

/* ── Helpers ─────────────────────────────────────────────────────── */
function summarise(caption: string, max: number): string {
  const c = caption.replace(/#[^\s#]+/g, "").replace(/\s+/g, " ").trim();
  if (!c) return "View on Instagram";
  return c.length <= max ? c : `${c.slice(0, max).trimEnd()}…`;
}

/**
 * Strips hashtags and collapses runaway blank lines, but never truncates —
 * used where the full caption has to stay readable.
 */
function cleanCaption(caption: string): string {
  const c = caption
    .replace(/#[^\s#]+/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .split("\n")
    .map((line) => line.trim())
    .join("\n")
    .trim();
  return c || "View on Instagram";
}

function shortDate(ts: string): string {
  const d = new Date(ts);
  if (isNaN(d.getTime())) return "";
  return d
    .toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
    .toUpperCase();
}

/* ─────────────────────────────────────────────────────────────────
   FEATURED PLAYER — the main, largest reel card (newest only).
   Only this card auto-plays. All others are static thumbnails.
───────────────────────────────────────────────────────────────── */
interface FeaturedPlayerProps {
  reel: InstagramReel;
  isAudible: boolean;
  onToggleAudio: () => void;
}

function FeaturedPlayer({ reel, isAudible, onToggleAudio }: FeaturedPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  /* Gate video loading behind visibility — the reel video is 2-3MB and was
     previously fetched (and autoplayed) on mount for every page load via
     GlobalInstagramReels, which stalled LCP by ~2s. Only start loading once
     the card actually scrolls into view. */
  const [inView, setInView] = useState(false);
  /* Real media ratio, learned once the poster or video reports its size.
     "9 / 16" is only the placeholder used before that happens. */
  const [aspect, setAspect] = useState("9 / 16");
  const reduceMotion = useReducedMotion();

  /* A new reel may have a different shape — reset before it loads. */
  useEffect(() => {
    setAspect("9 / 16");
  }, [reel.id]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || inView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  /* Auto-play muted once the card is in view */
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !reel.hasVideo || !inView) return;
    v.muted = true;
    v.play()
      .then(() => setIsPlaying(true))
      .catch(() => {});
  }, [reel.hasVideo, reel.id, inView]);

  useEffect(() => {
    const v = videoRef.current;
    if (v) v.muted = !isAudible;
  }, [isAudible]);

  const togglePlay = () => {
    if (!inView) {
      setInView(true);
      return;
    }
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const showPoster = !videoReady || !reel.hasVideo || videoError;

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full"
    >
      {/* ── Video card ──
          The account mixes true 9:16 reels with square 720x720 ones, so the
          frame adopts each post's real ratio instead of forcing 9:16 and
          cropping. Falls back to 9:16 until the media reports its size. */}
      <div
        ref={containerRef}
        style={{ aspectRatio: aspect, maxHeight: "clamp(380px, 58vh, 560px)" }}
        className={[
          "group relative mx-auto w-full overflow-hidden rounded-2xl",
          "bg-ink-100 shadow-[0_24px_64px_-16px_rgba(28,30,45,0.18)]",
          "ring-2 ring-gold/60",
          "transition-shadow duration-500 hover:shadow-[0_36px_80px_-20px_rgba(28,30,45,0.26)]",
        ].join(" ")}
      >
        {/* Video — src is only set once the card is in view, so the browser
            doesn't fetch multi-MB video on pages where it's never seen. */}
        {reel.hasVideo && !videoError && inView && (
          <video
            ref={videoRef}
            src={`/api/instagram/video/${reel.id}`}
            className={[
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
              videoReady ? "opacity-100" : "opacity-0",
            ].join(" ")}
            preload="metadata"
            muted
            loop
            playsInline
            onLoadedMetadata={(e) => {
              const v = e.currentTarget;
              if (v.videoWidth && v.videoHeight) {
                setAspect(`${v.videoWidth} / ${v.videoHeight}`);
              }
            }}
            onCanPlay={(e) => {
              setVideoReady(true);
              e.currentTarget.play().then(() => setIsPlaying(true)).catch(() => {});
            }}
            onError={() => { setVideoError(true); setVideoReady(false); }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />
        )}

        {/* Poster / fallback */}
        {showPoster &&
          (imgFailed ? (
            <div className="absolute inset-0 bg-gradient-to-br from-ink-200 to-ink-300" />
          ) : (
            <Image
              src={reel.thumbnailUrl}
              alt=""
              fill
              unoptimized
              priority
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 400px"
              className="object-cover"
              onLoadingComplete={(img) => {
                if (img.naturalWidth && img.naturalHeight) {
                  setAspect(`${img.naturalWidth} / ${img.naturalHeight}`);
                }
              }}
              onError={() => setImgFailed(true)}
            />
          ))}

        {/* Subtle bottom vignette — just enough to read badges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/40 via-transparent to-transparent"
        />

        {/* Top-left badges */}
        <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
          {/* Latest badge */}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-[9px] font-black uppercase tracking-[0.22em] text-ink-950 shadow-sm">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink-950/40 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ink-950/60" />
            </span>
            Latest
          </span>
          {/* Collab badge */}
          {reel.isCollab && (
            <span className="inline-flex items-center gap-1 rounded-full bg-ink-950/70 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-white backdrop-blur-sm ring-1 ring-white/20">
              <svg className="h-2.5 w-2.5 fill-gold" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M9 6a3 3 0 1 1 6 0 3 3 0 0 1-6 0zM1 6a3 3 0 1 1 6 0 3 3 0 0 1-6 0zm7.5 9.5C8.5 13 6.25 12 4 12c-1.7 0-3.25.7-4 1.75V15h11v-1.25C10.25 12.7 8.75 12 7 12c-.25 0-.5 0-.75.05L7.5 15.5zm5 0 .75-3.45C13.75 12 14 12 14.25 12h.5c2.25 0 4.5 1 4.5 3.5V15H16.5z" />
              </svg>
              Collab
            </span>
          )}
        </div>

        {/* Play/Pause overlay (center) */}
        {reel.hasVideo && !videoError && (
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause reel" : "Play reel"}
            className={[
              "absolute inset-0 z-10 flex items-center justify-center",
              "transition-opacity duration-300",
              isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100",
            ].join(" ")}
          >
            <span
              className={[
                "flex h-14 w-14 items-center justify-center rounded-full",
                "bg-white/20 backdrop-blur-sm border border-white/30",
                "shadow-lg transition-transform duration-200 active:scale-95",
              ].join(" ")}
            >
              {isPlaying ? (
                <span className="flex gap-[3px]">
                  <span className="h-5 w-[3px] rounded-full bg-white" />
                  <span className="h-5 w-[3px] rounded-full bg-white" />
                </span>
              ) : (
                <Play size={20} className="translate-x-0.5 fill-white text-white" />
              )}
            </span>
          </button>
        )}

        {/* Audio toggle — inside card, bottom-right */}
        {reel.hasVideo && !videoError && (
          <button
            onClick={onToggleAudio}
            aria-label={isAudible ? "Mute reel" : "Unmute reel"}
            className={[
              "absolute bottom-3 right-3 z-30 flex h-9 w-9 items-center justify-center",
              "rounded-full border backdrop-blur-sm transition-all duration-300",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
              isAudible
                ? "border-gold bg-gold/20 text-gold"
                : "border-white/30 bg-black/30 text-white hover:border-gold hover:text-gold",
            ].join(" ")}
          >
            {isAudible ? <Volume2 size={13} /> : <VolumeX size={13} />}
          </button>
        )}
      </div>

      {/* ── Meta below the card — never clipped ── */}
      <div className="mt-3 px-1">
        {/* Date row */}
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-gold-dark">
            {shortDate(reel.timestamp)}
          </span>
          {reel.isCollab && (
            <span className="text-[9px] font-semibold text-ink-400">Collab post</span>
          )}
        </div>
        {/* Full caption — no character cut and no clamp, so nothing is hidden */}
        <p className="mt-1 whitespace-pre-line text-[12px] font-medium leading-relaxed text-ink-700">
          {cleanCaption(reel.caption)}
        </p>
        {/* Instagram link */}
        <a
          href={reel.permalink}
          target="_blank"
          rel="noreferrer"
          className="group/link mt-2 inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.22em] text-ink-400 transition-colors hover:text-gold-dark"
          aria-label={`Open on Instagram: ${summarise(reel.caption, 60)}`}
        >
          View on Instagram <ExternalLink size={9} className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </a>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   THUMBNAIL CARD — small cards in the scrollable strip.
   Static — no video, just poster + hover state.
───────────────────────────────────────────────────────────────── */
interface ThumbCardProps {
  reel: InstagramReel;
  index: number;
  isActive: boolean;
  onClick: () => void;
}

function ThumbCard({ reel, index, isActive, onClick }: ThumbCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      onClick={onClick}
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={
        reduceMotion ? { duration: 0 } : { duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }
      }
      aria-label={`View reel: ${summarise(reel.caption, 50)}`}
      className={[
        // Square keeps the row uniform while cropping the least from both
        // 9:16 reels and the account's square 720x720 posts.
        "group relative aspect-square w-full flex-shrink-0 overflow-hidden rounded-xl cursor-pointer",
        "bg-ink-100 transition-all duration-300",
        isActive
          ? "ring-2 ring-gold shadow-[0_12px_32px_-8px_rgba(201,168,76,0.35)] scale-[1.03]"
          : "ring-1 ring-ink-200 shadow-sm hover:ring-gold/50 hover:shadow-[0_8px_24px_-8px_rgba(28,30,45,0.15)] hover:scale-[1.02]",
      ].join(" ")}
    >
      {imgFailed ? (
        <div className="absolute inset-0 bg-gradient-to-br from-ink-200 to-ink-300" />
      ) : (
        <Image
          src={reel.thumbnailUrl}
          alt=""
          fill
          unoptimized
          sizes="(max-width: 640px) 28vw, (max-width: 1024px) 18vw, 140px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          onError={() => setImgFailed(true)}
        />
      )}

      {/* Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent"
      />

      {/* Collab badge — top-right corner */}
      {reel.isCollab && (
        <span
          className="absolute right-1.5 top-1.5 z-10 inline-flex items-center gap-0.5 rounded-full bg-ink-950/75 px-1.5 py-0.5 text-[7px] font-black uppercase tracking-[0.15em] text-gold backdrop-blur-sm"
        >
          Collab
        </span>
      )}

      {/* Play indicator if has video */}
      {reel.hasVideo && (
        <span
          aria-hidden="true"
          className={[
            "absolute inset-0 flex items-center justify-center transition-opacity duration-300",
            isActive ? "opacity-0" : "opacity-0 group-hover:opacity-100",
          ].join(" ")}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm border border-white/30">
            <Play size={12} className="translate-x-0.5 fill-white text-white" />
          </span>
        </span>
      )}

      {/* Active dot indicator */}
      {isActive && (
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-gold shadow-sm"
        />
      )}
    </motion.button>
  );
}

/* ── Main Section ─────────────────────────────────────────────────── */
export function InstagramReels({ reels }: InstagramReelsProps) {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [isAudible, setIsAudible] = useState(false);
  const thumbTrackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  /* Selecting a reel deliberately does not scroll anything.
     The thumbnails are a fixed 2x2 grid with every card already visible, so
     there is nothing to bring into view. The previous scrollIntoView call had
     no horizontal effect here but did scroll the ancestors — on mobile, where
     the grid sits below the fold, tapping an arrow dragged the whole page down
     ~414px. Changing the featured reel must leave the page where it is. */

  /* Keyboard navigation — resolved after displayReels is declared */
  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") setFeaturedIndex((i) => Math.min(i + 1, displayReels.length - 1));
    if (e.key === "ArrowLeft") setFeaturedIndex((i) => Math.max(i - 1, 0));
  };

  if (reels.length === 0) return null;

  // Show at most 4 reels — fills the 2-col desktop grid as a perfect 2×2.
  const displayReels = reels.slice(0, 4);
  const featuredReel = displayReels[featuredIndex];

  return (
    <section
      className="relative overflow-hidden bg-ink-50 py-14 sm:py-16 md:py-20 lg:py-24"
      aria-labelledby="instagram-reels-heading"
    >
      {/* Subtle decorative background shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Top-left warm circle */}
        <div
          className="absolute -left-32 -top-32 h-96 w-96 rounded-full opacity-30"
          style={{
            background: "radial-gradient(circle, rgba(201,168,76,0.18) 0%, transparent 70%)",
          }}
        />
        {/* Bottom-right cool circle */}
        <div
          className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(163,164,184,0.25) 0%, transparent 70%)",
          }}
        />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, #1C1E2D 0px, #1C1E2D 1px, transparent 1px, transparent 48px), repeating-linear-gradient(90deg, #1C1E2D 0px, #1C1E2D 1px, transparent 1px, transparent 48px)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ── Section Header ── */}
        <motion.div
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.5, ease: "easeOut" }}
          className="mb-10 flex flex-col gap-4 sm:mb-12 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-lg">
            {/* Eye-row */}
            <span className="mb-3 inline-flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#f09433] via-[#e6683c] to-[#833ab4]">
                <InstagramGlyph className="h-3 w-3 fill-white" />
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.38em] text-ink-500 sm:text-[10px]">
                From Our Instagram
              </span>
            </span>

            <h2
              id="instagram-reels-heading"
              className="font-serif font-bold leading-[1.08] tracking-tight text-ink-950"
              style={{ fontSize: "clamp(1.75rem, 4.8vw, 3rem)" }}
            >
              Craft in{" "}
              <span
                style={{
                  background:
                    "linear-gradient(92deg,#8F7220 0%,#C9A84C 32%,#F5E49A 52%,#C9A84C 72%,#8F7220 100%)",
                  backgroundSize: "220% auto",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  animation: "shimmer 5s linear infinite",
                }}
              >
                Motion
              </span>
            </h2>

            <p className="mt-3 text-[13px] leading-relaxed text-ink-500 sm:text-sm">
              The latest reel plays automatically — tap any thumbnail to switch, or visit our profile.
            </p>
          </div>

          {/* Follow button */}
          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex flex-shrink-0 items-center gap-2 self-start rounded-full border border-ink-200 bg-white px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.22em] text-ink-700 shadow-sm transition-all duration-200 hover:border-gold-dark hover:bg-gold hover:text-ink-950 sm:self-auto sm:text-[11px] md:px-5 md:py-3"
          >
            <InstagramGlyph className="h-3 w-3 fill-current" />
            Follow us
            <ArrowUpRight
              size={12}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </motion.div>

        {/* ── Orbit Layout: Featured left, thumbs right ── */}
        {/* sm+ = side-by-side; mobile = featured stacked above a 2×2 thumb grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-6 lg:gap-10">

          {/* ── LEFT: Featured reel ── */}
          <div className="flex flex-col items-center">
            {/* The card is 9:16, so width drives height. Without a cap the
                1fr column stretches it to a full-screen-tall video, so the
                max-width is what keeps the player a sane size at every width. */}
            <div className="mx-auto w-full max-w-[300px] sm:max-w-[330px] lg:max-w-[380px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={featuredReel.id}
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 12 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <FeaturedPlayer
                    reel={featuredReel}
                    isAudible={isAudible}
                    onToggleAudio={() => setIsAudible((v) => !v)}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dot navigation */}
            <div className="mt-4 flex items-center gap-3">
              <button
                onClick={() => setFeaturedIndex((i) => Math.max(i - 1, 0))}
                disabled={featuredIndex === 0}
                aria-label="Previous reel"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-600 shadow-sm transition-all duration-200 hover:border-gold hover:text-gold-dark disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeft size={14} />
              </button>

              <div className="flex items-center gap-1">
                {displayReels.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setFeaturedIndex(i)}
                    aria-label={`Go to reel ${i + 1}`}
                    className="group flex h-6 w-6 items-center justify-center"
                  >
                    <span
                      aria-hidden="true"
                      className={[
                        "rounded-full transition-all duration-300",
                        i === featuredIndex
                          ? "h-2 w-6 bg-gold"
                          : "h-1.5 w-1.5 bg-ink-300 group-hover:bg-ink-400",
                      ].join(" ")}
                    />
                  </button>
                ))}
              </div>

              <button
                onClick={() => setFeaturedIndex((i) => Math.min(i + 1, displayReels.length - 1))}
                disabled={featuredIndex === displayReels.length - 1}
                aria-label="Next reel"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-600 shadow-sm transition-all duration-200 hover:border-gold hover:text-gold-dark disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* ── RIGHT: Thumbnail grid — always visible ── */}
          <div className="flex flex-col gap-3 sm:w-[clamp(180px,38vw,280px)] lg:w-[clamp(240px,28vw,340px)]">

            {/* Header */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-ink-400">
                {String(displayReels.length).padStart(2, "0")} Reels
              </span>
            </div>

            {/* 2×2 grid — always a grid, no horizontal scroll bleed */}
            <div
              ref={thumbTrackRef}
              role="listbox"
              aria-label="Reel thumbnails"
              onKeyDown={handleKey}
              className="grid grid-cols-2 gap-2"
            >
              {displayReels.map((reel, i) => (
                <div
                  key={reel.id}
                  data-thumb-card
                  role="option"
                  aria-selected={i === featuredIndex}
                >
                  <ThumbCard
                    reel={reel}
                    index={i}
                    isActive={i === featuredIndex}
                    onClick={() => {
                      setFeaturedIndex(i);
                      setIsAudible(false);
                    }}
                  />
                  {/* Date below thumb */}
                  <p className="mt-1 whitespace-nowrap text-center text-[9px] font-medium text-ink-400">
                    {shortDate(reel.timestamp)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Instagram CTA Banner — brand-aligned ink + gold ── */}
        <motion.div
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10"
        >
          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Follow @rajendra_glass_house on Instagram"
            className="group relative flex flex-col items-center justify-between gap-5 overflow-hidden rounded-2xl px-6 py-7 sm:flex-row sm:gap-6 sm:px-8 sm:py-6"
            style={{ background: "linear-gradient(135deg, #1C1E2D 0%, #2B2C42 100%)" }}
          >
            {/* Gold shimmer sweep on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(ellipse 60% 80% at 80% 50%, rgba(201,168,76,0.12) 0%, transparent 70%)",
              }}
            />
            {/* Subtle top edge highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px"
              style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)" }}
            />

            {/* Left: icon + text */}
            <div className="relative z-10 flex items-center gap-4">
              {/* IG icon in gold-tinted circle */}
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gold/10 ring-1 ring-gold/30">
                <InstagramGlyph className="h-5 w-5 fill-gold" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-gold/70">
                  Follow us on Instagram
                </p>
                <p className="mt-0.5 text-base font-black leading-tight text-white sm:text-lg">
                  @rajendra_glass_house
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-400">
                  The latest updates on our glass craftsmanship.
                </p>
              </div>
            </div>

            {/* Right: gold CTA pill */}
            <span
              className={[
                "relative z-10 inline-flex flex-shrink-0 items-center gap-1.5 rounded-full",
                "bg-gold px-5 py-2.5 text-[10px] font-black uppercase tracking-[0.22em] text-ink-950",
                "shadow-[0_2px_16px_-4px_rgba(201,168,76,0.5)]",
                "transition-all duration-300 group-hover:bg-gold-light group-hover:scale-105 group-hover:shadow-[0_4px_24px_-4px_rgba(201,168,76,0.6)]",
              ].join(" ")}
            >
              See all reels
              <ArrowUpRight
                size={12}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
