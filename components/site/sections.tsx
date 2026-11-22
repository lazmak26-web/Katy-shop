import { Droplets, Flower2, Hand, Heart, MapPin, RefreshCw, Sparkles, Wallet, Wind } from "lucide-react";
import { Newsletter } from "./newsletter";

export function Perks() {
  // Placeholder policies: change them to the shop's real ones.
  const perks = [
    { icon: MapPin, title: "Delivery across Morocco", body: "To your door, wherever you are." },
    { icon: Wallet, title: "Pay on delivery", body: "Pay when your dress arrives." },
    { icon: RefreshCw, title: "Easy exchanges", body: "Wrong size? We swap it." },
  ];
  return (
    <section aria-label="Why shop with us" className="border-y border-border bg-secondary/70">
      <ul className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6">
        {perks.map(({ icon: Icon, title, body }) => (
          <li key={title} data-reveal className="flex items-center gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-background text-primary shadow-sm shadow-primary/10">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-medium">{title}</p>
              <p className="text-sm text-muted-foreground">{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Story() {
  const stats = [
    { value: 3, suffix: "", label: "dresses in this drop" },
    { value: 3, suffix: "", label: "moods: day, night, anything" },
    { value: 1, suffix: "", label: "rail, picked with love" },
  ];
  return (
    <section id="story" aria-labelledby="story-heading" className="relative scroll-mt-20 overflow-hidden bg-foreground py-20 text-background sm:py-28">
      <Flower2 aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-72 rotate-12 text-primary/20" strokeWidth={0.6} />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-background/60">
            <Heart className="size-3.5 fill-current text-primary" aria-hidden="true" /> Our story
          </p>
          <h2 id="story-heading" data-split className="mt-3 font-serif text-4xl italic leading-tight tracking-tight sm:text-6xl">
            Made for girls who dress for themselves.
          </h2>
        </div>
        <div className="space-y-6 text-base leading-relaxed text-background/75">
          <p data-reveal>
            Katy Shop started with one rail and a simple idea: pretty dresses that feel as good as they look. Each piece is
            picked by hand, tried on, and only hung on the rail if we would wear it ourselves.
          </p>
          <p data-reveal>
            We keep the collection small on purpose. A few dresses at a time, chosen for the moments you actually live:
            brunch with the girls, a dinner out, a wedding, or just a good day.
          </p>
          <dl data-reveal className="grid grid-cols-3 gap-4 border-t border-background/15 pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd data-count={s.value} data-suffix={s.suffix} className="font-serif text-5xl italic tabular-nums text-primary sm:text-6xl">
                  {s.value}
                  {s.suffix}
                </dd>
                <dd className="mt-1 text-sm text-background/60">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Care() {
  const steps = [
    { icon: Droplets, title: "Wash cold", body: "30°C on a gentle cycle, inside out, so prints and colours stay soft and bright." },
    { icon: Hand, title: "Hand wash mesh", body: "Sheer and mesh dresses last longer washed by hand in cool water." },
    { icon: Wind, title: "Hang to dry", body: "Skip the dryer. Hang your dress on a hanger and let it fall back into shape." },
    { icon: Sparkles, title: "Steam, don't iron", body: "A quick steam takes out creases without flattening the drape." },
  ];
  return (
    <section id="care" aria-labelledby="care-heading" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-xl">
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            <Heart className="size-3.5 fill-current text-primary" aria-hidden="true" /> Care guide
          </p>
          <h2 id="care-heading" data-split className="mt-3 font-serif text-4xl italic leading-tight tracking-tight sm:text-5xl">
            Love your dress, and it loves you back.
          </h2>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, body }) => (
            <li
              key={title}
              data-reveal
              className="rounded-[1.75rem] border border-border bg-card p-6 text-card-foreground transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10 sm:p-8 motion-reduce:transition-none"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-medium">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function NewsletterSection() {
  return (
    <section id="newsletter" aria-labelledby="newsletter-heading" className="scroll-mt-20 px-4 pb-20 sm:px-6 sm:pb-28">
      <div data-reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-secondary via-accent to-secondary px-6 py-14 sm:px-12 sm:py-16">
        <Heart aria-hidden="true" className="pointer-events-none absolute -bottom-10 -left-8 size-48 -rotate-12 fill-primary/10 text-primary/20" strokeWidth={0.8} />
        <div className="relative grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 id="newsletter-heading" data-split className="font-serif text-4xl italic leading-tight tracking-tight sm:text-5xl">
              Be the first to see new dresses.
            </h2>
            <p className="mt-3 text-muted-foreground">One little email when the rail changes. No spam, promise.</p>
          </div>
          <Newsletter />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const cols = [
    { title: "Shop", links: ["New in", "Dresses", "Gift card"] },
    { title: "Help", links: ["Delivery", "Exchanges", "Size guide", "Contact"] },
    { title: "Katy Shop", links: ["Our story", "Instagram", "WhatsApp"] },
  ];
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div>
          <p className="font-script text-4xl text-primary">Katy Shop</p>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">Pretty dresses, hung a few at a time.</p>
        </div>
        {cols.map((col) => (
          <nav key={col.title} aria-label={col.title} data-reveal>
            <p className="text-sm font-medium">{col.title}</p>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#top" className="text-sm text-muted-foreground transition-colors hover:text-primary">{l}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <p className="mx-auto flex max-w-7xl items-center gap-1.5 px-4 py-6 text-xs text-muted-foreground sm:px-6">
          © {new Date().getFullYear()} Katy Shop. Made with <Heart className="size-3 fill-primary text-primary" aria-label="love" />
        </p>
      </div>
    </footer>
  );
}

const MARQUEE_WORDS = ["Katy Shop", "New dresses", "Floral midi", "Mesh maxi", "Bell sleeves", "Pay on delivery", "Golden hour"];

/** Endless ticker; GSAP speeds it up with scroll velocity (see page-motion.tsx). */
export function Marquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {MARQUEE_WORDS.map((w) => (
        <li key={w} className="flex items-center gap-8 pr-8 font-serif text-4xl italic tracking-tight sm:text-6xl">
          {w}
          <Heart className="size-5 shrink-0 fill-primary/80 text-primary sm:size-7" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Highlights" className="overflow-hidden border-b border-border bg-background py-8 sm:py-10">
      <div data-marquee className="flex w-max will-change-transform">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
