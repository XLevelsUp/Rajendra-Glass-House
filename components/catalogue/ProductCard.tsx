"use client";
import { forwardRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { type Product, CATEGORIES } from "@/lib/products-data";
import { ChevronLeft, ChevronRight, ArrowRight, ImageOff, Link2, Check } from "lucide-react";

function WhatsAppIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12.004 2.003c-5.514 0-9.997 4.483-9.997 9.997 0 1.762.464 3.484 1.345 4.997L2 22l5.117-1.335a9.96 9.96 0 004.887 1.246h.004c5.514 0 9.997-4.483 9.997-9.997 0-2.67-1.04-5.182-2.929-7.071A9.935 9.935 0 0012.004 2.003zm0 18.164h-.003a8.16 8.16 0 01-4.158-1.14l-.298-.177-3.037.792.811-2.96-.194-.304a8.156 8.156 0 01-1.253-4.35c0-4.517 3.676-8.192 8.196-8.192 2.189 0 4.246.853 5.793 2.401a8.135 8.135 0 012.399 5.795c0 4.517-3.676 8.135-8.256 8.135z"/>
    </svg>
  );
}

interface ProductCardProps {
  product: Product;
  index?: number;
  highlighted?: boolean;
}

export const ProductCard = forwardRef<HTMLDivElement, ProductCardProps>(function ProductCard({ product, index = 0, highlighted = false }, ref) {
  const [imgIndex, setImgIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const hasImages = product.images && product.images.length > 0;
  const images = hasImages ? product.images : [];
  const hasMultiple = images.length > 1;
  const imageFit = product.imageFit ?? "cover";

  const category = CATEGORIES.find((c) => c.id === product.categoryId);
  const subCat = category?.subCategories.find((s) => s.id === product.subCategoryId);

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  const contactUrl = `/contact?product=${encodeURIComponent(product.name)}`;

  const shareUrl = `/products?category=${encodeURIComponent(product.categoryId)}&subcategory=${encodeURIComponent(product.subCategoryId)}#${product.id}`;

  const getAbsoluteShareUrl = () =>
    typeof window !== "undefined" ? `${window.location.origin}${shareUrl}` : shareUrl;

  const handleWhatsAppShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `Check out ${product.name} from Rajendra Glass House: ${getAbsoluteShareUrl()}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  const handleCopyLink = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = getAbsoluteShareUrl();
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = url;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      ref={ref}
      id={product.id}
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: index * 0.05,
      }}
      className={`group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-ink-950/10 transition-all duration-300 border ${
        highlighted ? "border-gold ring-4 ring-gold/40" : "border-ink-100"
      }`}
    >
      {/* ── Image — square for maximum visual impact ─────────── */}
      <div className={`relative aspect-square overflow-hidden ${hasImages && imageFit === "contain" ? "bg-white p-4" : "bg-ink-100"}`}>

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
          <>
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
                  src={images[imgIndex]}
                  alt={`${product.name} – Rajendra Glass House`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className={`transition-transform duration-700 ease-out group-hover:scale-[1.04] ${imageFit === "contain" ? "object-contain p-4" : "object-cover"}`}
                  priority={index < 4}
                />
              </motion.div>
            </AnimatePresence>

            {/* Left / Right arrows — fade in on hover */}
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
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => { e.stopPropagation(); setImgIndex(i); }}
                    aria-label={`Go to image ${i + 1}`}
                    className="p-3 cursor-pointer group flex items-center justify-center -mx-1.5"
                  >
                    <div
                      className={`rounded-full transition-all duration-200 ${i === imgIndex
                          ? "bg-white w-5 h-1.5 shadow-sm"
                          : "bg-white/60 group-hover:bg-white/90 w-1.5 h-1.5"
                        }`}
                    />
                  </button>
                ))}
              </div>
            )}
          </>
        )}

        {/* Sub-category badge */}
        {subCat && (
          <div className="absolute top-3.5 left-3.5 z-10">
            <span className="bg-white text-ink-800 text-[9px] font-black tracking-[0.2em] uppercase px-3 py-1 rounded shadow-sm">
              {subCat.label}
            </span>
          </div>
        )}
      </div>

      {/* ── Text Content ─────────────────────────────────────────── */}
      <div className="flex flex-col flex-1 p-4 md:p-5">

        {/* Product name + share actions */}
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-sans text-[1.0625rem] md:text-[1.125rem] font-bold text-ink-950 leading-snug tracking-tight group-hover:text-gold transition-colors duration-250">
            {product.name}
          </h3>
          <div className="flex items-center gap-1.5 flex-shrink-0 pt-0.5">
            <button
              onClick={handleWhatsAppShare}
              aria-label={`Share ${product.name} on WhatsApp`}
              title="Share on WhatsApp"
              className="w-7 h-7 rounded-full flex items-center justify-center text-ink-500 hover:text-white hover:bg-[#25D366] transition-colors duration-200 cursor-pointer"
            >
              <WhatsAppIcon size={14} />
            </button>
            <div className="relative">
              <button
                onClick={handleCopyLink}
                aria-label={`Copy link to ${product.name}`}
                title="Copy link"
                className="w-7 h-7 rounded-full flex items-center justify-center text-ink-500 hover:text-white hover:bg-gold transition-colors duration-200 cursor-pointer"
              >
                {copied ? <Check size={14} /> : <Link2 size={14} />}
              </button>
              <AnimatePresence>
                {copied && (
                  <motion.div
                    initial={{ opacity: 0, y: 4, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full right-0 mt-1.5 z-20 whitespace-nowrap bg-ink-950 text-white text-[10px] font-bold px-2.5 py-1.5 rounded-lg shadow-lg"
                  >
                    Link copied to clipboard
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-ink-500 text-[0.8125rem] leading-relaxed mb-3 line-clamp-2 font-medium">
          {product.description}
        </p>

        {/* ── Technical Specifications divider ── */}
        <div className="flex items-center gap-3 mb-2.5">
          <div className="h-px flex-1 bg-gold/35" />
          <span className="text-[8.5px] font-black tracking-[0.22em] uppercase text-[#8B6914] whitespace-nowrap">
            Technical Specifications
          </span>
          <div className="h-px flex-1 bg-gold/35" />
        </div>

        {/* Specs table */}
        <div className="flex-1 mb-4 space-y-0">
          {product.specs.map((spec, i) => (
            <div
              key={spec.label}
              className={`flex items-baseline justify-between py-1.5 text-[12px] ${i < product.specs.length - 1 ? "border-b border-ink-100" : ""
                }`}
            >
              <span className="text-ink-600 font-medium">{spec.label}</span>
              <span className="text-ink-800 font-bold text-right ml-6 leading-snug">{spec.value}</span>
            </div>
          ))}
        </div>

        {/* CTA — outlined → fills on hover */}
        <Link
          href={contactUrl}
          id={`enquire-${product.id}`}
          className="inline-flex items-center justify-center gap-2 w-full py-3 bg-gold hover:bg-gold-dark text-ink-950 text-[10px] font-black tracking-[0.2em] uppercase rounded-full transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md hover:shadow-gold/30 hover:-translate-y-0.5 group/btn"
        >
          Enquire More
          <ArrowRight size={13} className="transition-transform duration-200 group-hover/btn:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
});
