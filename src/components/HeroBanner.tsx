import { ArrowRight } from "lucide-react";

const HeroBanner = () => {
  return (
    <section className="relative overflow-hidden" style={{ background: "var(--hero-gradient)" }}>
      <div className="container mx-auto flex flex-col items-center gap-6 px-4 py-16 text-center md:py-24">
        <span className="animate-fade-in inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-accent-foreground">
          🔥 Soldes d'été — Jusqu'à -40%
        </span>
        <h1 className="animate-fade-in max-w-2xl text-4xl font-bold leading-tight tracking-tight md:text-6xl" style={{ animationDelay: "0.1s", animationFillMode: "both" }}>
          Découvrez notre collection <span className="text-primary">exclusive</span>
        </h1>
        <p className="animate-fade-in max-w-lg text-muted-foreground md:text-lg" style={{ animationDelay: "0.2s", animationFillMode: "both" }}>
          Des produits premium sélectionnés avec soin pour un style de vie moderne et raffiné.
        </p>
        <a
          href="#products"
          className="animate-fade-in group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
          style={{ animationDelay: "0.3s", animationFillMode: "both" }}
        >
          Explorer les produits
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
};

export default HeroBanner;
