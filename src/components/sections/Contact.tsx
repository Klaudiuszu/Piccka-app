import { useEffect, useRef, useState } from "react";
import { useReveal } from "../../hooks/useReveal";
import {
  resetForm,
  submitContact,
  updateField,
} from "../../features/contact/contactSlice";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import type { ContactFormData } from "../../types";

const eventTypes = [
  "Wesele",
  "Event firmowy",
  "Urodziny / Komunia",
  "Impreza plenerowa",
  "Inne",
];

export default function Contact() {
  const dispatch = useAppDispatch();
  const { fields, status } = useAppSelector((state) => state.contact);

  const sectionRef = useReveal(0.08);
  const photoRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    if (photoRef.current) observer.observe(photoRef.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (field: keyof ContactFormData, value: string) =>
    dispatch(updateField({ field, value }));

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    dispatch(submitContact(fields));
  };

  if (status === "success") {
    return (
      <section
        id="kontakt"
        className="relative py-32 px-4 bg-dark-section overflow-hidden"
      >
        <div className="max-w-xl mx-auto text-center relative z-10">
          <div className="text-6xl mb-6">🍕</div>
          <h2 className="text-3xl font-black text-white mb-4">
            Dziękujemy za wiadomość!
          </h2>
          <p className="text-white/60 text-lg mb-8">
            Odezwiemy się najszybciej jak to możliwe.
          </p>
          <button
            onClick={() => dispatch(resetForm())}
            className="px-8 py-3 bg-accent hover:bg-orange-light text-white font-bold rounded-full transition-colors"
          >
            Wyślij kolejne zapytanie
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="kontakt" className="relative bg-dark-section">
<div ref={sectionRef} className="fade-up relative z-30 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-175">
          <div className="relative flex items-center justify-center py-4 px-8 lg:px-12">
            <div
              ref={photoRef}
              className="relative w-full max-w-sm lg:max-w-md lg:-my-28"
              style={{ transform: "rotate(-4deg) translateY(12px)", zIndex: 10 }}
            >
              <div
                className={`reveal-overlay reveal-overlay-dark shadow-2xl xl:w-[120%] ${revealed ? " is-revealed" : ""}`}
              >
                <img
                  src="/images/pizzaE.jpg"
                  alt="Piccka — mobilna pizzeria"
                  className="w-full h-auto object-cover block"
                  style={{ aspectRatio: "0.75" }}
                />
              </div>
            </div>
          </div>
          <div className="py-16 px-8 lg:px-14 flex flex-col justify-cente">
            <p className="text-orange-light text-xs font-semibold tracking-[0.3em] uppercase mb-3">
              Kontakt
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3 leading-tight">
              Zarezerwuj nas
              <br />
              <span className="text-orange-light">na swój event</span>
            </h2>
            <p className="text-white/50 mb-8 text-sm leading-relaxed">
              Napisz do nas, a wrócimy do Ciebie z potwierdzeniem dostępności i
              szczegółami oferty.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/50 text-[10px] uppercase tracking-widest mb-1.5">
                    Imię i nazwisko *
                  </label>
                  <input
                    type="text"
                    required
                    value={fields.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Jan Kowalski"
                    className="w-full bg-white/10 border border-white/15 focus:border-accent text-white placeholder-white/25 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-white/50 text-[10px] uppercase tracking-widest mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={fields.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="jan@example.com"
                    className="w-full bg-white/10 border border-white/15 focus:border-accent text-white placeholder-white/25 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/50 text-[10px] uppercase tracking-widest mb-1.5">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    value={fields.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="+48 000 000 000"
                    className="w-full bg-white/10 border border-white/15 focus:border-accent text-white placeholder-white/25 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-white/50 text-[10px] uppercase tracking-widest mb-1.5">
                    Rodzaj eventu *
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={fields.eventType}
                      onChange={(e) =>
                        handleChange("eventType", e.target.value)
                      }
                      className="w-full bg-white/10 border border-white/15 focus:border-accent text-white rounded-xl px-4 py-3 text-sm outline-none transition-colors appearance-none cursor-pointer pr-10"
                    >
                      <option
                        value=""
                        disabled
                        style={{ backgroundColor: "#173317" }}
                      >
                        Wybierz...
                      </option>
                      {eventTypes.map((t) => (
                        <option
                          key={t}
                          value={t}
                          style={{ backgroundColor: "#173317" }}
                        >
                          {t}
                        </option>
                      ))}
                    </select>
                    {/* Custom dropdown arrow */}
                    <svg
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-white/50 text-[10px] uppercase tracking-widest mb-1.5">
                  Wiadomość *
                </label>
                <textarea
                  required
                  rows={4}
                  value={fields.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Napisz o swojej imprezie — data, miejscowość, przewidywana liczba gości..."
                  className="w-full bg-white/10 border border-white/15 focus:border-accent text-white placeholder-white/25 rounded-xl px-4 py-3 text-sm outline-none transition-colors resize-none"
                />
              </div>

              {status === "error" && (
                <p className="text-red-400 text-xs text-center">
                  Coś poszło nie tak. Napisz na piccka.kontakt@gmail.com
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-4 bg-accent hover:bg-orange-light disabled:opacity-60 text-white font-black text-sm tracking-[0.2em] uppercase rounded-full transition-colors"
              >
                {status === "loading" ? "Wysyłanie..." : "Wyślij zapytanie"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
