"use client";

import { useMemo } from "react";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { MOCK_CATALOG, type CatalogProduct } from "@/data/mockCatalog";
import {
  type CatalogFilterKey,
  useStorefrontStore,
} from "@/store/storefrontStore";
import { ProductCard } from "./ProductCard";

interface CategoryTile {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  filter: CatalogFilterKey;
}

const CATEGORY_TILES: CategoryTile[] = [
  {
    id: "cat-unstitched",
    title: "Unstitched",
    subtitle: "2-Piece & 3-Piece Swiss Lawn",
    imageUrl: "/images/editorial/cat-unstitched.svg",
    filter: "unstitched",
  },
  {
    id: "cat-rtw",
    title: "Ready to Wear",
    subtitle: "Tailored Kurtas & Separates",
    imageUrl: "/images/editorial/cat-rtw.svg",
    filter: "ready-to-wear",
  },
  {
    id: "cat-mens-kurtas",
    title: "Men's Kurtas",
    subtitle: "Handloom Slub & Egyptian Cotton",
    imageUrl: "/images/editorial/cat-mens-kurtas.svg",
    filter: "mens-kurtas",
  },
  {
    id: "cat-festive",
    title: "Festive",
    subtitle: "Jacquard, Organza & Zari Edits",
    imageUrl: "/images/editorial/cat-festive.svg",
    filter: "festive",
  },
];

const FILTER_TABS: { label: string; key: CatalogFilterKey }[] = [
  { label: "All", key: "all" },
  { label: "New In", key: "new-in" },
  { label: "Women", key: "women" },
  { label: "Men", key: "men" },
  { label: "Unstitched", key: "unstitched" },
  { label: "Ready to Wear", key: "ready-to-wear" },
  { label: "Men's Kurtas", key: "mens-kurtas" },
  { label: "Festive", key: "festive" },
];

function matchesFilter(
  product: CatalogProduct,
  filter: CatalogFilterKey
): boolean {
  switch (filter) {
    case "all":
      return true;
    case "new-in":
      return product.is_featured || product.season_tag.includes("26");
    case "women":
      return product.gender === "women";
    case "men":
      return product.gender === "men";
    case "unstitched":
      return (
        product.category === "3-Piece Lawn" ||
        product.category === "2-Piece Lawn"
      );
    case "ready-to-wear":
      return (
        product.category === "Embroidered Kurta" ||
        product.category === "Shalwar Kameez" ||
        product.category === "Casual Shirts"
      );
    case "mens-kurtas":
      return (
        product.gender === "men" &&
        (product.category === "Embroidered Kurta" ||
          product.category === "Shalwar Kameez")
      );
    case "festive":
      return (
        product.season_tag.toLowerCase().includes("festive") ||
        product.category === "3-Piece Lawn"
      );
    default:
      return product.category === filter;
  }
}

