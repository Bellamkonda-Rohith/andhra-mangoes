export interface MangoVariety {
  id: string;
  slug: string;
  name: string;
  teluguName: string;
  origin: string;
  district: string;
  brix: string;
  price3kg: number;
  price5kg: number;
  badge: string;
  tagline: string;
  description: string;
  tastingNotes: { label: string; value: string }[];
  colors: {
    primary: string;
    secondary: string;
    highlight: string;
    blush: string;
  };
}

export const MANGO_VARIETIES: MangoVariety[] = [
  {
    id: "banganapalle",
    slug: "banganapalle",
    name: "Banganapalle",
    teluguName: "బంగినపల్లి",
    origin: "Nuzvid & Kurnool",
    district: "Andhra Pradesh GI-Tagged",
    brix: "19.5° Brix",
    price3kg: 749,
    price5kg: 1199,
    badge: "GI TAGGED • BESTSELLER",
    tagline: "The Golden King of Andhra — zero fiber, pure satin pulp.",
    description:
      "Hand-picked at 85% maturity from 40-year-old trees and naturally ripened in dry paddy straw. Famous for its rich golden skin and melt-in-the-mouth sweetness.",
    tastingNotes: [
      { label: "Sweetness", value: "19.5° Brix Honeyed" },
      { label: "Texture", value: "100% Fiberless Satin" },
      { label: "Ripening", value: "Natural Paddy Straw" },
    ],
    colors: {
      primary: "#F59E0B",
      secondary: "#D97706",
      highlight: "#FDE68A",
      blush: "#EA580C",
    },
  },
  {
    id: "ulavapadu-alphonso",
    slug: "ulavapadu-alphonso",
    name: "Ulavapadu Alphonso",
    teluguName: "ఉలవపాడు అల్ఫోన్సో",
    origin: "Ulavapadu Coast",
    district: "Prakasam District, AP",
    brix: "21.0° Brix",
    price3kg: 999,
    price5kg: 1599,
    badge: "COASTAL RESERVE",
    tagline: "Saffron-orange coastal nectar with unforgettable aroma.",
    description:
      "Grown in the mineral-rich red sandy soils near the Bay of Bengal, Ulavapadu Alphonsos pack an intense tropical fragrance and deep saffron pulp.",
    tastingNotes: [
      { label: "Sweetness", value: "21.0° Brix Saffron" },
      { label: "Aroma", value: "Intense Floral Musk" },
      { label: "Soil", value: "Coastal Red Loam" },
    ],
    colors: {
      primary: "#EA580C",
      secondary: "#C2410C",
      highlight: "#FDBA74",
      blush: "#DC2626",
    },
  },
  {
    id: "chinna-rasalu",
    slug: "chinna-rasalu",
    name: "Nuzvid Chinna Rasalu",
    teluguName: "నూజివీడు చిన్న రసాలు",
    origin: "Nuzvid Orchards",
    district: "Krishna District, AP",
    brix: "22.5° Brix",
    price3kg: 849,
    price5kg: 1349,
    badge: "HEIRLOOM JUICY",
    tagline: "Pure liquid sunshine — squeeze & sip straight from the peel.",
    description:
      "Andhra's beloved heirloom juicing mango. Thin golden skin bursting with fragrant, ultra-sweet nectar loved by every Telugu household.",
    tastingNotes: [
      { label: "Sweetness", value: "22.5° Brix Nectar" },
      { label: "Style", value: "Squeeze & Sip Juicy" },
      { label: "Harvest", value: "Morning Dew Picked" },
    ],
    colors: {
      primary: "#EAB308",
      secondary: "#CA8A04",
      highlight: "#FEF08A",
      blush: "#F97316",
    },
  },
  {
    id: "suvarnarekha",
    slug: "suvarnarekha",
    name: "Suvarnarekha",
    teluguName: "సువర్ణరేఖ",
    origin: "Vizag & Anakapalli",
    district: "North Coastal AP",
    brix: "18.0° Brix",
    price3kg: 699,
    price5kg: 1099,
    badge: "EARLY HARVEST",
    tagline: "Crimson-blushed cheeks with a bright, zesty-sweet snap.",
    description:
      "Recognized by its stunning rosy-red blush over golden skin. Crisp, refreshing, and aromatic—perfect for slicing chilled after dinner.",
    tastingNotes: [
      { label: "Sweetness", value: "18.0° Brix Bright" },
      { label: "Skin", value: "Crimson-Gold Blush" },
      { label: "Vibe", value: "Crisp & Refreshing" },
    ],
    colors: {
      primary: "#F97316",
      secondary: "#DC2626",
      highlight: "#FED7AA",
      blush: "#991B1B",
    },
  },
  {
    id: "kesar-royal",
    slug: "kesar-royal",
    name: "Anantapur Kesar",
    teluguName: "అనంతపురం కేసర్",
    origin: "Anantapur Farms",
    district: "Rayalaseema, AP",
    brix: "20.5° Brix",
    price3kg: 799,
    price5kg: 1299,
    badge: "SUN-DRENCHED",
    tagline: "Deep Rayalaseema sunshine concentrated into velvety pulp.",
    description:
      "Cultivated in the arid, sun-soaked orchards of Rayalaseema, giving each fruit extraordinary sugar concentration and a vibrant saffron hue.",
    tastingNotes: [
      { label: "Sweetness", value: "20.5° Brix Velvet" },
      { label: "Pulp", value: "Deep Saffron Gold" },
      { label: "Farming", value: "Zero-Chemical" },
    ],
    colors: {
      primary: "#F59E0B",
      secondary: "#B45309",
      highlight: "#FDE047",
      blush: "#EA580C",
    },
  },
];

