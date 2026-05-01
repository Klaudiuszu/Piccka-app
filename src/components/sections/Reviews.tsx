import { useState } from "react";
import { useReveal } from "../../hooks/useReveal";
import { reviews } from "../../data/reviews";
import ReviewCard from "../ui/ReviewCard";

// Track has no explicit width → its width = the overflow container's width (block default).
// Cards use flex: 0 0 calc(100% / VISIBLE) → 100% = track width = container width ✓
// translateX(calc(-index * 100% / VISIBLE)) → 100% = track width = container → 1 step = 1 card ✓

const VISIBLE = 3;
const MAX = reviews.length - VISIBLE; // max index for desktop

export default function Reviews() {
  const headerRef = useReveal();
  const carouselRef = useReveal();

  const [index, setIndex] = useState(0);

  const nav = (dir: number) => setIndex((i) => Math.min(Math.max(i + dir, 0), MAX));
  const goTo = (i: number) => setIndex(i);

  return (
    <section id="opinie" className="relative py-24 px-4 bg-cream-dark">
      {/* Background pizza decorations */}
      <img src="/images/cotto.png"       aria-hidden="true" className="pointer-events-none select-none absolute top-[6%] left-[2%] w-56 opacity-[0.07]" style={{ transform: "rotate(97deg)" }} />
      <img src="/images/margherieta.png" aria-hidden="true" className="pointer-events-none select-none absolute bottom-[8%] right-[20%] w-48 opacity-[0.06]" style={{ transform: "rotate(-44deg)" }} />
      <img src="/images/parma.png"       aria-hidden="true" className="pointer-events-none select-none absolute top-[45%] right-[5%] w-36 opacity-[0.05]" style={{ transform: "rotate(161deg)" }} />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="fade-up mb-12">
          <p className="text-accent text-sm font-semibold tracking-[0.3em] uppercase mb-4">
            Opinie gości
          </p>
          <h2 className="text-6xl sm:text-8xl lg:text-[9rem] font-black leading-none tracking-tight uppercase mb-6">
            <span className="text-dark">Co o nas</span>{' '}
            <span className="text-orange-brand">mówią</span>
          </h2>
          <p className="text-dark/50 text-lg font-semibold uppercase tracking-wide">
            Zaufało nam już wiele par i firm
          </p>
        </div>

        {/* ── Desktop carousel (3 cards) ─────────────────────────────────── */}
        <div ref={carouselRef} className="fade-up hidden sm:block relative">
          {/* mx-10 keeps cards away from the arrow buttons */}
          <div className="overflow-hidden mx-10">
            <div
              className="flex"
              style={{
                // 100% = track width = container width (no explicit width set on track)
                // → each step = exactly 1 card width
                transform: `translateX(calc(-${index} * 100% / ${VISIBLE}))`,
                transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              {reviews.map((r) => (
                <div
                  key={r.id}
                  style={{
                    flex: `0 0 calc(100% / ${VISIBLE})`,
                    padding: "0 12px",
                  }}
                >
                  <ReviewCard review={r} />
                </div>
              ))}
            </div>
          </div>

          {/* Arrows */}
          <button
            onClick={() => nav(-1)}
            disabled={index === 0}
            aria-label="Poprzednia opinia"
            className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md border border-dark/8 flex items-center justify-center text-dark/50 hover:text-orange-brand hover:border-orange-brand/30 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M10 3L5 8l5 5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            onClick={() => nav(1)}
            disabled={index >= MAX}
            aria-label="Następna opinia"
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md border border-dark/8 flex items-center justify-center text-dark/50 hover:text-orange-brand hover:border-orange-brand/30 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M6 3l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* ── Mobile carousel (1 card) ───────────────────────────────────── */}
        <div className="sm:hidden relative">
          <div className="overflow-hidden">
            <div
              className="flex"
              style={{
                transform: `translateX(calc(-${index} * 100%))`,
                transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              {reviews.map((r) => (
                <div key={r.id} style={{ flex: "0 0 100%", padding: "0 4px" }}>
                  <ReviewCard review={r} />
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-3 mt-4">
            <button
              onClick={() => nav(-1)}
              disabled={index === 0}
              className="w-9 h-9 rounded-full bg-white shadow border border-dark/8 flex items-center justify-center text-dark/50 hover:text-orange-brand disabled:opacity-30"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path
                  d="M10 3L5 8l5 5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              onClick={() => nav(1)}
              disabled={index >= reviews.length - 1}
              className="w-9 h-9 rounded-full bg-white shadow border border-dark/8 flex items-center justify-center text-dark/50 hover:text-orange-brand disabled:opacity-30"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path
                  d="M6 3l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Dot indicators (desktop: MAX+1 positions) */}
        <div className="flex justify-center gap-1.5 mt-6">
          {Array.from({ length: MAX + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`rounded-full transition-all duration-300 ${
                i === index
                  ? "w-5 h-1.5 bg-orange-brand"
                  : "w-1.5 h-1.5 bg-dark/20 hover:bg-dark/40"
              }`}
            />
          ))}
        </div>

        {/* Weselezklasa link */}
        <div className="text-center mt-10">
          <p className="text-dark-soft/50 text-sm mb-4">
            Znajdziesz nas też na portalu Wesele z Klasą
          </p>
          <a
            href="https://www.weselezklasa.pl/ogloszenia-weselne/piccka-mobilna-pizzeria,59826/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white border border-orange-brand/20 rounded-full px-6 py-3 text-sm text-orange-brand font-semibold shadow-sm hover:shadow-md hover:border-orange-brand/50 transition-all duration-200"
          >
            ⭐ Piccka — mobilna pizzeria na wesele
          </a>
        </div>
      </div>
    </section>
  );
}
