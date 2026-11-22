import type { RailGarment } from "@/components/ui/product-rail-gallery";

/** Edit names, prices and details here. Images live in /public/products. */
export const PRODUCTS: RailGarment[] = [
  {
    id: "floral-midi-cream",
    name: "Floral midi dress · Cream",
    kind: "coat",
    color: "#EFE6D2",
    tag: "349 DH",
    description: "Cream midi in a soft floral print, with puff sleeves, a square neckline, a tie front and a side slit.",
    details: ["Square neckline", "Puff sleeves", "Side slit"],
    image: "/products/floral-midi-cream.webp",
  },
  {
    id: "mesh-maxi-cocoa",
    name: "Mesh maxi dress · Cocoa",
    kind: "coat",
    color: "#5A2E24",
    tag: "399 DH",
    description: "Sheer cocoa mesh with a watercolour print, a ruched fitted bodice and a floaty tiered skirt.",
    details: ["Double-layer mesh", "Ruched bodice", "Long sleeves"],
    image: "/products/mesh-maxi-cocoa.webp",
  },
  {
    id: "bell-sleeve-maxi-black",
    name: "Bell-sleeve maxi dress · Black",
    kind: "coat",
    color: "#151515",
    tag: "379 DH",
    description: "Flowing black maxi with dramatic bell sleeves, a high neck and a gathered waist.",
    details: ["Bell sleeves", "High neck", "Gathered waist"],
    image: "/products/bell-sleeve-maxi-black.webp",
  },
];
