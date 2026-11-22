"use client";

import ClothingRailHero from "@/components/ui/product-rail-gallery";
import { PRODUCTS } from "@/lib/products";
import { useLenis } from "./smooth-scroll";

export function Hero() {
  const lenis = useLenis();
  return (
    <ClothingRailHero
      items={PRODUCTS}
      hanger="wood"
      autoplay
      eyebrow="New in · Three dresses on the rail"
      heading="Dresses made for golden hour."
      caption="Brush along the rail, slide a hanger, tap a dress to take a closer look."
      className="py-10 sm:py-16"
      // Pause smooth scrolling while the detail view is open so the wheel doesn't move the page behind it.
      onOpenChange={(index) => (index === null ? lenis?.start() : lenis?.stop())}
      action={
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="#shop"
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm shadow-primary/30 outline-none transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
          >
            Shop dresses
          </a>
          <a
            href="#story"
            className="rounded-full border border-border px-5 py-2.5 text-sm font-medium outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
          >
            Our story
          </a>
        </div>
      }
    />
  );
}
