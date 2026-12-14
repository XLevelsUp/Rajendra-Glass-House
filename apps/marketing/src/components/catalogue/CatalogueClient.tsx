"use client";
import { useState, useMemo, useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { type Category, type Product } from "@/lib/products-data";
import { CategoryTabs } from "./CategoryTabs";
import { SubCategoryChips } from "./SubCategoryChips";
import { ProductCard } from "./ProductCard";
import { SearchX } from "lucide-react";
import { useHideOnScroll } from "@/hooks/useHideOnScroll";

interface CatalogueClientProps {
  products: Product[];
  categories: Category[];
}

function CatalogueContent({ products, categories }: CatalogueClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const filterBarHidden = useHideOnScroll();
  const filterBarRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeSubCategory, setActiveSubCategory] = useState<string | null>(null);

  // Sync state from query parameters on mount or when searchParams change
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const subCategoryParam = searchParams.get("subcategory");

    if (categoryParam) {
      const currentCat = categories.find((c) => c.id === categoryParam);
      if (currentCat) {
        setActiveCategory(categoryParam);
        if (
          subCategoryParam &&
          currentCat.subCategories.some((sub) => sub.id === subCategoryParam)
        ) {
          setActiveSubCategory(subCategoryParam);
        } else {
          setActiveSubCategory(null);
        }
      } else {
        setActiveCategory("all");
        setActiveSubCategory(null);
      }
    } else {
      setActiveCategory("all");
      setActiveSubCategory(null);
    }
  }, [searchParams, categories]);

  const handleCategoryChange = (id: string) => {
    setActiveCategory(id);
    setActiveSubCategory(null);

    const params = new URLSearchParams(window.location.search);
    if (id === "all") {
      params.delete("category");
      params.delete("subcategory");
    } else {
      params.set("category", id);
      params.delete("subcategory");
    }
    router.push(`/products?${params.toString()}`, { scroll: false });
  };

  const handleSubCategoryChange = (subId: string | null) => {
    setActiveSubCategory(subId);

    const params = new URLSearchParams(window.location.search);
    if (!subId) {
      params.delete("subcategory");
    } else {
      params.set("subcategory", subId);
    }
    router.push(`/products?${params.toString()}`, { scroll: false });
  };

  const currentCategory = categories.find((c) => c.id === activeCategory);
  const subCategories = currentCategory?.subCategories ?? [];

  const filtered = useMemo(() => {
    if (activeCategory === "all") return products;
    const byCat = products.filter((p) => p.categoryId === activeCategory);
    if (!activeSubCategory) return byCat;
    return byCat.filter((p) => p.subCategoryId === activeSubCategory);
  }, [activeCategory, activeSubCategory, products]);

  // Scroll to and briefly highlight a shared product once the grid has settled.
  // The hash is read inside an effect (not a useState initializer) so the
  // first client render matches the server-rendered HTML — reading it eagerly
  // would mismatch during hydration since the server always sees no hash.
  const [sharedProductId, setSharedProductId] = useState<string | null>(null);
  const [highlightId, setHighlightId] = useState<string | null>(null);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) setSharedProductId(hash);
  }, []);

  useEffect(() => {
    if (!sharedProductId) return;
    const isTarget = filtered.some((p) => p.id === sharedProductId);
    if (!isTarget) return;

    const timer = setTimeout(() => {
      const el = document.getElementById(sharedProductId);
      if (!el) return;

      const barRect = filterBarRef.current?.getBoundingClientRect();
      const barBottom = barRect ? barRect.bottom : window.innerWidth >= 1024 ? 56 : 68;
      const top = el.getBoundingClientRect().top + window.scrollY - barBottom - 24;
      window.scrollTo({ top, behavior: "smooth" });

      setHighlightId(sharedProductId);
      setTimeout(() => setHighlightId(null), 2000);
    }, 500);
    return () => clearTimeout(timer);
  }, [sharedProductId, filtered]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6">

      {/* ── Filter Bar — sticky, underline tabs; auto-hides on scroll-down ── */}
      <div
        ref={filterBarRef}
        className={`sticky top-[68px] lg:top-[56px] z-30 -mx-4 sm:-mx-6 lg:-mx-10 px-4 sm:px-6 lg:px-10 bg-[#F4F5F7]/95 backdrop-blur-md border-b border-ink-200 transition-transform duration-300 ease-out ${
          filterBarHidden ? "-translate-y-[calc(100%_+_68px)] lg:-translate-y-[calc(100%_+_56px)]" : "translate-y-0"
        }`}
      >
        <CategoryTabs
          categories={categories}
          active={activeCategory}
          onChange={handleCategoryChange}
        />
        <SubCategoryChips
          subCategories={subCategories}
          active={activeSubCategory}
          onChange={handleSubCategoryChange}
        />
      </div>

      {/* ── Count label ─────────────────────────────────────────── */}
      <h2 className="sr-only">Products</h2>
      <motion.p
        key={`${activeCategory}-${activeSubCategory}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="text-[11px] font-bold tracking-[0.14em] uppercase text-ink-600 mt-4 mb-4"
      >
        {filtered.length} {filtered.length === 1 ? "product" : "products"}
      </motion.p>

      {/* ── Grid ────────────────────────────────────────────────── */}
      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-32 gap-4 text-center"
        >
          <SearchX className="w-10 h-10 text-ink-300" />
          <p className="text-ink-600 font-medium">No products in this category yet.</p>
          <button
            onClick={() => handleCategoryChange("all")}
            className="text-[11px] font-bold tracking-[0.1em] uppercase text-gold hover:text-gold-dark underline underline-offset-4 transition-colors cursor-pointer"
          >
            View All Products
          </button>
        </motion.div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5 lg:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                index={i}
                highlighted={highlightId === product.id}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

export function CatalogueClient({ products, categories }: CatalogueClientProps) {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-32 text-center text-ink-600 font-medium">
        Loading products catalogue...
      </div>
    }>
      <CatalogueContent products={products} categories={categories} />
    </Suspense>
  );
}
