import { useEffect, useRef, useState } from "react";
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

  // Mobile: native horizontal scroll (swipe) — index follows the scroll position
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [mobileHeight, setMobileHeight] = useState<number | null>(null);

  // Reviews differ a lot in length — the track follows the height of the current card
  // instead of reserving space for the longest one.
  useEffect(() => {
    const card = mobileTrackRef.current?.children[mobileIndex]?.firstElementChild;
    if (!(card instanceof HTMLElement)) return;
    const observer = new ResizeObserver(() => {
      if (card.offsetHeight > 0) setMobileHeight(card.offsetHeight);
    });
    observer.observe(card);
    return () => observer.disconnect();
  }, [mobileIndex]);

  const handleMobileScroll = () => {
    const el = mobileTrackRef.current;
    if (!el || el.clientWidth === 0) return;
    setMobileIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  const scrollMobile = (i: number) => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const target = Math.min(Math.max(i, 0), reviews.length - 1);
    el.scrollTo({ left: target * el.clientWidth, behavior: "smooth" });
  };

  return (
    <section id="opinie" className="relative py-16 sm:py-24 px-4 bg-cream-dark overflow-hidden">
      {/* Background pizza decorations */}
      <img src="/images/cotto.png"       aria-hidden="true" className="pointer-events-none select-none absolute top-[6%] left-[2%] w-56 opacity-[0.07]" style={{ transform: "rotate(97deg)" }} />
      <img src="/images/margherieta.png" aria-hidden="true" className="pointer-events-none select-none absolute bottom-[8%] right-[20%] w-48 opacity-[0.06]" style={{ transform: "rotate(-44deg)" }} />
      <img src="/images/parma.png"       aria-hidden="true" className="pointer-events-none select-none absolute top-[45%] right-[5%] w-36 opacity-[0.05]" style={{ transform: "rotate(161deg)" }} />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="fade-up mb-8 sm:mb-12">
          <p className="text-accent text-sm font-semibold tracking-[0.3em] uppercase mb-4">
            Opinie gości
          </p>
          <h2 className="text-6xl sm:text-8xl lg:text-[9rem] font-black leading-none tracking-tight uppercase mb-6">
            <span className="text-dark">Co o nas</span>{' '}
            <span className="text-orange-brand">mówią</span>
          </h2>
          <p className="text-dark/50 text-base sm:text-lg font-semibold uppercase tracking-wide">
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

        {/* ── Mobile carousel (1 card, native swipe via scroll-snap) ─────── */}
        <div className="sm:hidden">
          <div
            ref={mobileTrackRef}
            onScroll={handleMobileScroll}
            className="flex items-start overflow-x-auto overflow-y-hidden snap-x snap-mandatory overscroll-x-contain -mx-4 py-2 transition-[height] duration-300 ease-out"
            style={{
              // +16px = the track's vertical padding (room for the card shadow)
              height: mobileHeight !== null ? mobileHeight + 16 : undefined,
            }}
          >
            {reviews.map((r) => (
              <div key={r.id} className="snap-center shrink-0 basis-full px-4">
                <ReviewCard review={r} />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 mt-4">
            <button
              onClick={() => scrollMobile(mobileIndex - 1)}
              disabled={mobileIndex === 0}
              aria-label="Poprzednia opinia"
              className="w-11 h-11 shrink-0 rounded-full bg-white shadow border border-dark/8 flex items-center justify-center text-dark/50 disabled:opacity-30"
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

            <div className="flex items-center justify-center gap-1.5" aria-hidden="true">
              {reviews.map((r, i) => (
                <span
                  key={r.id}
                  className={`rounded-full transition-all duration-300 ${
                    i === mobileIndex
                      ? "w-4 h-1.5 bg-orange-brand"
                      : "w-1.5 h-1.5 bg-dark/20"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => scrollMobile(mobileIndex + 1)}
              disabled={mobileIndex >= reviews.length - 1}
              aria-label="Następna opinia"
              className="w-11 h-11 shrink-0 rounded-full bg-white shadow border border-dark/8 flex items-center justify-center text-dark/50 disabled:opacity-30"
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
        </div>

        {/* Dot indicators (desktop: MAX+1 positions) */}
        <div className="hidden sm:flex justify-center gap-1.5 mt-6">
          {Array.from({ length: MAX + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Opinia ${i + 1}`}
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
