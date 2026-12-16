"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { MOCK_CATALOG, type CatalogProduct } from "@/data/mockCatalog";
import { formatPKR } from "@/lib/currency";
import {
  type CatalogFilterKey,
  useStorefrontStore,
} from "@/store/storefrontStore";

interface MegaMenuColumn {
  heading: string;
  links: { label: string; filter: CatalogFilterKey }[];
}

interface NavSection {
  id: string;
  label: string;
  filter: CatalogFilterKey;
  columns: MegaMenuColumn[];
  featuredSlugs: string[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    id: "new-in",
    label: "New In",
    filter: "new-in",
    columns: [
      {
        heading: "Seasonal Releases",
        links: [
          { label: "Summer Atelier '26", filter: "new-in" },
          { label: "Featured Women's Edit", filter: "women" },
          { label: "Signature Menswear", filter: "men" },
          { label: "Festive Capsule", filter: "festive" },
        ],
      },
      {
        heading: "Fabric Stories",
        links: [
          { label: "Swiss Voile & 80x80 Lawn", filter: "3-Piece Lawn" },
          { label: "Egyptian Giza Cotton", filter: "Shalwar Kameez" },
          { label: "Handloom Slub & Linen", filter: "Casual Shirts" },
        ],
      },
    ],
    featuredSlugs: [
      "zari-amber-3-piece-swiss-lawn",
      "salar-charcoal-egyptian-cotton-shalwar-kameez",
    ],
  },
  {
    id: "women",
    label: "Women",
    filter: "women",
    columns: [
      {
        heading: "Ready to Wear",
        links: [
          { label: "All Womenswear", filter: "women" },
          { label: "3-Piece Swiss Lawn", filter: "3-Piece Lawn" },
          { label: "2-Piece Printed Lawn", filter: "2-Piece Lawn" },
          { label: "Embroidered Kurtas", filter: "Embroidered Kurta" },
        ],
      },
      {
        heading: "Curated Edits",
        links: [
          { label: "Festive Jacquard & Organza", filter: "festive" },
          { label: "Daily Lawn Edit", filter: "2-Piece Lawn" },
          { label: "Artisan Chikankari", filter: "Embroidered Kurta" },
        ],
      },
    ],
    featuredSlugs: [
      "meher-sage-3-piece-jacquard-lawn",
      "malka-indigo-2-piece-printed-lawn",
    ],
  },
  {
    id: "men",
    label: "Men",
    filter: "men",
    columns: [
      {
        heading: "Eastern Tailoring",
        links: [
          { label: "All Menswear", filter: "men" },
          { label: "Cotton Shalwar Kameez", filter: "Shalwar Kameez" },
          { label: "Embroidered Kurtas", filter: "mens-kurtas" },
        ],
      },
      {
        heading: "Contemporary Separates",
        links: [
          { label: "Washed Linen Shirts", filter: "Casual Shirts" },
          { label: "Heritage Essentials", filter: "Shalwar Kameez" },
        ],
      },
    ],
    featuredSlugs: [
      "salar-charcoal-egyptian-cotton-shalwar-kameez",
      "azaan-olive-embroidered-kurta",
    ],
  },
  {
    id: "unstitched",
    label: "Unstitched",
    filter: "unstitched",
    columns: [
      {
        heading: "Lawn & Cambric Volumes",
        links: [
          { label: "3-Piece Swiss Lawn", filter: "3-Piece Lawn" },
          { label: "2-Piece Printed Lawn", filter: "2-Piece Lawn" },
          { label: "Festive Jacquard Lawn", filter: "festive" },
        ],
      },
      {
        heading: "Fabric Weights",
        links: [
          { label: "80x80 Combed Lawn", filter: "unstitched" },
          { label: "Self-Jacquard & Organza", filter: "festive" },
        ],
      },
    ],
    featuredSlugs: [
      "zari-amber-3-piece-swiss-lawn",
      "meher-sage-3-piece-jacquard-lawn",
    ],
  },
  {
    id: "ready-to-wear",
    label: "Ready to Wear",
    filter: "ready-to-wear",
    columns: [
      {
        heading: "Stitched Silhouettes",
        links: [
          { label: "All Ready to Wear", filter: "ready-to-wear" },
          { label: "Women's Embroidered Kurtas", filter: "Embroidered Kurta" },
          { label: "Men's Shalwar Kameez", filter: "Shalwar Kameez" },
          { label: "Men's Casual Shirts", filter: "Casual Shirts" },
        ],
      },
      {
        heading: "By Fit",
        links: [
          { label: "Relaxed Daily Kurtas", filter: "mens-kurtas" },
          { label: "Weekend Linen Shirts", filter: "Casual Shirts" },
        ],
      },
    ],
    featuredSlugs: [
      "noor-ivory-chikankari-kurta",
      "zayd-stone-washed-linen-casual-shirt",
    ],
  },
];