export function EditorialHome() {
  const activeFilter = useStorefrontStore((s) => s.activeFilter);
  const setActiveFilter = useStorefrontStore((s) => s.setActiveFilter);

  const filteredProducts = useMemo(
    () => MOCK_CATALOG.filter((item) => matchesFilter(item, activeFilter)),
    [activeFilter]
  );

  const jumpToCollection = (filter: CatalogFilterKey) => {
    setActiveFilter(filter);
    const target = document.getElementById("new-arrivals");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="flex-1 bg-canvas text-ink">
      {/* 1. Full-Bleed Hero Lookbook Banner */}
      <section className="relative isolate w-full overflow-hidden border-b border-hairline bg-muted">
        <div className="relative min-h-[520px] w-full sm:min-h-[600px] lg:min-h-[660px]">
          <Image
            src="/images/editorial/hero-lookbook.svg"
            alt="Zari & Loom Summer Atelier '26 Lookbook"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-canvas/95 via-canvas/75 to-canvas/20" />

          <div className="relative mx-auto flex min-h-[520px] max-w-7xl flex-col justify-center px-4 py-16 sm:min-h-[600px] sm:px-6 lg:min-h-[660px]">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 border border-gold/50 bg-surface/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                <Sparkles className="h-3.5 w-3.5 text-gold" />
                Summer Atelier &apos;26
              </div>

              <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                Woven for the Pakistani Sun.
              </h1>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-base">
                Airy 80&times;80 Swiss voile lawn, tonal chikankari, and long-staple Egyptian cotton tailored for effortless daytime poise.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => jumpToCollection("women")}
                  className="inline-flex items-center gap-2 bg-ink px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-canvas transition-colors hover:bg-terracotta"
                >
                  <span>Shop Women</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToCollection("men")}
                  className="inline-flex items-center gap-2 border border-ink bg-surface/90 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-canvas"
                >
                  <span>Shop Men</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Category (Horizontal Scroll on Mobile, 4-Column Grid on Desktop) */}
      <section
        aria-labelledby="category-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-18"
      >
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta">
              Curated Departments
            </p>
            <h2
              id="category-heading"
              className="mt-1 font-serif text-2xl text-ink sm:text-3xl"
            >
              Shop by Category
            </h2>
          </div>
          <p className="hidden text-xs uppercase tracking-[0.16em] text-ink-muted sm:block">
            Swipe or select to filter
          </p>
        </div>

        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:pb-0">
          {CATEGORY_TILES.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => jumpToCollection(tile.filter)}
              className="group relative w-[72vw] shrink-0 snap-start overflow-hidden border border-hairline bg-surface text-left transition-colors hover:border-terracotta/60 sm:w-[44vw] lg:w-auto"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
                <Image
                  src={tile.imageUrl}
                  alt={tile.title}
                  width={600}
                  height={800}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-canvas">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                    {tile.subtitle}
                  </p>
                  <div className="mt-1 flex items-center justify-between">
                    <h3 className="font-serif text-xl sm:text-2xl">
                      {tile.title}
                    </h3>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. New Arrivals 4-Column Product Grid */}
      <section
        id="new-arrivals"
        aria-labelledby="new-arrivals-heading"
        className="mx-auto max-w-7xl scroll-mt-24 border-t border-hairline px-4 py-14 sm:px-6 lg:py-18"
      >
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta">
              Fresh From The Atelier
            </p>
            <h2
              id="new-arrivals-heading"
              className="mt-1 font-serif text-2xl text-ink sm:text-3xl"
            >
              New Arrivals
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter collection"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    selected
                      ? "border-ink bg-ink text-canvas"
                      : "border-hairline bg-surface text-ink-secondary hover:border-ink/40 hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Split Editorial Campaign Banner for Men's & Women's Seasonal Edits */}
      <section
        aria-label="Seasonal Campaign Edits"
        className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:pb-24"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Women's Campaign */}
          <div className="group relative overflow-hidden border border-hairline bg-surface">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
              <Image
                src="/images/editorial/split-women.svg"
                alt="Women's Seasonal Lawn & Chikankari Campaign"
                width={900}
                height={1100}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-canvas sm:p-9">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Women&apos;s Seasonal Edit
                </p>
                <h3 className="mt-2 font-serif text-3xl leading-tight">
                  Swiss Voile &amp; Artisan Chikankari
                </h3>
                <p className="mt-2 max-w-sm text-xs leading-relaxed text-canvas/85 sm:text-sm">
                  Breathable 3-piece lawn ensembles and tonal embroidered kurtas made for sunlit afternoons.
                </p>
                <button
                  type="button"
                  onClick={() => jumpToCollection("women")}
                  className="mt-5 inline-flex items-center gap-2 border border-canvas/70 bg-canvas/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-canvas backdrop-blur-sm transition-colors hover:bg-canvas hover:text-ink"
                >
                  <span>Explore Women&apos;s Edit</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Men's Campaign */}
          <div className="group relative overflow-hidden border border-hairline bg-surface">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
              <Image
                src="/images/editorial/split-men.svg"
                alt="Men's Egyptian Cotton & Handloom Campaign"
                width={900}
                height={1100}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-canvas sm:p-9">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Men&apos;s Seasonal Edit
                </p>
                <h3 className="mt-2 font-serif text-3xl leading-tight">
                  Giza Cotton &amp; Handloom Kurtas
                </h3>
                <p className="mt-2 max-w-sm text-xs leading-relaxed text-canvas/85 sm:text-sm">
                  Architectural band collars, mercerized shalwar kameez sets, and garment-washed linen shirts.
                </p>
                <button
                  type="button"
                  onClick={() => jumpToCollection("men")}
                  className="mt-5 inline-flex items-center gap-2 border border-canvas/70 bg-canvas/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-canvas backdrop-blur-sm transition-colors hover:bg-canvas hover:text-ink"
                >
                  <span>Explore Men&apos;s Edit</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
