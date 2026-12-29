import { useEffect, useState } from "react";
import { closeNav, toggleNav } from "../../features/ui/uiSlice";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";

const navLinks = [
  { href: "#o-nas", label: "O nas" },
  { href: "#oferta", label: "Oferta" },
  { href: "#opinie", label: "Opinie" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.isNavOpen);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    const handleResize = () => {
      if (window.innerWidth >= 768) dispatch(closeNav());
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [dispatch]);

  const handleLinkClick = () => dispatch(closeNav());

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-cream shadow-sm`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div
          className={`flex items-center justify-between transition-all duration-500 ${scrolled ? "h-16 md:h-20" : "h-16 md:h-24"}`}
        >
          <a
            href="#home"
            className="flex items-end gap-3"
            onClick={handleLinkClick}
          >
            <img
              src="/images/OnlyLogo.png"
              alt="Piccka logo"
              className={`w-auto transition-all duration-500 ${scrolled ? "h-9" : "h-9 md:h-11"}`}
            />
            <span className="font-black uppercase text-xl md:text-2xl text-orange-brand">
              PICCKA
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-semibold tracking-[0.18em] uppercase transition-colors duration-300 relative group text-dark/80 hover:text-accent"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px group-hover:w-full transition-all duration-300 bg-accent" />
              </a>
            ))}
            <a
              href="#kontakt"
              className="ml-2 px-6 py-3 bg-orange-brand hover:bg-orange-dark text-white text-xs font-black tracking-[0.15em] uppercase rounded-full transition-all duration-200 hover:scale-105"
            >
              Zapytaj o ofertę
            </a>
          </nav>

          <button
            onClick={() => dispatch(toggleNav())}
            className="md:hidden flex flex-col items-center justify-center gap-1.5 w-11 h-11 -mr-2 text-dark"
            aria-label="Menu"
            aria-expanded={isOpen}
          >
            <span
              className={`block h-0.5 w-6 bg-current transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 bg-current transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 bg-current transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96" : "max-h-0"}`}
      >
        <nav className="flex flex-col px-4 sm:px-6 pb-6 pt-2 gap-1 bg-cream border-t border-dark/10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="text-dark/80 hover:text-accent text-sm font-semibold tracking-[0.15em] uppercase transition-colors duration-200 py-3 border-b border-dark/10"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#kontakt"
            onClick={handleLinkClick}
            className="mt-3 px-5 py-3 bg-orange-brand hover:bg-orange-dark text-white text-sm font-black tracking-wider uppercase rounded-full text-center transition-colors duration-200"
          >
            Zapytaj o ofertę
          </a>
        </nav>
      </div>
    </header>
  );
}
