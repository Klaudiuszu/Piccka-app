import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-dark-section py-12 sm:py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-orange-light text-xs font-semibold tracking-[0.2em] uppercase mb-8 hover:text-orange-brand transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Powrót na stronę główną
          </Link>
          <p className="text-orange-brand text-xs font-semibold tracking-[0.3em] uppercase mb-3">
            Piccka — Mobilna pizzeria
          </p>
          <h1 className="text-[clamp(2rem,11vw,3.75rem)] font-black text-white uppercase leading-none tracking-tight">
            Polityka<br />
            <span className="text-orange-brand">prywatności</span>
          </h1>
          <p className="text-white/40 text-sm mt-4">
            Ostatnia aktualizacja: marzec 2026
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-10 sm:py-16">
        <div className="prose prose-sm max-w-none space-y-10">

          <section>
            <h2 className="text-xl font-black text-dark uppercase tracking-tight mb-3">
              1. Administrator danych
            </h2>
            <p className="text-dark/60 leading-relaxed">
              Administratorem danych osobowych jest <strong className="text-dark">Piccka — Mobilna Pizzeria Neapolitańska</strong>, kontakt: <a href="mailto:piccka.kontakt@gmail.com" className="text-orange-brand hover:underline">piccka.kontakt@gmail.com</a>.
            </p>
          </section>

          <div className="h-px bg-dark/8" />

          <section>
            <h2 className="text-xl font-black text-dark uppercase tracking-tight mb-3">
              2. Jakie dane zbieramy
            </h2>
            <p className="text-dark/60 leading-relaxed mb-3">
              Poprzez formularz kontaktowy na stronie zbieramy następujące dane:
            </p>
            <ul className="space-y-2">
              {[
                "Imię i nazwisko",
                "Adres e-mail",
                "Numer telefonu (opcjonalnie)",
                "Rodzaj eventu",
                "Treść wiadomości",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-dark/60 text-sm">
                  <span className="w-1.5 h-1.5 mt-1.75 rounded-full bg-orange-brand shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <div className="h-px bg-dark/8" />

          <section>
            <h2 className="text-xl font-black text-dark uppercase tracking-tight mb-3">
              3. Cel przetwarzania danych
            </h2>
            <p className="text-dark/60 leading-relaxed">
              Dane podane w formularzu kontaktowym przetwarzamy wyłącznie w celu odpowiedzi na zapytanie oraz przedstawienia oferty usług cateringowych. Podstawą prawną przetwarzania jest art. 6 ust. 1 lit. b RODO (niezbędność do zawarcia umowy) oraz art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes administratora).
            </p>
          </section>

          <div className="h-px bg-dark/8" />

          <section>
            <h2 className="text-xl font-black text-dark uppercase tracking-tight mb-3">
              4. Pliki cookie
            </h2>
            <p className="text-dark/60 leading-relaxed mb-4">
              Strona korzysta z plików cookie. Poniżej znajdziesz informacje o poszczególnych kategoriach:
            </p>
            <div className="space-y-4">
              {[
                {
                  name: "Niezbędne",
                  desc: "Wymagane do poprawnego działania formularza kontaktowego i podstawowych funkcji strony. Nie mogą być wyłączone.",
                  always: true,
                },
                {
                  name: "Funkcjonalne",
                  desc: "Zapamiętują Twoje preferencje (np. ustawienia cookies) przy kolejnych wizytach na stronie.",
                  always: false,
                },
                {
                  name: "Analityczne",
                  desc: "Pomagają nam zrozumieć, jak odwiedzający korzystają ze strony — liczba wizyt, źródła ruchu, czas spędzony na stronie.",
                  always: false,
                },
              ].map((cat) => (
                <div key={cat.name} className="bg-cream-dark rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-sm font-black text-dark">{cat.name}</span>
                    {cat.always && (
                      <span className="text-[10px] font-semibold text-orange-brand uppercase tracking-widest">
                        Zawsze aktywne
                      </span>
                    )}
                  </div>
                  <p className="text-dark/50 text-xs leading-relaxed">{cat.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="h-px bg-dark/8" />

          <section>
            <h2 className="text-xl font-black text-dark uppercase tracking-tight mb-3">
              5. Udostępnianie danych
            </h2>
            <p className="text-dark/60 leading-relaxed">
              Dane przekazywane przez formularz kontaktowy są przesyłane za pośrednictwem usługi <strong className="text-dark">EmailJS</strong> (emailjs.com) wyłącznie w celu dostarczenia wiadomości do administratora. Nie sprzedajemy ani nie udostępniamy Twoich danych osobowych podmiotom trzecim w celach marketingowych.
            </p>
          </section>

          <div className="h-px bg-dark/8" />

          <section>
            <h2 className="text-xl font-black text-dark uppercase tracking-tight mb-3">
              6. Okres przechowywania danych
            </h2>
            <p className="text-dark/60 leading-relaxed">
              Dane osobowe przesłane przez formularz kontaktowy przechowywane są przez okres niezbędny do obsługi zapytania oraz przez czas wymagany przepisami prawa, nie dłużej niż 3 lata od ostatniego kontaktu.
            </p>
          </section>

          <div className="h-px bg-dark/8" />

          <section>
            <h2 className="text-xl font-black text-dark uppercase tracking-tight mb-3">
              7. Twoje prawa
            </h2>
            <p className="text-dark/60 leading-relaxed mb-3">
              Zgodnie z RODO przysługują Ci następujące prawa:
            </p>
            <ul className="space-y-2">
              {[
                "Prawo dostępu do swoich danych",
                "Prawo do sprostowania danych",
                "Prawo do usunięcia danych (\"prawo do bycia zapomnianym\")",
                "Prawo do ograniczenia przetwarzania",
                "Prawo do przenoszenia danych",
                "Prawo do wniesienia sprzeciwu wobec przetwarzania",
              ].map((right) => (
                <li key={right} className="flex items-start gap-3 text-dark/60 text-sm">
                  <span className="w-1.5 h-1.5 mt-1.75 rounded-full bg-orange-brand shrink-0" />
                  {right}
                </li>
              ))}
            </ul>
            <p className="text-dark/60 leading-relaxed mt-4">
              Aby skorzystać z powyższych praw, skontaktuj się z nami pod adresem:{" "}
              <a href="mailto:piccka.kontakt@gmail.com" className="text-orange-brand hover:underline">
                piccka.kontakt@gmail.com
              </a>
            </p>
          </section>

          <div className="h-px bg-dark/8" />

          <section>
            <h2 className="text-xl font-black text-dark uppercase tracking-tight mb-3">
              8. Kontakt
            </h2>
            <p className="text-dark/60 leading-relaxed">
              W sprawach dotyczących ochrony danych osobowych możesz kontaktować się z nami mailowo:{" "}
              <a href="mailto:piccka.kontakt@gmail.com" className="text-orange-brand hover:underline">
                piccka.kontakt@gmail.com
              </a>
              . Masz również prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (uodo.gov.pl).
            </p>
          </section>

        </div>

        {/* Back button */}
        <div className="mt-16 pt-8 border-t border-dark/8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3 bg-orange-brand hover:bg-orange-dark text-white text-xs font-black tracking-[0.15em] uppercase rounded-full transition-all duration-200 hover:scale-105"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Wróć na stronę główną
          </Link>
        </div>
      </div>
    </div>
  );
}
