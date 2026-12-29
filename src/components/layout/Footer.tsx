import { Link } from "react-router-dom";
import { OPEN_COOKIE_SETTINGS_EVENT } from "../../constants/events";

export default function Footer() {
  return (
    <footer className="bg-dark-section overflow-hidden">
      <div className="h-[0.1px] bg-accent" />

      {/* Phones: replaces the floating cookie / privacy buttons, which covered the content */}
      <div className="sm:hidden flex flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 pt-6 text-[11px] font-semibold uppercase tracking-[0.15em] text-white/50">
        <Link to="/polityka-prywatnosci" className="py-2">
          Polityka prywatności
        </Link>
        <button
          type="button"
          onClick={() =>
            window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))
          }
          className="py-2 uppercase tracking-[0.15em]"
        >
          Ustawienia cookies
        </button>
      </div>

      <div className="w-full overflow-hidden">
        <p
          className="font-black uppercase text-accent select-none leading-none block"
          style={{
            fontSize: "24.5vw",
            position: "relative",
            paddingLeft: 0,
            marginLeft: 0,
            bottom: "-0.3em",
          }}
        >
          PICCKA
        </p>
      </div>
    </footer>
  );
}
