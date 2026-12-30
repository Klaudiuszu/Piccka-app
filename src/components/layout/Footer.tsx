import { Link } from "react-router-dom";
import { OPEN_COOKIE_SETTINGS_EVENT } from "../../constants/events";
import { INSTAGRAM_URL } from "../../constants/links";
import InstagramIcon from "../ui/InstagramIcon";

export default function Footer() {
  return (
    <footer className="bg-dark-section overflow-hidden">
      <div className="h-[0.1px] bg-accent" />

      {/* Phones: replaces the floating cookie / privacy buttons, which covered the content */}
      <div className="sm:hidden flex flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 pt-6 text-[11px] font-semibold uppercase tracking-[0.15em] text-white/50">
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2 inline-flex items-center gap-1.5"
        >
          <InstagramIcon className="w-4 h-4" />
          Instagram
        </a>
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
