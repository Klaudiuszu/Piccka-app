import { packages } from "../../data/packages";
import { useReveal } from "../../hooks/useReveal";
import PackageCard from "../ui/PackageCard";

export default function Offer() {
  const headerRef = useReveal();
  const cardsRef = useReveal();

  return (
    <section id="oferta" className="relative py-16 sm:py-24 px-4 bg-cream overflow-hidden">
      {/* Background pizza decorations */}
      <img src="/images/parma.png"         aria-hidden="true" className="pointer-events-none select-none absolute top-[5%] right-[3%] w-60 opacity-[0.07]" style={{ transform: "rotate(78deg)" }} />
      <img src="/images/salamipicante.png" aria-hidden="true" className="pointer-events-none select-none absolute bottom-[10%] left-[22%] w-48 opacity-[0.06]" style={{ transform: "rotate(-53deg)" }} />
      <img src="/images/burrata.png"       aria-hidden="true" className="pointer-events-none select-none absolute top-[38%] right-[28%] w-36 opacity-[0.04]" style={{ transform: "rotate(140deg)" }} />

      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className="fade-up mb-10 sm:mb-16">
          <p className="text-accent text-sm font-semibold tracking-[0.3em] uppercase mb-4">
            Oferta 2026 / 2027
          </p>
          <h2 className="text-6xl sm:text-8xl lg:text-[9rem] font-black leading-none tracking-tight uppercase mb-6">
            <span className="text-dark">Nasze</span>{" "}
            <span className="text-orange-brand">Pakiety</span>
          </h2>
          <p className="text-dark/50 text-base sm:text-lg font-semibold uppercase tracking-wide">
            Wybierz dopasowany pakiet do liczby gości
          </p>
        </div>

        <div
          ref={cardsRef}
          className="fade-up-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-0 sm:mb-16 items-end"
        >
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  );
}
