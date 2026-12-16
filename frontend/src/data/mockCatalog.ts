export type Gender = "men" | "women";

export type ProductCategory =
  | "3-Piece Lawn"
  | "2-Piece Lawn"
  | "Embroidered Kurta"
  | "Shalwar Kameez"
  | "Casual Shirts";

export type ClothingSize = "XS" | "S" | "M" | "L" | "XL" | "XXL";

export interface SizeMeasurement {
  size: ClothingSize;
  chest: number;
  shoulder: number;
  length: number;
  sleeve: number;
  waist?: number;
  trouser_length?: number;
}

export interface SizeChart {
  unit: "inches";
  fit_note: string;
  measurements: SizeMeasurement[];
}

export interface ModelInfo {
  height_cm: number;
  height_display: string;
  wearing_size: ClothingSize;
  fit_description: string;
}

export interface ProductGalleryImage {
  id: string;
  url: string;
  alt: string;
  caption: string;
  aspect_ratio: "3:4";
}

export interface ProductVariant {
  id: string;
  sku: string;
  size: ClothingSize;
  color: string;
  color_hex: string;
  stock_qty: number;
}

export interface CatalogProduct {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  gender: Gender;
  category: ProductCategory;
  fabric_type: string;
  piece_count: 1 | 2 | 3;
  /** Stored strictly in integer paisa (1 PKR = 100 paisa). Example: 450000 = Rs. 4,500 */
  base_price_paisa: number;
  /** Optional original price in integer paisa for editorial reductions */
  compare_at_price_paisa?: number;
  is_featured: boolean;
  season_tag: string;
  size_chart: SizeChart;
  model_info: ModelInfo;
  gallery: ProductGalleryImage[];
  variants: ProductVariant[];
}

