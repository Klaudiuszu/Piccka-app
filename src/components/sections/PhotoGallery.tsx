import { useEffect, useRef, useState } from "react";
import { useReveal } from "../../hooks/useReveal";
const photos = [
  {
    src: "/images/pizzaA.jpg",
    alt: "Piccka — pizza na wesele",
    widthClass: "sm:w-[20%]",
    alignClass: "sm:self-end",
  },
  {
    src: "/images/pizzaB.jpg",
    alt: "Piccka — pizza neapolitańska",
    widthClass: "sm:w-[30%]",
    alignClass: "sm:self-center",
  },
  {
    src: "/images/pizzaC.jpg",
    alt: "Piccka — event firmowy",
    widthClass: "sm:w-[20%]",
    alignClass: "sm:self-start",
  },
  {
    src: "/images/pizzaD.webp",
    alt: "Piccka — mobilna pizzeria",
    widthClass: "sm:w-[30%]",
    alignClass: "sm:self-center",
  },
];

export default function PhotoGallery() {
  const headerRef = useReveal();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [revealedIndexes, setRevealedIndexes] = useState<Set<number>>(
    new Set(),
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          photos.forEach((_, i) => {
            const delay = (photos.length - 1 - i) * 180;
            setTimeout(() => {
              setRevealedIndexes((prev) => new Set([...prev, i]));
            }, delay);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="o-nas" className="relative py-16 sm:py-20 bg-cream-dark overflow-hidden">
      {/* Background pizza decorations */}
      <img src="/images/margherieta.png" aria-hidden="true" className="pointer-events-none select-none absolute top-[8%] left-[6%] w-52 opacity-[0.07]" style={{ transform: "rotate(-37deg)" }} />
      <img src="/images/cheese.png"      aria-hidden="true" className="pointer-events-none select-none absolute bottom-[12%] right-[4%] w-44 opacity-[0.06]" style={{ transform: "rotate(63deg)" }} />
      <img src="/images/cotto.png"       aria-hidden="true" className="pointer-events-none select-none absolute top-[55%] left-[18%] w-32 opacity-[0.05]" style={{ transform: "rotate(-112deg)" }} />

      <div className="max-w-7xl mx-auto px-4">
        <div ref={headerRef} className="fade-up text-center mb-10 sm:mb-16">
          <h2 className="text-[15.5vw] sm:text-8xl lg:text-[10rem] font-black text-orange-dark leading-none tracking-tight uppercase">
            Kim jesteśmy?
          </h2>
          <p className="text-orange-dark text-primary-700 font-bold uppercase sm:text-lg max-w-2xl mx-auto mt-6 leading-tight">
            Jesteśmy mobilną pizzerią neapolitańską, która powstała z pasji do
            autentycznej włoskiej pizzy. Oferujemy wyjątkowe doświadczenie
            kulinarne na weselach, eventach firmowych i innych uroczystościach,
            dostarczając smak Włoch prosto do Twojej imprezy.
          </p>
        </div>
      </div>
      <div
        ref={sectionRef}
        className="grid grid-cols-2 gap-2 px-2 sm:px-0 sm:flex sm:items-stretch sm:gap-4 lg:gap-6 sm:h-140 lg:h-170 overflow-hidden"
      >
        {photos.map((photo, index) => (
          <div
            key={photo.src}
            className={`${photo.widthClass} ${photo.alignClass} aspect-3/4 sm:aspect-auto sm:shrink-0 sm:h-full`}
          >
            <div
              className={`w-full h-full reveal-overlay overflow-hidden${revealedIndexes.has(index) ? " is-revealed" : ""}`}
              style={{ transitionDelay: `0ms` }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="block w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-110"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
