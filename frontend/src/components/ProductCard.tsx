"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import type { CatalogProduct, ClothingSize } from "@/data/mockCatalog";
import { formatPKR } from "@/lib/currency";
import { useStorefrontStore } from "@/store/storefrontStore";

interface ProductCardProps {
  product: CatalogProduct;
}

const SIZE_ORDER: ClothingSize[] = ["XS", "S", "M", "L", "XL", "XXL"];

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useStorefrontStore((s) => s.addToCart);
  const [recentlyAddedSize, setRecentlyAddedSize] = useState<ClothingSize | null>(
    null
  );

  const primaryImage = product.gallery[0];
  const secondaryImage = product.gallery[1] ?? product.gallery[0];

  const sizeAvailability = useMemo(() => {
    const bySize = new Map<
      ClothingSize,
      { variant: CatalogProduct["variants"][number]; inStock: boolean }
    >();

    for (const variant of product.variants) {
      const existing = bySize.get(variant.size);
      if (!existing || (!existing.inStock && variant.stock_qty > 0)) {
        bySize.set(variant.size, {
          variant,
          inStock: variant.stock_qty > 0,
        });
      }
    }

    return SIZE_ORDER.filter((size) => bySize.has(size)).map((size) => {
      const entry = bySize.get(size)!;
      return { size, ...entry };
    });
  }, [product.variants]);

  const uniqueColors = useMemo(() => {
    const seen = new Map<string, string>();
    for (const v of product.variants) {
      if (!seen.has(v.color)) {
        seen.set(v.color, v.color_hex);
      }
    }
    return Array.from(seen.entries()).map(([color, hex]) => ({ color, hex }));
  }, [product.variants]);

  const handleQuickAdd = (size: ClothingSize) => {
    const entry = sizeAvailability.find((item) => item.size === size);
    if (!entry || !entry.inStock) return;

    addToCart({
      variantId: entry.variant.id,
      productId: product.id,
      slug: product.slug,
      title: product.title,
      imageUrl: primaryImage.url,
      size: entry.variant.size,
      color: entry.variant.color,
      unitPricePaisa: product.base_price_paisa,
    });

    setRecentlyAddedSize(size);
    setTimeout(() => {
      setRecentlyAddedSize((current) => (current === size ? null : current));
    }, 1200);
  };

  return (
    <article className="group flex flex-col bg-surface border border-hairline transition-colors hover:border-ink/30">
      {/* 3:4 Portrait Media with Hover Secondary Image Swap */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
        <Image
          src={primaryImage.url}
          alt={primaryImage.alt}
          width={600}
          height={800}
          className="h-full w-full object-cover transition-opacity duration-500 group-hover:opacity-0"
        />
        <Image
          src={secondaryImage.url}
          alt={secondaryImage.alt}
          width={600}
          height={800}
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
        />

        {/* Top Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="bg-surface/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
            {product.piece_count}-Piece
          </span>
          {product.compare_at_price_paisa ? (
            <span className="bg-terracotta px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-surface">
              Edit Offer
            </span>
          ) : null}
        </div>

        {/* Hover Quick Size Bar */}
        <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-surface/95 px-3 py-2.5 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Quick Add Size
          </p>
          <div className="flex flex-wrap gap-1.5">
            {sizeAvailability.map(({ size, inStock }) => {
              const isAdded = recentlyAddedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  disabled={!inStock}
                  onClick={() => handleQuickAdd(size)}
                  title={
                    inStock ? `Add size ${size} to bag` : `Size ${size} sold out`
                  }
                  className={`inline-flex h-7 min-w-[30px] items-center justify-center border px-2 text-[11px] font-medium transition-colors ${
                    !inStock
                      ? "cursor-not-allowed border-hairline bg-muted/70 text-ink-muted/60 line-through"
                      : isAdded
                        ? "border-terracotta bg-terracotta text-surface"
                        : "border-hairline bg-surface text-ink hover:border-ink hover:bg-ink hover:text-canvas"
                  }`}
                >
                  {isAdded ? <Check className="h-3 w-3" /> : size}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Product Metadata */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              {product.category}
            </span>
            <div className="flex items-center gap-1">
              {uniqueColors.map((swatch) => (
                <span
                  key={swatch.color}
                  title={swatch.color}
                  className="h-2.5 w-2.5 rounded-full border border-ink/20"
                  style={{ backgroundColor: swatch.hex }}
                />
              ))}
            </div>
          </div>

          <h3 className="mt-1.5 font-serif text-lg leading-snug text-ink">
            {product.title}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-xs text-ink-secondary">
            {product.fabric_type}
          </p>
        </div>

        <div className="mt-3.5 border-t border-hairline pt-3">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-semibold text-ink">
                {formatPKR(product.base_price_paisa)}
              </span>
              {product.compare_at_price_paisa ? (
                <span className="text-xs text-ink-muted line-through">
                  {formatPKR(product.compare_at_price_paisa)}
                </span>
              ) : null}
            </div>
            <span className="text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              {product.gender}
            </span>
          </div>

          {/* Always-visible compact size pills (for mobile/touch clarity too) */}
          <div className="mt-2.5 flex flex-wrap gap-1 lg:hidden">
            {sizeAvailability.map(({ size, inStock }) => (
              <button
                key={size}
                type="button"
                disabled={!inStock}
                onClick={() => handleQuickAdd(size)}
                className={`border px-2 py-0.5 text-[10px] font-medium ${
                  inStock
                    ? "border-hairline bg-canvas text-ink active:bg-ink active:text-canvas"
                    : "border-hairline/60 text-ink-muted/60 line-through"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