export const MOCK_CATALOG: CatalogProduct[] = [
  {
    id: "prod_w_zari_amber_3pc",
    slug: "zari-amber-3-piece-swiss-lawn",
    title: "Zari Amber 3-Piece Swiss Lawn",
    subtitle: "Resham-embroidered shirt, cambric trouser & voile dupatta",
    description:
      "Tailored from breathable 80x80 Swiss lawn in warm amber-terracotta tones, finished with tonal resham embroidery along the neckline and hemline, paired with a sheer printed voile dupatta.",
    gender: "women",
    category: "3-Piece Lawn",
    fabric_type: "Swiss Voile & 80x80 Combed Lawn",
    piece_count: 3,
    base_price_paisa: 845000,
    compare_at_price_paisa: 950000,
    is_featured: true,
    season_tag: "Summer Atelier '26",
    size_chart: {
      unit: "inches",
      fit_note: "Relaxed straight-cut kameez with tapered cigarette trouser.",
      measurements: [
        { size: "XS", chest: 18.5, shoulder: 14.0, length: 42.0, sleeve: 21.0, waist: 27.0, trouser_length: 37.5 },
        { size: "S", chest: 19.5, shoulder: 14.5, length: 43.0, sleeve: 21.5, waist: 29.0, trouser_length: 38.0 },
        { size: "M", chest: 21.0, shoulder: 15.2, length: 44.0, sleeve: 22.0, waist: 31.0, trouser_length: 38.5 },
        { size: "L", chest: 22.5, shoulder: 16.0, length: 45.0, sleeve: 22.5, waist: 33.5, trouser_length: 39.0 },
        { size: "XL", chest: 24.0, shoulder: 16.8, length: 45.5, sleeve: 23.0, waist: 36.0, trouser_length: 39.5 },
      ],
    },
    model_info: {
      height_cm: 173,
      height_display: "5'8\"",
      wearing_size: "S",
      fit_description: "Model wears size S for an airy, structured drape.",
    },
    gallery: [
      {
        id: "img_zari_1",
        url: "/images/catalog/zari-amber-front.svg",
        alt: "Zari Amber 3-Piece Swiss Lawn front silhouette",
        caption: "Full 3-piece silhouette with voile dupatta",
        aspect_ratio: "3:4",
      },
      {
        id: "img_zari_2",
        url: "/images/catalog/zari-amber-detail.svg",
        alt: "Zari Amber neckline resham embroidery close-up",
        caption: "Tonal resham neckline & cuff finish",
        aspect_ratio: "3:4",
      },
      {
        id: "img_zari_3",
        url: "/images/catalog/zari-amber-drape.svg",
        alt: "Zari Amber Swiss voile dupatta drape",
        caption: "Lightweight printed Swiss voile dupatta",
        aspect_ratio: "3:4",
      },
    ],
    variants: [
      { id: "var_za_xs_ter", sku: "ZL-W3P-ZAM-XS-TER", size: "XS", color: "Burnt Terracotta", color_hex: "#B55B3D", stock_qty: 6 },
      { id: "var_za_s_ter", sku: "ZL-W3P-ZAM-S-TER", size: "S", color: "Burnt Terracotta", color_hex: "#B55B3D", stock_qty: 14 },
      { id: "var_za_m_ter", sku: "ZL-W3P-ZAM-M-TER", size: "M", color: "Burnt Terracotta", color_hex: "#B55B3D", stock_qty: 11 },
      { id: "var_za_l_ter", sku: "ZL-W3P-ZAM-L-TER", size: "L", color: "Burnt Terracotta", color_hex: "#B55B3D", stock_qty: 8 },
      { id: "var_za_s_och", sku: "ZL-W3P-ZAM-S-OCH", size: "S", color: "Warm Ochre", color_hex: "#C29B59", stock_qty: 5 },
      { id: "var_za_m_och", sku: "ZL-W3P-ZAM-M-OCH", size: "M", color: "Warm Ochre", color_hex: "#C29B59", stock_qty: 0 },
    ],
  },
  {
    id: "prod_w_malka_indigo_2pc",
    slug: "malka-indigo-2-piece-printed-lawn",
    title: "Malka Indigo 2-Piece Printed Lawn",
    subtitle: "Botanical block-inspired shirt & matching wide-leg culotte",
    description:
      "An effortless everyday two-piece crafted in fine combed lawn with deep indigo botanical motifs, mother-of-pearl placket buttons, and breezy wide-leg cambric culottes.",
    gender: "women",
    category: "2-Piece Lawn",
    fabric_type: "Fine Combed Digital Lawn",
    piece_count: 2,
    base_price_paisa: 450000,
    is_featured: true,
    season_tag: "Daily Lawn Edit",
    size_chart: {
      unit: "inches",
      fit_note: "Easy A-line fall through the hip; elasticated back-waist trouser.",
      measurements: [
        { size: "XS", chest: 18.5, shoulder: 14.0, length: 39.0, sleeve: 20.5, waist: 27.0, trouser_length: 37.0 },
        { size: "S", chest: 19.5, shoulder: 14.5, length: 40.0, sleeve: 21.0, waist: 29.0, trouser_length: 37.5 },
        { size: "M", chest: 21.0, shoulder: 15.2, length: 41.0, sleeve: 21.5, waist: 31.0, trouser_length: 38.0 },
        { size: "L", chest: 22.5, shoulder: 16.0, length: 42.0, sleeve: 22.0, waist: 33.5, trouser_length: 38.5 },
      ],
    },
    model_info: {
      height_cm: 170,
      height_display: "5'7\"",
      wearing_size: "S",
      fit_description: "Model wears size S with relaxed culotte drape.",
    },
    gallery: [
      {
        id: "img_malka_1",
        url: "/images/catalog/malka-indigo-front.svg",
        alt: "Malka Indigo 2-Piece Printed Lawn front view",
        caption: "2-piece kurta & wide-leg culotte",
        aspect_ratio: "3:4",
      },
      {
        id: "img_malka_2",
        url: "/images/catalog/malka-indigo-detail.svg",
        alt: "Malka Indigo botanical print detail",
        caption: "Deep indigo botanical print & placket",
        aspect_ratio: "3:4",
      },
    ],
    variants: [
      { id: "var_mi_xs_ind", sku: "ZL-W2P-MI-XS-IND", size: "XS", color: "Deep Indigo", color_hex: "#29384D", stock_qty: 9 },
      { id: "var_mi_s_ind", sku: "ZL-W2P-MI-S-IND", size: "S", color: "Deep Indigo", color_hex: "#29384D", stock_qty: 18 },
      { id: "var_mi_m_ind", sku: "ZL-W2P-MI-M-IND", size: "M", color: "Deep Indigo", color_hex: "#29384D", stock_qty: 12 },
      { id: "var_mi_l_ind", sku: "ZL-W2P-MI-L-IND", size: "L", color: "Deep Indigo", color_hex: "#29384D", stock_qty: 4 },
    ],
  },
  {
    id: "prod_w_noor_ivory_kurta",
    slug: "noor-ivory-chikankari-kurta",
    title: "Noor Ivory Chikankari Kurta",
    subtitle: "Tonal Schiffli bore-work kurta in pure cotton cambric",
    description:
      "Crisp ivory cambric elevated with delicate tonal chikankari panels, side-slit gussets, and scalloped lace cuffs. Designed to pair seamlessly with raw silk or dyed cambric trousers.",
    gender: "women",
    category: "Embroidered Kurta",
    fabric_type: "Pure Cotton Cambric",
    piece_count: 1,
    base_price_paisa: 385000,
    is_featured: false,
    season_tag: "Artisan Craft",
    size_chart: {
      unit: "inches",
      fit_note: "Classic straight kurta cut; true to size.",
      measurements: [
        { size: "XS", chest: 18.5, shoulder: 13.8, length: 40.5, sleeve: 20.5 },
        { size: "S", chest: 19.5, shoulder: 14.5, length: 41.5, sleeve: 21.0 },
        { size: "M", chest: 21.0, shoulder: 15.2, length: 42.5, sleeve: 21.5 },
        { size: "L", chest: 22.5, shoulder: 16.0, length: 43.5, sleeve: 22.0 },
        { size: "XL", chest: 24.0, shoulder: 16.8, length: 44.0, sleeve: 22.5 },
      ],
    },
    model_info: {
      height_cm: 168,
      height_display: "5'6\"",
      wearing_size: "S",
      fit_description: "Model wears size S for a clean tailored silhouette.",
    },
    gallery: [
      {
        id: "img_noor_1",
        url: "/images/catalog/noor-ivory-front.svg",
        alt: "Noor Ivory Chikankari Kurta front view",
        caption: "Schiffli bore-work front panel",
        aspect_ratio: "3:4",
      },
      {
        id: "img_noor_2",
        url: "/images/catalog/noor-ivory-detail.svg",
        alt: "Noor Ivory Chikankari cuff and lace detail",
        caption: "Scalloped lace sleeve finish",
        aspect_ratio: "3:4",
      },
    ],
    variants: [
      { id: "var_ni_xs_ivr", sku: "ZL-WK-NIC-XS-IVR", size: "XS", color: "Chalk Ivory", color_hex: "#EFECE4", stock_qty: 7 },
      { id: "var_ni_s_ivr", sku: "ZL-WK-NIC-S-IVR", size: "S", color: "Chalk Ivory", color_hex: "#EFECE4", stock_qty: 15 },
      { id: "var_ni_m_ivr", sku: "ZL-WK-NIC-M-IVR", size: "M", color: "Chalk Ivory", color_hex: "#EFECE4", stock_qty: 10 },
      { id: "var_ni_l_ivr", sku: "ZL-WK-NIC-L-IVR", size: "L", color: "Chalk Ivory", color_hex: "#EFECE4", stock_qty: 6 },
      { id: "var_ni_xl_ivr", sku: "ZL-WK-NIC-XL-IVR", size: "XL", color: "Chalk Ivory", color_hex: "#EFECE4", stock_qty: 3 },
    ],
  },
  {
    id: "prod_w_meher_jacquard_3pc",
    slug: "meher-sage-3-piece-jacquard-lawn",
    title: "Meher Sage 3-Piece Jacquard Lawn",
    subtitle: "Woven self-jacquard shirt, organza dupatta & dyed trouser",
    description:
      "Intricately woven sage-olive jacquard lawn with subtle antique gold thread highlights, complemented by a scalloped zari-border organza dupatta for daytime festivities.",
    gender: "women",
    category: "3-Piece Lawn",
    fabric_type: "Self-Jacquard Lawn & Zari Organza",
    piece_count: 3,
    base_price_paisa: 995000,
    is_featured: true,
    season_tag: "Festive Capsule",
    size_chart: {
      unit: "inches",
      fit_note: "Structured festive kurta with straight tailored trouser.",
      measurements: [
        { size: "XS", chest: 18.5, shoulder: 14.0, length: 43.0, sleeve: 21.0, waist: 27.0, trouser_length: 37.5 },
        { size: "S", chest: 19.5, shoulder: 14.5, length: 44.0, sleeve: 21.5, waist: 29.0, trouser_length: 38.0 },
        { size: "M", chest: 21.0, shoulder: 15.2, length: 45.0, sleeve: 22.0, waist: 31.0, trouser_length: 38.5 },
        { size: "L", chest: 22.5, shoulder: 16.0, length: 46.0, sleeve: 22.5, waist: 33.5, trouser_length: 39.0 },
      ],
    },
    model_info: {
      height_cm: 175,
      height_display: "5'9\"",
      wearing_size: "M",
      fit_description: "Model wears size M; dupatta measures 2.5 yards.",
    },
    gallery: [
      {
        id: "img_meher_1",
        url: "/images/catalog/meher-sage-front.svg",
        alt: "Meher Sage 3-Piece Jacquard Lawn full look",
        caption: "Self-jacquard lawn with zari organza dupatta",
        aspect_ratio: "3:4",
      },
      {
        id: "img_meher_2",
        url: "/images/catalog/meher-sage-detail.svg",
        alt: "Meher Sage woven jacquard texture close-up",
        caption: "Antique gold zari weave detail",
        aspect_ratio: "3:4",
      },
    ],
    variants: [
      { id: "var_ms_xs_sag", sku: "ZL-W3P-MSJ-XS-SAG", size: "XS", color: "Muted Sage", color_hex: "#7D8771", stock_qty: 4 },
      { id: "var_ms_s_sag", sku: "ZL-W3P-MSJ-S-SAG", size: "S", color: "Muted Sage", color_hex: "#7D8771", stock_qty: 9 },
      { id: "var_ms_m_sag", sku: "ZL-W3P-MSJ-M-SAG", size: "M", color: "Muted Sage", color_hex: "#7D8771", stock_qty: 7 },
      { id: "var_ms_l_sag", sku: "ZL-W3P-MSJ-L-SAG", size: "L", color: "Muted Sage", color_hex: "#7D8771", stock_qty: 5 },
    ],
  },
  {
    id: "prod_m_salar_charcoal_sk",
    slug: "salar-charcoal-egyptian-cotton-shalwar-kameez",
    title: "Salar Charcoal Cotton Shalwar Kameez",
    subtitle: "Mercerized Egyptian cotton with architectural band collar",
    description:
      "Cut from long-staple Egyptian Giza cotton with a subtle matte sheen, featuring a concealed button placket, twin side-seam pockets, and tailored straight shalwar.",
    gender: "men",
    category: "Shalwar Kameez",
    fabric_type: "100% Mercerized Egyptian Cotton",
    piece_count: 2,
    base_price_paisa: 625000,
    is_featured: true,
    season_tag: "Signature Menswear",
    size_chart: {
      unit: "inches",
      fit_note: "Modern tailored chest with comfortable shoulder ease.",
      measurements: [
        { size: "S", chest: 21.0, shoulder: 17.5, length: 40.5, sleeve: 24.0, waist: 31.0, trouser_length: 39.5 },
        { size: "M", chest: 22.5, shoulder: 18.2, length: 42.0, sleeve: 24.8, waist: 33.0, trouser_length: 40.5 },
        { size: "L", chest: 24.0, shoulder: 19.0, length: 43.5, sleeve: 25.5, waist: 35.0, trouser_length: 41.5 },
        { size: "XL", chest: 25.5, shoulder: 19.8, length: 44.5, sleeve: 26.0, waist: 37.5, trouser_length: 42.0 },
        { size: "XXL", chest: 27.0, shoulder: 20.5, length: 45.5, sleeve: 26.5, waist: 40.0, trouser_length: 42.5 },
      ],
    },
    model_info: {
      height_cm: 185,
      height_display: "6'1\"",
      wearing_size: "L",
      fit_description: "Model wears size L for a sharp, structured fall.",
    },
    gallery: [
      {
        id: "img_salar_1",
        url: "/images/catalog/salar-charcoal-front.svg",
        alt: "Salar Charcoal Cotton Shalwar Kameez front view",
        caption: "Structured band collar & tailored shalwar",
        aspect_ratio: "3:4",
      },
      {
        id: "img_salar_2",
        url: "/images/catalog/salar-charcoal-detail.svg",
        alt: "Salar Charcoal Egyptian cotton collar detail",
        caption: "Concealed placket & double-needle stitching",
        aspect_ratio: "3:4",
      },
    ],
    variants: [
      { id: "var_sc_s_chr", sku: "ZL-MSK-SCC-S-CHR", size: "S", color: "Charcoal Slate", color_hex: "#2B2C2E", stock_qty: 8 },
      { id: "var_sc_m_chr", sku: "ZL-MSK-SCC-M-CHR", size: "M", color: "Charcoal Slate", color_hex: "#2B2C2E", stock_qty: 16 },
      { id: "var_sc_l_chr", sku: "ZL-MSK-SCC-L-CHR", size: "L", color: "Charcoal Slate", color_hex: "#2B2C2E", stock_qty: 14 },
      { id: "var_sc_xl_chr", sku: "ZL-MSK-SCC-XL-CHR", size: "XL", color: "Charcoal Slate", color_hex: "#2B2C2E", stock_qty: 7 },
      { id: "var_sc_l_jet", sku: "ZL-MSK-SCC-L-JET", size: "L", color: "Obsidian Black", color_hex: "#151515", stock_qty: 10 },
    ],
  },
  {
    id: "prod_m_rumi_sand_sk",
    slug: "rumi-sand-wash-and-wear-shalwar-kameez",
    title: "Rumi Sand Cotton Shalwar Kameez",
    subtitle: "Warm desert sand cotton-blend with crisp cuff tailoring",
    description:
      "Designed for humid afternoons and Friday gatherings alike, Rumi pairs crease-resistant cotton-boski twill with horn-inspired matte buttons and a relaxed drawstring shalwar.",
    gender: "men",
    category: "Shalwar Kameez",
    fabric_type: "Boski-Finish Fine Cotton",
    piece_count: 2,
    base_price_paisa: 560000,
    compare_at_price_paisa: 620000,
    is_featured: false,
    season_tag: "Heritage Essentials",
    size_chart: {
      unit: "inches",
      fit_note: "Classic Pakistani fit with generous room through the torso.",
      measurements: [
        { size: "S", chest: 21.5, shoulder: 17.8, length: 41.0, sleeve: 24.0, waist: 31.0, trouser_length: 39.5 },
        { size: "M", chest: 23.0, shoulder: 18.5, length: 42.5, sleeve: 24.8, waist: 33.0, trouser_length: 40.5 },
        { size: "L", chest: 24.5, shoulder: 19.2, length: 44.0, sleeve: 25.5, waist: 35.5, trouser_length: 41.5 },
        { size: "XL", chest: 26.0, shoulder: 20.0, length: 45.0, sleeve: 26.0, waist: 38.0, trouser_length: 42.0 },
      ],
    },
    model_info: {
      height_cm: 183,
      height_display: "6'0\"",
      wearing_size: "M",
      fit_description: "Model wears size M for a classic relaxed drape.",
    },
    gallery: [
      {
        id: "img_rumi_1",
        url: "/images/catalog/rumi-sand-front.svg",
        alt: "Rumi Sand Cotton Shalwar Kameez full view",
        caption: "Desert sand cotton-boski 2-piece",
        aspect_ratio: "3:4",
      },
      {
        id: "img_rumi_2",
        url: "/images/catalog/rumi-sand-detail.svg",
        alt: "Rumi Sand placket and cuff detail",
        caption: "Horn-tone buttons & stiffened cuff",
        aspect_ratio: "3:4",
      },
    ],
    variants: [
      { id: "var_rs_s_snd", sku: "ZL-MSK-RSC-S-SND", size: "S", color: "Desert Sand", color_hex: "#D7C9B2", stock_qty: 10 },
      { id: "var_rs_m_snd", sku: "ZL-MSK-RSC-M-SND", size: "M", color: "Desert Sand", color_hex: "#D7C9B2", stock_qty: 19 },
      { id: "var_rs_l_snd", sku: "ZL-MSK-RSC-L-SND", size: "L", color: "Desert Sand", color_hex: "#D7C9B2", stock_qty: 12 },
      { id: "var_rs_xl_snd", sku: "ZL-MSK-RSC-XL-SND", size: "XL", color: "Desert Sand", color_hex: "#D7C9B2", stock_qty: 5 },
    ],
  },
  {
    id: "prod_m_azaan_olive_kurta",
    slug: "azaan-olive-embroidered-kurta",
    title: "Azaan Olive Embroidered Kurta",
    subtitle: "Geometric threadwork placket on handloom slub cotton",
    description:
      "Textured olive slub cotton accented with tonal geometric embroidery along the mandarin collar and placket. Straight hem with side vents for effortless styling over denim or straight trousers.",
    gender: "men",
    category: "Embroidered Kurta",
    fabric_type: "Handloom Slub Cotton",
    piece_count: 1,
    base_price_paisa: 420000,
    is_featured: true,
    season_tag: "Festive Minimal",
    size_chart: {
      unit: "inches",
      fit_note: "Mid-thigh straight kurta cut; tailored collar.",
      measurements: [
        { size: "S", chest: 20.5, shoulder: 17.5, length: 38.0, sleeve: 24.0 },
        { size: "M", chest: 22.0, shoulder: 18.2, length: 39.5, sleeve: 24.8 },
        { size: "L", chest: 23.5, shoulder: 19.0, length: 41.0, sleeve: 25.5 },
        { size: "XL", chest: 25.0, shoulder: 19.8, length: 42.0, sleeve: 26.0 },
      ],
    },
    model_info: {
      height_cm: 181,
      height_display: "5'11\"",
      wearing_size: "M",
      fit_description: "Model wears size M paired with off-white cotton trousers.",
    },
    gallery: [
      {
        id: "img_azaan_1",
        url: "/images/catalog/azaan-olive-front.svg",
        alt: "Azaan Olive Embroidered Kurta front silhouette",
        caption: "Slub cotton kurta with straight hem",
        aspect_ratio: "3:4",
      },
      {
        id: "img_azaan_2",
        url: "/images/catalog/azaan-olive-detail.svg",
        alt: "Azaan Olive geometric placket embroidery",
        caption: "Tonal geometric collar threadwork",
        aspect_ratio: "3:4",
      },
    ],
    variants: [
      { id: "var_ao_s_olv", sku: "ZL-MK-AOK-S-OLV", size: "S", color: "Moss Olive", color_hex: "#58614B", stock_qty: 9 },
      { id: "var_ao_m_olv", sku: "ZL-MK-AOK-M-OLV", size: "M", color: "Moss Olive", color_hex: "#58614B", stock_qty: 13 },
      { id: "var_ao_l_olv", sku: "ZL-MK-AOK-L-OLV", size: "L", color: "Moss Olive", color_hex: "#58614B", stock_qty: 11 },
      { id: "var_ao_xl_olv", sku: "ZL-MK-AOK-XL-OLV", size: "XL", color: "Moss Olive", color_hex: "#58614B", stock_qty: 4 },
    ],
  },
  {
    id: "prod_m_zayd_linen_shirt",
    slug: "zayd-stone-washed-linen-casual-shirt",
    title: "Zayd Stone Washed Linen Shirt",
    subtitle: "Relaxed resort-collar shirt in breathable linen-cotton",
    description:
      "Garment-washed for lived-in softness from day one. Features a softly structured Cuban-inspired collar, chest patch pocket, and curved shirttail hem built for warm Karachi and Lahore evenings.",
    gender: "men",
    category: "Casual Shirts",
    fabric_type: "Washed Linen-Cotton Blend",
    piece_count: 1,
    base_price_paisa: 345000,
    is_featured: false,
    season_tag: "Weekend Resort",
    size_chart: {
      unit: "inches",
      fit_note: "Relaxed modern fit; size down for a closer chest profile.",
      measurements: [
        { size: "S", chest: 20.5, shoulder: 17.5, length: 28.5, sleeve: 24.0 },
        { size: "M", chest: 22.0, shoulder: 18.2, length: 29.5, sleeve: 24.8 },
        { size: "L", chest: 23.5, shoulder: 19.0, length: 30.5, sleeve: 25.5 },
        { size: "XL", chest: 25.0, shoulder: 19.8, length: 31.5, sleeve: 26.0 },
      ],
    },
    model_info: {
      height_cm: 184,
      height_display: "6'0.5\"",
      wearing_size: "L",
      fit_description: "Model wears size L over tailored chinos.",
    },
    gallery: [
      {
        id: "img_zayd_1",
        url: "/images/catalog/zayd-stone-front.svg",
        alt: "Zayd Stone Washed Linen Shirt front view",
        caption: "Breathable linen-cotton casual shirt",
        aspect_ratio: "3:4",
      },
      {
        id: "img_zayd_2",
        url: "/images/catalog/zayd-stone-detail.svg",
        alt: "Zayd Stone linen weave and collar close-up",
        caption: "Garment-washed slub linen texture",
        aspect_ratio: "3:4",
      },
    ],
    variants: [
      { id: "var_zs_s_stn", sku: "ZL-MCS-ZSL-S-STN", size: "S", color: "Warm Stone", color_hex: "#CBC3B6", stock_qty: 12 },
      { id: "var_zs_m_stn", sku: "ZL-MCS-ZSL-M-STN", size: "M", color: "Warm Stone", color_hex: "#CBC3B6", stock_qty: 17 },
      { id: "var_zs_l_stn", sku: "ZL-MCS-ZSL-L-STN", size: "L", color: "Warm Stone", color_hex: "#CBC3B6", stock_qty: 14 },
      { id: "var_zs_m_ter", sku: "ZL-MCS-ZSL-M-TER", size: "M", color: "Clay Terracotta", color_hex: "#B55B3D", stock_qty: 8 },
      { id: "var_zs_l_ter", sku: "ZL-MCS-ZSL-L-TER", size: "L", color: "Clay Terracotta", color_hex: "#B55B3D", stock_qty: 6 },
    ],
  },
];

export const CATALOG_CATEGORIES: ProductCategory[] = [
  "3-Piece Lawn",
  "2-Piece Lawn",
  "Embroidered Kurta",
  "Shalwar Kameez",
  "Casual Shirts",
];