export interface HarvestBookChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  items: { name: string; detail: string; badge?: string }[];
  highlightNote: string;
}

export const HARVEST_BOOK_CHAPTERS: HarvestBookChapter[] = [
  {
    id: "varieties",
    number: "01",
    title: "The Royal Varieties",
    subtitle: "Five heritage cultivars from Krishna, Prakasam & Rayalaseema",
    items: [
      { name: "Banganapalle (GI)", detail: "Zero fiber, golden satin flesh, 19.5° Brix", badge: "Popular" },
      { name: "Ulavapadu Alphonso", detail: "Coastal saffron aroma, 21.0° Brix", badge: "Reserve" },
      { name: "Chinna Rasalu", detail: "Heirloom sipping nectar, 22.5° Brix", badge: "Juicy" },
      { name: "Suvarnarekha", detail: "Rosy blush, balanced sweet-tangy snap" },
      { name: "Anantapur Kesar", detail: "Sun-concentrated velvety pulp, 20.5° Brix" },
    ],
    highlightNote: "100% Carbide-Free • Direct from 3rd-Generation Andhra Orchards",
  },
  {
    id: "ripening",
    number: "02",
    title: "Paddy-Straw Ripening",
    subtitle: "How we ripen without a single drop of calcium carbide",
    items: [
      { name: "01. Tree Maturity Check", detail: "Picked only when natural dry-matter hits 85%+" },
      { name: "02. Gentle Washing", detail: "Sap-burn cleaned in cool orchard spring water" },
      { name: "03. Hay-Bed Curing", detail: "Layered in organic paddy straw for 72 hours" },
      { name: "04. Breathable Crates", detail: "Packed in ventilated corrugated mango boxes" },
    ],
    highlightNote: "Every box includes a Ripeness Card & Farm Batch QR Code.",
  },
  {
    id: "orchards",
    number: "03",
    title: "Andhra Terroir",
    subtitle: "Why Andhra Pradesh grows India's sweetest mangoes",
    items: [
      { name: "Nuzvid Belt", detail: "Alluvial Krishna basin soil for unmatched Rasalu" },
      { name: "Ulavapadu Coast", detail: "Sea-breeze mineral sands for aromatic Alphonsos" },
      { name: "Kurnool & Anantapur", detail: "40°C summer days build natural 20°+ Brix sugar" },
      { name: "3-Generation Care", detail: "No synthetic growth boosters or wax coatings" },
    ],
    highlightNote: "Dispatched within 12 hours of harvest sorting.",
  },
  {
    id: "recipes",
    number: "04",
    title: "Orchard Kitchen",
    subtitle: "Ways Andhra families enjoy every last drop",
    items: [
      { name: "Mamidi Tandra", detail: "Sun-dried Banganapalle mango leather sheets" },
      { name: "Rasalu Milkshake", detail: "Chilled Chinna Rasalu pulp with crushed cardamom" },
      { name: "Avakaya Heritage", detail: "Raw Totapuri & Jalna cut with Guntur chilli & mustard" },
      { name: "Chilled Mango Lassi", detail: "Ulavapadu Alphonso whisked with farm-fresh curd" },
    ],
    highlightNote: "Free recipe card tucked inside every 5 KG family crate!",
  },
];
