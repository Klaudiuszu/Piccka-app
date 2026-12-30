import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { company } from "../../data/company";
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

const SPARKLE_PATH =
  "M10 1 L11.2 8.8 L19 10 L11.2 11.2 L10 19 L8.8 11.2 L1 10 L8.8 8.8 Z";

export default function Contact() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.contact.status);

  // Separate components so the form mounts fresh (and re-runs its reveal
  // animation) when the user comes back from the success screen.
  return status === "success" ? (
    <ContactSuccess onReset={() => dispatch(resetForm())} />
  ) : (
    <ContactForm />
  );
}

function ContactSuccess({ onReset }: { onReset: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);

  // The form is much taller than this screen (especially on phones), so
  // without this the user would be left looking at the footer.
  useEffect(() => {
    sectionRef.current?.scrollIntoView({ block: "start" });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="kontakt"
      className="relative bg-dark-section overflow-hidden md:scroll-mt-20"
    >
      {/* Background pizza decorations */}
      <img
        src="/images/margherieta.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-12 -right-10 w-52 lg:w-64 opacity-[0.10]"
        style={{ transform: "rotate(143deg)" }}
      />
      <img
        src="/images/salamipicante.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-14 -left-10 w-48 lg:w-60 opacity-[0.10]"
        style={{ transform: "rotate(52deg)" }}
      />
      <img
        src="/images/parma.png"
        alt=""
        aria-hidden="true"
        className="hidden lg:block pointer-events-none select-none absolute bottom-[6%] right-[30%] w-36 opacity-[0.06]"
        style={{ transform: "rotate(-34deg)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center lg:min-h-175">
        {/* Mascot on a cream "plate" */}
        <div className="flex items-center justify-center pt-16 lg:py-16 px-8 lg:px-12">
          <div className="success-pop relative w-52 sm:w-64 lg:w-96 aspect-square">
            <div className="absolute inset-0 rounded-full bg-cream shadow-2xl" />
            <div className="absolute inset-3 lg:inset-5 rounded-full border-2 border-dashed border-accent/40" />
            <img
              src="/images/OnlyLogo.png"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 m-auto h-[72%] w-auto"
              style={{ transform: "rotate(-6deg)" }}
            />
            <svg
              className="success-twinkle absolute -top-2 right-2 lg:right-6 w-6 lg:w-9 text-accent"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d={SPARKLE_PATH} />
            </svg>
            <svg
              className="success-twinkle absolute top-[38%] -left-6 lg:-left-10 w-4 lg:w-6 text-orange-light"
              style={{ animationDelay: "0.8s" }}
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d={SPARKLE_PATH} />
            </svg>
            <svg
              className="success-twinkle absolute bottom-3 -right-4 lg:-right-8 w-5 lg:w-7 text-accent"
              style={{ animationDelay: "1.6s" }}
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d={SPARKLE_PATH} />
            </svg>
          </div>
        </div>

        <div
          role="status"
          className="success-rise pt-10 pb-16 lg:py-16 px-8 lg:px-14 text-center lg:text-left"
        >
          <p className="text-orange-light text-xs font-semibold tracking-[0.3em] uppercase mb-4">
            Wiadomość wysłana
          </p>
          <h2 className="text-[2rem] sm:text-5xl lg:text-[clamp(2.25rem,3.8vw,3.5rem)] font-black uppercase leading-none tracking-tight text-white mb-6">
            Dziękujemy
            <br />
            <span className="text-accent">za wiadomość!</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed max-w-md mx-auto lg:mx-0 mb-8">
            Mamy Twoje zapytanie. Sprawdzimy, czy termin jest wolny,
            i{"\u00A0"}odezwiemy się z{"\u00A0"}ofertą tak szybko, jak się da.
          </p>
          <button
            type="button"
            onClick={onReset}
            className="w-full sm:w-auto px-6 sm:px-10 py-4 bg-accent hover:bg-orange-light text-white font-black text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase rounded-full transition-colors"
          >
            Wyślij kolejne zapytanie
          </button>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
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

  return (
    <section id="kontakt" className="relative bg-dark-section">
<div ref={sectionRef} className="fade-up relative z-30 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-175">
          <div className="relative flex items-center justify-center pt-10 pb-2 lg:py-4 px-8 lg:px-12">
            <div
              ref={photoRef}
              className="relative w-full max-w-60 sm:max-w-sm lg:max-w-md lg:-my-28"
              style={{ transform: "rotate(-4deg) translateY(12px)", zIndex: 10 }}
            >
              <div
                className={`reveal-overlay reveal-overlay-dark shadow-2xl xl:w-[120%] ${revealed ? " is-revealed" : ""}`}
              >
                <img
                  src="/images/pizzaE.jpg"
                  alt="Piccka — mobilna pizzeria"
                  loading="lazy"
                  className="w-full h-auto object-cover block"
                  style={{ aspectRatio: "0.75" }}
                />
              </div>
            </div>
          </div>
          <div className="pt-10 pb-14 sm:py-16 px-5 sm:px-8 lg:px-14 flex flex-col justify-center">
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
                  <label htmlFor="contact-name" className="block text-white/50 text-[10px] uppercase tracking-widest mb-1.5">
                    Imię i nazwisko *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={fields.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Jan Kowalski"
                    className="w-full bg-white/10 border border-white/15 focus:border-accent text-white placeholder-white/25 rounded-xl px-4 py-3 text-base sm:text-sm outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-white/50 text-[10px] uppercase tracking-widest mb-1.5">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    value={fields.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="jan@example.com"
                    className="w-full bg-white/10 border border-white/15 focus:border-accent text-white placeholder-white/25 rounded-xl px-4 py-3 text-base sm:text-sm outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-location" className="block text-white/50 text-[10px] uppercase tracking-widest mb-1.5">
                    Lokalizacja
                  </label>
                  <input
                    id="contact-location"
                    type="text"
                    value={fields.location}
                    onChange={(e) => handleChange("location", e.target.value)}
                    placeholder="Miejscowość / adres eventu"
                    className="w-full bg-white/10 border border-white/15 focus:border-accent text-white placeholder-white/25 rounded-xl px-4 py-3 text-base sm:text-sm outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-guests" className="block text-white/50 text-[10px] uppercase tracking-widest mb-1.5">
                    Liczba gości
                  </label>
                  <input
                    id="contact-guests"
                    type="number"
                    min={0}
                    inputMode="numeric"
                    value={fields.guestCount}
                    onChange={(e) =>
                      handleChange("guestCount", e.target.value)
                    }
                    placeholder="np. 50"
                    className="w-full bg-white/10 border border-white/15 focus:border-accent text-white placeholder-white/25 rounded-xl px-4 py-3 text-base sm:text-sm outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-event-type" className="block text-white/50 text-[10px] uppercase tracking-widest mb-1.5">
                  Rodzaj eventu *
                </label>
                <div className="relative">
                  <select
                    id="contact-event-type"
                    required
                    value={fields.eventType}
                    onChange={(e) => handleChange("eventType", e.target.value)}
                    className="w-full bg-white/10 border border-white/15 focus:border-accent text-white rounded-xl px-4 py-3 text-base sm:text-sm outline-none transition-colors appearance-none cursor-pointer pr-10"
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

              <div>
                <label htmlFor="contact-message" className="block text-white/50 text-[10px] uppercase tracking-widest mb-1.5">
                  Wiadomość *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={fields.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Napisz o swojej imprezie — data, dodatkowe szczegóły..."
                  className="w-full bg-white/10 border border-white/15 focus:border-accent text-white placeholder-white/25 rounded-xl px-4 py-3 text-base sm:text-sm outline-none transition-colors resize-none"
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

              {/* RODO art. 13 — information given at the moment the data is collected */}
              <p className="text-white/40 text-[11px] leading-relaxed text-center">
                Administratorem danych jest {company.legalName || "Piccka"}.
                Dane z formularza wykorzystamy wyłącznie do odpowiedzi na
                Twoje zapytanie i przygotowania oferty. Więcej w{" "}
                <Link
                  to="/polityka-prywatnosci"
                  className="text-white/70 underline underline-offset-2 hover:text-white"
                >
                  polityce prywatności
                </Link>
                .
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
