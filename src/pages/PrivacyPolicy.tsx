import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { company } from "../data/company";

const LAST_UPDATED = "30 grudnia 2026 r.";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-black text-dark uppercase tracking-tight mb-3">
        {title}
      </h2>
      <div className="space-y-3 text-dark/60 leading-relaxed">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-dark/60 text-sm">
          <span className="w-1.5 h-1.5 mt-1.75 rounded-full bg-orange-brand shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const Divider = () => <div className="h-px bg-dark/8" />;

const Strong = ({ children }: { children: ReactNode }) => (
  <strong className="text-dark">{children}</strong>
);

const Mail = () => (
  <a
    href={`mailto:${company.email}`}
    className="text-orange-brand hover:underline break-words"
  >
    {company.email}
  </a>
);

const cookieCategories = [
  {
    name: "Niezbędne",
    always: true,
    desc: "Zapis Twojego wyboru z okna ustawień prywatności (wpis „piccka_cookie_consent” w pamięci local storage przeglądarki). Dzięki niemu nie pytamy o ustawienia przy każdej wizycie. Wpis pozostaje w przeglądarce do czasu, aż go usuniesz, i nie wymaga zgody.",
  },
  {
    name: "Funkcjonalne",
    always: false,
    desc: "Dodatkowe udogodnienia zapamiętywane w przeglądarce. Obecnie nie korzystamy z żadnych mechanizmów z tej kategorii.",
  },
  {
    name: "Analityczne",
    always: false,
    desc: "Statystyki odwiedzin strony. Obecnie nie korzystamy z narzędzi analitycznych. Jeżeli je wdrożymy, będą uruchamiane wyłącznie po wyrażeniu przez Ciebie zgody, a informacja o konkretnym narzędziu i jego dostawcy pojawi się w tej polityce.",
  },
];

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const administratorDetails = [
    company.address,
    company.nip && `NIP: ${company.nip}`,
  ].filter(Boolean);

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
          <p className="text-white/60 text-sm mt-4">
            oraz informacja o plikach cookie
          </p>
          <p className="text-white/40 text-sm mt-1">
            Ostatnia aktualizacja: {LAST_UPDATED}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-10 sm:py-16">
        <div className="space-y-10">

          <Section title="1. Administrator danych">
            <p>
              Administratorem Twoich danych osobowych jest{" "}
              <Strong>{company.legalName || company.brand}</Strong>
              {company.legalName && <> (marka: {company.brand})</>}
              {administratorDetails.length > 0 && <>, {administratorDetails.join(", ")}</>}
              {" "}— dalej: „Administrator”.
            </p>
            <p>
              W sprawach dotyczących danych osobowych możesz skontaktować się z nami
              mailowo: <Mail />
              {company.phone && <> lub telefonicznie: <Strong>{company.phone}</Strong></>}.
            </p>
          </Section>

          <Divider />

          <Section title="2. Jakie dane przetwarzamy">
            <p>Dane, które podajesz w formularzu kontaktowym:</p>
            <Bullets
              items={[
                "imię i nazwisko,",
                "adres e-mail,",
                "lokalizacja wydarzenia (opcjonalnie),",
                "liczba gości (opcjonalnie),",
                "rodzaj wydarzenia,",
                "treść wiadomości oraz inne informacje, które sam w niej zamieścisz.",
              ]}
            />
            <p>
              Jeżeli piszesz do nas bezpośrednio na adres e-mail, przetwarzamy
              również dane zawarte w tej korespondencji.
            </p>
            <p>
              Podczas korzystania ze strony serwer automatycznie zapisuje dane
              techniczne: adres IP, datę i godzinę wizyty oraz informacje
              o przeglądarce i urządzeniu (tzw. logi serwera).
            </p>
          </Section>

          <Divider />

          <Section title="3. Cele i podstawy prawne">
            <Bullets
              items={[
                <>
                  <Strong>Odpowiedź na zapytanie i przygotowanie oferty</Strong> — art. 6
                  ust. 1 lit. b RODO (działania podejmowane na Twoje żądanie przed
                  zawarciem umowy).
                </>,
                <>
                  <Strong>Zawarcie i wykonanie umowy</Strong> o obsługę wydarzenia — art. 6
                  ust. 1 lit. b RODO.
                </>,
                <>
                  <Strong>Obowiązki podatkowe i księgowe</Strong>, jeżeli dojdzie do
                  zawarcia umowy — art. 6 ust. 1 lit. c RODO.
                </>,
                <>
                  <Strong>Ustalenie, dochodzenie lub obrona roszczeń</Strong> oraz
                  zapewnienie bezpieczeństwa i poprawnego działania strony — art. 6
                  ust. 1 lit. f RODO (prawnie uzasadniony interes Administratora).
                </>,
              ]}
            />
            <p>
              Podanie danych jest dobrowolne, ale niezbędne, abyśmy mogli
              odpowiedzieć na zapytanie i przedstawić ofertę.
            </p>
          </Section>

          <Divider />

          <Section title="4. Odbiorcy danych">
            <p>
              Dane powierzamy wyłącznie podmiotom, z których usług korzystamy,
              aby strona i formularz mogły działać:
            </p>
            <Bullets
              items={[
                <>
                  <Strong>EmailJS Pte. Ltd.</Strong> (emailjs.com) — usługa, która
                  przekazuje treść formularza kontaktowego na naszą skrzynkę e-mail,
                </>,
                <>
                  <Strong>Google</Strong> — dostawca naszej poczty elektronicznej (Gmail)
                  oraz czcionek wyświetlanych na stronie (Google Fonts),
                </>,
                <>
                  <Strong>Vercel Inc.</Strong> — dostawca hostingu, na którym działa strona,
                </>,
                "podmioty świadczące na naszą rzecz usługi księgowe — jeżeli dojdzie do zawarcia umowy.",
              ]}
            />
            <p>
              Nie sprzedajemy Twoich danych i nie udostępniamy ich innym
              podmiotom w celach marketingowych. Dane mogą zostać przekazane
              organom publicznym, jeżeli wymagają tego przepisy prawa.
            </p>
          </Section>

          <Divider />

          <Section title="5. Przekazywanie danych poza EOG">
            <p>
              Część wymienionych dostawców ma siedzibę lub serwery poza
              Europejskim Obszarem Gospodarczym, m.in. w Stanach Zjednoczonych.
              Dane są wtedy przekazywane na podstawie decyzji Komisji Europejskiej
              stwierdzającej odpowiedni stopień ochrony (program „Ramy ochrony
              danych UE–USA”) albo standardowych klauzul umownych zatwierdzonych
              przez Komisję Europejską. Informację o stosowanych zabezpieczeniach
              możesz uzyskać, pisząc na adres <Mail />.
            </p>
          </Section>

          <Divider />

          <Section title="6. Jak długo przechowujemy dane">
            <Bullets
              items={[
                "Zapytania, po których nie doszło do zawarcia umowy — przez czas prowadzenia korespondencji, nie dłużej niż 3 lata od ostatniego kontaktu.",
                "Dane związane z zawartą umową — przez czas jej wykonywania, a następnie do upływu terminu przedawnienia roszczeń.",
                "Dokumenty księgowe — przez okres wymagany przepisami podatkowymi (co do zasady 5 lat od końca roku, w którym upłynął termin płatności podatku).",
                "Logi serwera — przez okres stosowany przez dostawcę hostingu.",
              ]}
            />
          </Section>

          <Divider />

          <Section title="7. Twoje prawa">
            <p>Zgodnie z RODO przysługuje Ci prawo do:</p>
            <Bullets
              items={[
                "dostępu do swoich danych i otrzymania ich kopii,",
                "sprostowania danych,",
                "usunięcia danych („prawo do bycia zapomnianym”),",
                "ograniczenia przetwarzania,",
                "przenoszenia danych,",
                "wniesienia sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie,",
                "cofnięcia zgody w dowolnym momencie — jeżeli przetwarzanie odbywa się na jej podstawie; cofnięcie nie wpływa na zgodność z prawem przetwarzania sprzed cofnięcia.",
              ]}
            />
            <p>
              Aby skorzystać z tych praw, napisz na adres <Mail />. Odpowiadamy
              bez zbędnej zwłoki, najpóźniej w ciągu miesiąca.
            </p>
            <p>
              Masz również prawo wnieść skargę do Prezesa Urzędu Ochrony Danych
              Osobowych (ul. Stawki 2, 00-193 Warszawa, uodo.gov.pl).
            </p>
          </Section>

          <Divider />

          <Section title="8. Profilowanie">
            <p>
              Nie podejmujemy wobec Ciebie decyzji w sposób zautomatyzowany
              i nie profilujemy Twoich danych.
            </p>
          </Section>

          <Divider />

          <Section title="9. Pliki cookie i podobne technologie">
            <p>
              Strona nie wykorzystuje plików cookie ani podobnych technologii do
              celów reklamowych i nie śledzi Twojej aktywności. W pamięci
              przeglądarki zapisujemy jedynie informację o ustawieniach
              prywatności, które wybrałeś.
            </p>
            <div className="space-y-4">
              {cookieCategories.map((cat) => (
                <div key={cat.name} className="bg-cream-dark rounded-xl p-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                    <span className="text-sm font-black text-dark">{cat.name}</span>
                    <span className="text-[10px] font-semibold text-orange-brand uppercase tracking-widest">
                      {cat.always ? "Zawsze aktywne" : "Wymagają zgody"}
                    </span>
                  </div>
                  <p className="text-dark/50 text-xs leading-relaxed">{cat.desc}</p>
                </div>
              ))}
            </div>
            <p>
              Podstawą zapisu informacji na Twoim urządzeniu jest art. 399 ustawy
              z dnia 12 lipca 2024 r. — Prawo komunikacji elektronicznej.
              Mechanizmy inne niż niezbędne uruchamiamy wyłącznie za Twoją zgodą.
            </p>
            <p>
              Ustawienia możesz zmienić w każdej chwili — na stronie głównej
              wybierz „Ustawienia cookies” (link w stopce lub ikona ciasteczka
              w lewym dolnym rogu). Zapisane informacje możesz też usunąć
              w ustawieniach swojej przeglądarki.
            </p>
            <p>
              <Strong>Czcionki Google Fonts.</Strong> Strona pobiera czcionki
              z serwerów Google. W tym celu Twoja przeglądarka łączy się
              z Google i przekazuje mu Twój adres IP. Podstawą jest art. 6 ust. 1
              lit. f RODO — nasz uzasadniony interes w czytelnym i spójnym
              wyświetlaniu strony.
            </p>
          </Section>

          <Divider />

          <Section title="10. Zmiany polityki">
            <p>
              Polityka może być aktualizowana, np. gdy zmienią się używane
              przez nas narzędzia albo przepisy. Aktualna wersja jest zawsze
              dostępna na tej stronie, a data ostatniej zmiany znajduje się
              na górze dokumentu.
            </p>
          </Section>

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
