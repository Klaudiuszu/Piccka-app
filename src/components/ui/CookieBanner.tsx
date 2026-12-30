import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { OPEN_COOKIE_SETTINGS_EVENT } from "../../constants/events";
import { INSTAGRAM_URL } from "../../constants/links";
import InstagramIcon from "./InstagramIcon";

const STORAGE_KEY = "piccka_cookie_consent";

type Prefs = {
  functional: boolean;
  analytics: boolean;
};

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      role="switch"
      aria-checked={checked}
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 ${
        checked ? "bg-orange-brand" : "bg-dark/15"
      }`}
    >
      <span
        className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform duration-200 ${
          checked ? "translate-x-[18px]" : "translate-x-[2px]"
        }`}
      />
    </button>
  );
}

export default function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [hasConsent, setHasConsent] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>({ functional: false, analytics: false });

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setHasConsent(true);
      setPrefs(JSON.parse(stored));
    } else {
      setOpen(true);
    }
  }, []);

  // On phones the floating buttons are hidden — the footer link opens the settings instead
  useEffect(() => {
    const openSettings = () => setOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
  }, []);

  const save = (p: Prefs) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    setPrefs(p);
    setHasConsent(true);
    setOpen(false);
  };

  const toggle = (key: keyof Prefs) =>
    setPrefs((p) => ({ ...p, [key]: !p[key] }));

  return (
    <>
      {/* Floating cookie button — bottom left (tablet/desktop only; phones use the footer links) */}
      {hasConsent && !open && (
        <div className="hidden sm:flex fixed bottom-6 left-6 z-50 flex-col items-center gap-2">
          {/* Instagram link */}
          <div className="group relative">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Piccka"
              className="w-11 h-11 rounded-full bg-cream border border-orange-brand/30 flex items-center justify-center shadow-md hover:border-orange-brand hover:scale-105 transition-all duration-200"
            >
              <InstagramIcon className="w-5 h-5 text-orange-dark" />
            </a>
            <span className="pointer-events-none absolute bottom-0 left-13 whitespace-nowrap bg-dark text-cream text-[10px] font-semibold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-md">
              Instagram
            </span>
          </div>

          {/* Cookie settings button */}
          <div className="group relative">
            <button
              onClick={() => setOpen(true)}
              aria-label="Preferencje cookies"
              className="w-11 h-11 rounded-full bg-cream border border-orange-brand/30 flex items-center justify-center shadow-md hover:border-orange-brand hover:scale-105 transition-all duration-200"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-orange-dark">
                <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="8.5" cy="9" r="1.5" fill="currentColor" />
                <circle cx="15" cy="8.5" r="1" fill="currentColor" />
                <circle cx="14.5" cy="15" r="1.5" fill="currentColor" />
                <circle cx="9" cy="14.5" r="1" fill="currentColor" />
                <circle cx="12" cy="11.5" r="0.8" fill="currentColor" />
              </svg>
            </button>
            <span className="pointer-events-none absolute bottom-0 left-13 whitespace-nowrap bg-dark text-cream text-[10px] font-semibold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-md">
              Preferencje cookies
            </span>
          </div>

          {/* Privacy policy icon */}
          <div className="group relative">
            <Link
              to="/polityka-prywatnosci"
              aria-label="Polityka prywatności"
              className="w-11 h-11 rounded-full bg-cream border border-orange-brand/30 flex items-center justify-center shadow-md hover:border-orange-brand hover:scale-105 transition-all duration-200"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-orange-dark">
                <path d="M12 2L4 6v6c0 5 3.5 9.3 8 10.5C16.5 21.3 20 17 20 12V6l-8-4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <span className="pointer-events-none absolute bottom-0 left-13 whitespace-nowrap bg-dark text-cream text-[10px] font-semibold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-md">
              Polityka prywatności
            </span>
          </div>
        </div>
      )}

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-end sm:justify-start p-4 sm:p-6">
          {/* Backdrop — no blur for performance */}
          <div
            className="absolute inset-0 bg-dark/30"
            onClick={() => hasConsent && setOpen(false)}
          />

          <div className="relative w-full sm:max-w-md max-h-[calc(100dvh-2rem)] flex flex-col bg-cream border border-dark/8 rounded-2xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="shrink-0 px-6 pt-6 pb-4 border-b border-dark/8">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-dark font-black text-base tracking-tight">
                  Ustawienia prywatności
                </h2>
                {hasConsent && (
                  <button
                    onClick={() => setOpen(false)}
                    aria-label="Zamknij"
                    className="w-9 h-9 -mr-2 rounded-full flex items-center justify-center text-dark/30 hover:text-dark/70 transition-colors"
                  >
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                      <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                )}
              </div>
              <p className="text-dark/45 text-xs leading-relaxed">
                W Twojej przeglądarce zapisujemy wyłącznie informację
                o wybranych tu ustawieniach. Opcjonalne kategorie włączamy
                tylko za Twoją zgodą — możesz ją zmienić w każdej chwili.
                Szczegóły znajdziesz w{" "}
                <Link
                  to="/polityka-prywatnosci"
                  className="text-orange-brand underline underline-offset-2"
                >
                  polityce prywatności
                </Link>
                .
              </p>
            </div>

            {/* Categories — the only part that scrolls on short screens, so the buttons stay visible */}
            <div data-lenis-prevent className="min-h-0 overflow-y-auto overscroll-contain px-6 py-5 space-y-5">
              {/* Niezbędne */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-dark text-sm font-bold">Niezbędne</span>
                  <span className="text-orange-brand text-[10px] font-semibold uppercase tracking-widest">
                    Zawsze aktywne
                  </span>
                </div>
                <p className="text-dark/40 text-xs leading-relaxed">
                  Zapamiętanie Twojego wyboru z tego okna, żebyśmy nie pytali
                  o niego przy każdej wizycie. Nie wymagają zgody i nie mogą
                  być wyłączone.
                </p>
              </div>

              <div className="h-px bg-dark/8" />

              {/* Funkcjonalne */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-dark text-sm font-bold">Funkcjonalne</span>
                  <Toggle checked={prefs.functional} onChange={() => toggle("functional")} />
                </div>
                <p className="text-dark/40 text-xs leading-relaxed">
                  Dodatkowe udogodnienia zapamiętywane w przeglądarce. Obecnie
                  nie korzystamy z takich mechanizmów.
                </p>
              </div>

              <div className="h-px bg-dark/8" />

              {/* Analityka */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-dark text-sm font-bold">Analityka</span>
                  <Toggle checked={prefs.analytics} onChange={() => toggle("analytics")} />
                </div>
                <p className="text-dark/40 text-xs leading-relaxed">
                  Statystyki odwiedzin (liczba wizyt, czas spędzony na stronie).
                  Obecnie nie korzystamy z narzędzi analitycznych — jeśli je
                  wdrożymy, zadziałają wyłącznie po Twojej zgodzie.
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="shrink-0 px-6 pb-6 pt-3 flex flex-col sm:flex-row gap-2">
              <button
                onClick={() => save({ functional: false, analytics: false })}
                className="flex-1 py-3 sm:py-2.5 border border-dark/30 hover:border-dark/60 text-dark/70 hover:text-dark text-[10px] font-bold uppercase tracking-widest rounded-full transition-all duration-200"
              >
                Odrzuć wszystkie
              </button>
              <button
                onClick={() => save(prefs)}
                className="flex-1 py-3 sm:py-2.5 border border-orange-brand/40 hover:border-orange-brand text-orange-brand text-[10px] font-bold uppercase tracking-widest rounded-full transition-all duration-200"
              >
                Zapisz wybór
              </button>
              <button
                onClick={() => save({ functional: true, analytics: true })}
                className="flex-1 py-3 sm:py-2.5 bg-orange-dark hover:bg-orange-brand text-white text-[10px] font-bold uppercase tracking-widest rounded-full transition-all duration-200"
              >
                Akceptuj wszystkie
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