export function NavbarMegaMenu() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>("women");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const cartItems = useStorefrontStore((s) => s.cartItems);
  const isCartOpen = useStorefrontStore((s) => s.isCartOpen);
  const setCartOpen = useStorefrontStore((s) => s.setCartOpen);
  const updateQuantity = useStorefrontStore((s) => s.updateQuantity);
  const removeFromCart = useStorefrontStore((s) => s.removeFromCart);
  const setActiveFilter = useStorefrontStore((s) => s.setActiveFilter);
  const lastAddedMessage = useStorefrontStore((s) => s.lastAddedMessage);
  const clearLastAddedMessage = useStorefrontStore((s) => s.clearLastAddedMessage);

  const totalCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotalPaisa = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.unitPricePaisa * item.quantity, 0),
    [cartItems]
  );

  const activeDesktopSection = useMemo(
    () => NAV_SECTIONS.find((sec) => sec.id === hoveredId) ?? null,
    [hoveredId]
  );

  const featuredProducts = useMemo(() => {
    if (!activeDesktopSection) return [];
    return activeDesktopSection.featuredSlugs
      .map((slug) => MOCK_CATALOG.find((p) => p.slug === slug))
      .filter((p): p is CatalogProduct => Boolean(p));
  }, [activeDesktopSection]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return MOCK_CATALOG.slice(0, 4);
    return MOCK_CATALOG.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.fabric_type.toLowerCase().includes(q) ||
        p.gender.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  useEffect(() => {
    if (!lastAddedMessage) return;
    const timer = setTimeout(() => clearLastAddedMessage(), 2800);
    return () => clearTimeout(timer);
  }, [lastAddedMessage, clearLastAddedMessage]);

  const navigateToCollection = (filter: CatalogFilterKey) => {
    setActiveFilter(filter);
    setHoveredId(null);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    const section = document.getElementById("new-arrivals");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-ink text-canvas">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-[11px] font-medium tracking-[0.14em] uppercase">
          <Sparkles className="hidden h-3 w-3 text-gold sm:inline-block" />
          <span>
            Free Nationwide Delivery on Orders Above Rs. 3,000 | Cash on Delivery Available
          </span>
        </div>
      </div>

      {/* Sticky Main Header + Mega-Menu Wrapper */}
      <header
        className="sticky top-0 z-40 border-b border-hairline bg-surface/95 backdrop-blur-md"
        onMouseLeave={() => setHoveredId(null)}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px]">
          {/* Left: Mobile Menu Button + Desktop Nav Left / Brand */}
          <div className="flex items-center gap-3 lg:gap-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-ink transition-colors hover:bg-muted lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link
              href="/"
              onClick={() => setActiveFilter("all")}
              className="font-serif text-xl font-semibold tracking-[0.18em] text-ink sm:text-2xl"
            >
              ZARI &amp; LOOM
            </Link>
          </div>

          {/* Center: Desktop Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden h-full items-center gap-7 lg:flex"
          >
            {NAV_SECTIONS.map((section) => {
              const isActive = hoveredId === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(section.id)}
                  onFocus={() => setHoveredId(section.id)}
                  onClick={() => navigateToCollection(section.filter)}
                  className={`relative flex h-full items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? "text-terracotta"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  <span>{section.label}</span>
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[2px] bg-terracotta transition-transform duration-200 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right: Search & Shopping Bag */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setHoveredId(null);
              }}
              aria-label="Search catalog"
              aria-expanded={searchOpen}
              className="inline-flex h-10 items-center gap-2 rounded-sm px-2.5 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:bg-muted"
            >
              <Search className="h-[18px] w-[18px]" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setCartOpen(true);
                setHoveredId(null);
              }}
              aria-label={`Shopping bag with ${totalCount} items`}
              className="relative inline-flex h-10 items-center gap-2 rounded-sm px-2.5 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:bg-muted"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              <span className="hidden sm:inline">Bag</span>
              <span
                data-testid="bag-count"
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold leading-none ${
                  totalCount > 0
                    ? "bg-terracotta text-surface"
                    : "bg-muted text-ink-secondary"
                }`}
              >
                {totalCount}
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Hover Mega-Menu Dropdown */}
        {activeDesktopSection ? (
          <div
            role="region"
            aria-label={`${activeDesktopSection.label} submenu`}
            className="absolute inset-x-0 top-full hidden border-b border-hairline bg-surface shadow-lg lg:block"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-6 py-8">
              <div className="col-span-6 grid grid-cols-2 gap-8 border-r border-hairline pr-8">
                {activeDesktopSection.columns.map((col) => (
                  <div key={col.heading}>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                      {col.heading}
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {col.links.map((link) => (
                        <li key={link.label}>
                          <button
                            type="button"
                            onClick={() => navigateToCollection(link.filter)}
                            className="group flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-terracotta"
                          >
                            <span>{link.label}</span>
                            <ChevronRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="col-span-6">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                    Featured in {activeDesktopSection.label}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      navigateToCollection(activeDesktopSection.filter)
                    }
                    className="text-xs font-medium text-ink underline underline-offset-4 hover:text-terracotta"
                  >
                    View all
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  {featuredProducts.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => navigateToCollection(product.gender)}
                      className="group flex items-center gap-4 rounded-sm border border-hairline bg-canvas p-2.5 text-left transition-colors hover:border-terracotta/50"
                    >
                      <div className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden bg-muted">
                        <Image
                          src={product.gallery[0].url}
                          alt={product.gallery[0].alt}
                          width={180}
                          height={240}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                          {product.category}
                        </p>
                        <p className="mt-1 line-clamp-2 font-serif text-sm font-medium text-ink group-hover:text-terracotta">
                          {product.title}
                        </p>
                        <p className="mt-1.5 text-xs font-semibold text-ink">
                          {formatPKR(product.base_price_paisa)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {/* Expandable Search Bar Overlay */}
        {searchOpen ? (
          <div className="border-t border-hairline bg-canvas px-4 py-5 sm:px-6">
            <div className="mx-auto max-w-4xl">
              <div className="flex items-center gap-3 border-b border-ink/30 pb-2.5">
                <Search className="h-4 w-4 text-ink-muted" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Swiss lawn, embroidered kurtas, shalwar kameez..."
                  autoFocus
                  className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="rounded-sm p-1 text-ink-secondary hover:bg-muted hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {searchResults.length > 0 ? (
                  searchResults.slice(0, 4).map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => navigateToCollection(product.category)}
                      className="flex items-center gap-3 rounded-sm border border-hairline bg-surface p-2 text-left transition-colors hover:border-terracotta/60"
                    >
                      <div className="relative aspect-[3/4] w-12 shrink-0 overflow-hidden bg-muted">
                        <Image
                          src={product.gallery[0].url}
                          alt={product.gallery[0].alt}
                          width={90}
                          height={120}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-serif text-sm text-ink">
                          {product.title}
                        </p>
                        <p className="text-[11px] text-ink-muted">
                          {product.category}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-terracotta">
                          {formatPKR(product.base_price_paisa)}
                        </p>
                      </div>
                    </button>
                  ))
                ) : (
                  <p className="col-span-full py-2 text-sm text-ink-secondary">
                    No matching silhouettes found for &ldquo;{searchQuery}&rdquo;.
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </header>

      {/* Subtle Toast Confirmation on Quick Add */}
      {lastAddedMessage ? (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-sm border border-gold/40 bg-ink px-4 py-3 text-xs font-medium text-canvas shadow-lg"
        >
          <ShoppingBag className="h-4 w-4 text-gold" />
          <span>{lastAddedMessage}</span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="ml-2 underline underline-offset-4 text-gold hover:text-canvas"
          >
            View Bag
          </button>
        </div>
      ) : null}

      {/* Mobile Slide-Out Navigation Drawer */}
      {mobileMenuOpen ? (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-ink/45 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-surface shadow-xl">
            <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
              <span className="font-serif text-lg tracking-[0.16em] text-ink">
                ZARI &amp; LOOM
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-sm p-1.5 text-ink-secondary hover:bg-muted hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              <div className="divide-y divide-hairline">
                {NAV_SECTIONS.map((section) => {
                  const expanded = expandedMobileId === section.id;
                  return (
                    <div key={section.id} className="py-3">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedMobileId(expanded ? null : section.id)
                        }
                        className="flex w-full items-center justify-between py-1 text-left text-xs font-semibold uppercase tracking-[0.16em] text-ink"
                      >
                        <span>{section.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-ink-muted transition-transform ${
                            expanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {expanded ? (
                        <div className="mt-2.5 space-y-3 pl-2">
                          {section.columns.map((col) => (
                            <div key={col.heading}>
                              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-ink-muted">
                                {col.heading}
                              </p>
                              <ul className="mt-1.5 space-y-1.5">
                                {col.links.map((link) => (
                                  <li key={link.label}>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        navigateToCollection(link.filter)
                                      }
                                      className="text-sm text-ink-secondary hover:text-terracotta"
                                    >
                                      {link.label}
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-hairline bg-canvas px-5 py-4 text-xs text-ink-secondary">
              <p className="font-medium text-ink">Cash on Delivery Nationwide</p>
              <p className="mt-0.5 text-ink-muted">
                Free shipping above Rs. 3,000
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {/* Slide-Over Bag Drawer */}
      {isCartOpen ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <div
            className="fixed inset-0 bg-ink/45 backdrop-blur-[2px]"
            onClick={() => setCartOpen(false)}
          />
          <div className="relative z-10 flex h-full w-96 max-w-[92vw] flex-col bg-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
              <div>
                <h2 className="font-serif text-lg text-ink">Your Bag</h2>
                <p className="text-xs text-ink-muted">
                  {totalCount} {totalCount === 1 ? "piece" : "pieces"} selected
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="rounded-sm p-1.5 text-ink-secondary hover:bg-muted hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-10 w-10 text-ink-muted/60" />
                  <p className="mt-3 font-serif text-lg text-ink">
                    Your bag is currently empty
                  </p>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-ink-secondary">
                    Select any available size pill on our New Arrivals cards to add pieces to your bag.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-hairline">
                  {cartItems.map((item) => (
                    <li key={item.variantId} className="flex gap-3.5 py-4">
                      <div className="relative aspect-[3/4] w-16 shrink-0 overflow-hidden bg-muted">
                        <Image
                          src={item.imageUrl}
                          alt={item.title}
                          width={120}
                          height={160}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <p className="font-serif text-sm text-ink">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-ink-muted">
                            Size {item.size} · {item.color}
                          </p>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center border border-hairline">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.variantId, -1)}
                              aria-label="Decrease quantity"
                              className="p-1 text-ink-secondary hover:bg-muted hover:text-ink"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2.5 text-xs font-medium text-ink">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.variantId, 1)}
                              aria-label="Increase quantity"
                              className="p-1 text-ink-secondary hover:bg-muted hover:text-ink"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <span className="text-xs font-semibold text-ink">
                              {formatPKR(item.unitPricePaisa * item.quantity)}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.variantId)}
                              aria-label={`Remove ${item.title}`}
                              className="text-ink-muted hover:text-terracotta"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cartItems.length > 0 ? (
              <div className="border-t border-hairline bg-canvas px-5 py-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink-secondary">Subtotal</span>
                  <span className="font-semibold text-ink">
                    {formatPKR(subtotalPaisa)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-ink-muted">
                  {subtotalPaisa >= 300000
                    ? "Qualifies for free nationwide delivery."
                    : `Add ${formatPKR(300000 - subtotalPaisa)} more for free nationwide delivery.`}
                </p>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="mt-4 w-full bg-ink py-3 text-xs font-semibold uppercase tracking-[0.18em] text-canvas transition-colors hover:bg-terracotta"
                >
                  Continue Shopping
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
