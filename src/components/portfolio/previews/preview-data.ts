export interface SampleClient {
  readonly name: string;
  readonly category: string;
  readonly cases: readonly { readonly title: string; readonly status: string }[];
}

export const SAMPLE_CLIENTS: readonly SampleClient[] = [
  {
    name: "Al Amal Industrial Group",
    category: "Legal services",
    cases: [
      { title: "Supply agreement review", status: "Under review" },
      { title: "Delivery dispute", status: "In court" },
    ],
  },
  {
    name: "Apex Logistics Ltd",
    category: "Transport",
    cases: [{ title: "Carrier contract review", status: "Under review" }],
  },
  {
    name: "Nile Tech Solutions",
    category: "Technology",
    cases: [{ title: "License renewal", status: "Under review" }],
  },
  {
    name: "Khedive Heritage Corp",
    category: "Property",
    cases: [
      { title: "Lease review", status: "Under review" },
      { title: "Ownership dispute", status: "In court" },
    ],
  },
  {
    name: "Alia Trading",
    category: "Retail",
    cases: [{ title: "Supplier agreement", status: "Under review" }],
  },
] as const;

export interface SampleProduct {
  readonly name: string;
  readonly image: string;
}

export const SAMPLE_PRODUCTS: readonly SampleProduct[] = [
  {
    name: "Printed scarf",
    image: "/images/projects/freshcart/printed-scarf.webp",
  },
  {
    name: "Classic shirt",
    image: "/images/projects/freshcart/classic-shirt.webp",
  },
  {
    name: "Cotton hoodie",
    image: "/images/projects/freshcart/cotton-hoodie.webp",
  },
] as const;

export interface SamplePlanet {
  readonly name: string;
  readonly au: string;
  readonly xPercent: string;
}

export const SAMPLE_PLANETS: readonly SamplePlanet[] = [
  { name: "Uranus", au: "19.22", xPercent: "25.96%" },
  { name: "Neptune", au: "30.05", xPercent: "35.78%" },
  { name: "Jupiter", au: "5.20", xPercent: "45.5%" },
  { name: "Mars", au: "1.52", xPercent: "55.3%" },
  { name: "Mercury", au: "0.39", xPercent: "65.1%" },
  { name: "Saturn", au: "9.58", xPercent: "74.9%" },
  { name: "Earth", au: "1.00", xPercent: "84.6%" },
  { name: "Venus", au: "0.72", xPercent: "94.3%" },
] as const;

export interface SampleMeal {
  readonly name: string;
  readonly cuisine: string;
  readonly fx: string;
  readonly fy: string;
}

export const SAMPLE_MEALS: readonly SampleMeal[] = [
  { name: "Chicken Handi", cuisine: "India", fx: "30.33%", fy: "50.16%" },
  { name: "Chicken Mandi", cuisine: "India", fx: "52.39%", fy: "50.16%" },
  { name: "Sticky Chicken", cuisine: "Australia", fx: "74.45%", fy: "50.16%" },
  { name: "Chicken Congee", cuisine: "China", fx: "96.51%", fy: "50.16%" },
  { name: "Chicken Karaage", cuisine: "Japan", fx: "30.33%", fy: "77.16%" },
  { name: "Chicken Marengo", cuisine: "France", fx: "52.39%", fy: "77.16%" },
] as const;

export const MEAL_FILTERS = [
  "All",
  "India",
  "Australia",
  "China",
  "Japan",
  "France",
] as const;
