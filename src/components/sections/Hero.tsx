import { pizzas } from '../../data/pizzas';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-svh lg:min-h-screen bg-dark-section overflow-hidden"
    >
      <div className="lg:hidden relative min-h-svh flex items-center justify-center overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/pizzaA.jpg"
        >
          <source src="/images/video.MP4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-dark-section/55" />

        <div className="relative z-10 text-center px-6 pt-20 pb-10 md:pt-24">
          <p className="text-orange-light text-sm font-semibold tracking-[0.3em] uppercase mb-3">
            Mobilna pizzeria neapolitańska
          </p>
          <h1 className="text-6xl font-black text-white tracking-tight mb-5">
            PICCKA
          </h1>
          <p className="text-cream/80 text-base max-w-sm mx-auto mb-8 leading-relaxed">
            Autentyczny smak Włoch na Twoim weselu, evencie firmowym lub
            uroczystości.
          </p>
          <div className="flex flex-col gap-3 max-w-xs mx-auto">
            <a
              href="#kontakt"
              className="px-8 py-4 bg-orange-brand hover:bg-orange-light text-white font-semibold text-sm tracking-wider uppercase rounded-full transition-all duration-300 shadow-lg"
            >
              Zapytaj o ofertę
            </a>
            <a
              href="#oferta"
              className="px-8 py-4 border-2 border-cream/40 hover:border-orange-light text-white font-semibold text-sm tracking-wider uppercase rounded-full transition-all duration-300"
            >
              Zobacz pakiety
            </a>
          </div>
        </div>
      </div>

      <div className="hidden lg:grid lg:grid-cols-2 min-h-screen">
        <div className="relative overflow-hidden">
          <video
            className="absolute inset-0 w-full h-full object-cover scale-150"
            autoPlay
            muted
            loop
            playsInline
            poster="/images/pizzaA.jpg"
          >
            <source src="/images/video.MP4" type="video/mp4" />
          </video>
        </div>
        {/* Right: Pizza Menu Card */}
        <div className="relative flex flex-col items-center justify-center bg-cream min-h-screen overflow-hidden pt-24">

          {/* Decorative pizza images */}
          <img src="/images/margherieta.png" alt="" aria-hidden="true"
            className="absolute top-8 -right-8 w-52 opacity-20 pointer-events-none select-none" style={{ transform: "rotate(143deg)" }} />
          <img src="/images/cheese.png" alt="" aria-hidden="true"
            className="absolute top-[5%] left-[8%] w-36 opacity-[0.13] pointer-events-none select-none" style={{ transform: "rotate(-67deg)" }} />
          <img src="/images/cotto.png" alt="" aria-hidden="true"
            className="absolute top-[18%] left-[38%] w-24 opacity-[0.10] pointer-events-none select-none" style={{ transform: "rotate(211deg)" }} />
          <img src="/images/burrata.png" alt="" aria-hidden="true"
            className="absolute top-[42%] right-[12%] w-40 opacity-[0.12] pointer-events-none select-none" style={{ transform: "rotate(-34deg)" }} />
          <img src="/images/parma.png" alt="" aria-hidden="true"
            className="absolute top-[48%] left-[5%] w-44 opacity-[0.11] pointer-events-none select-none" style={{ transform: "rotate(88deg)" }} />
          <img src="/images/salamipicante.png" alt="" aria-hidden="true"
            className="absolute top-[62%] left-[42%] w-28 opacity-[0.09] pointer-events-none select-none" style={{ transform: "rotate(-155deg)" }} />
          <img src="/images/salamipicante.png" alt="" aria-hidden="true"
            className="absolute bottom-[4%] -left-6 w-48 opacity-[0.17] pointer-events-none select-none" style={{ transform: "rotate(52deg)" }} />
          <img src="/images/margherieta.png" alt="" aria-hidden="true"
            className="absolute bottom-[10%] right-[6%] w-32 opacity-[0.11] pointer-events-none select-none" style={{ transform: "rotate(-119deg)" }} />
          <img src="/images/cotto.png" alt="" aria-hidden="true"
            className="absolute bottom-[2%] left-[28%] w-36 opacity-[0.10] pointer-events-none select-none" style={{ transform: "rotate(76deg)" }} />

          {/* Sparkles */}
          <svg className="absolute top-[28%] left-[14%] text-orange-brand opacity-25" width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 1 L11.2 8.8 L19 10 L11.2 11.2 L10 19 L8.8 11.2 L1 10 L8.8 8.8 Z"/>
          </svg>
          <svg className="absolute top-[18%] right-[20%] text-orange-brand opacity-20" width="11" height="11" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 1 L11.2 8.8 L19 10 L11.2 11.2 L10 19 L8.8 11.2 L1 10 L8.8 8.8 Z"/>
          </svg>
          <svg className="absolute bottom-[28%] left-[20%] text-orange-brand opacity-20" width="13" height="13" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 1 L11.2 8.8 L19 10 L11.2 11.2 L10 19 L8.8 11.2 L1 10 L8.8 8.8 Z"/>
          </svg>

          {/* === MENU CARD CONTENT === */}
          <div className="relative z-10 text-center max-w-75 xl:max-w-sm px-6">
            <p className="text-[9px] tracking-[0.5em] text-dark/30 uppercase font-semibold mb-3">
              Nasze specjalności
            </p>
            <h2
              className="font-black text-orange-brand leading-[0.85] tracking-tighter uppercase mb-5"
              style={{ fontSize: "clamp(3.5rem, 5.5vw, 7rem)" }}
            >
              Pizza<br/>menu
            </h2>

            <div className="w-10 h-px bg-orange-brand/25 mx-auto mb-5" />

            <div className="space-y-1">
              {pizzas.map((pizza) => (
                <div
                  key={pizza.id}
                  className="group relative cursor-default px-4 py-2.5 rounded-lg transition-all duration-300 hover:bg-orange-brand/6"
                >
                  {/* left accent bar */}
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 rounded-full bg-orange-brand transition-all duration-300 h-0 group-hover:h-4/5" />
                  <h3
                    className="font-black text-dark group-hover:text-orange-brand leading-none mb-1 uppercase tracking-tight transition-all duration-300 group-hover:translate-x-1.5"
                    style={{ fontSize: "clamp(0.9rem, 1.5vw, 1.35rem)" }}
                  >
                    {pizza.name}
                  </h3>
                  <p className="text-[8px] tracking-[0.25em] text-dark/35 group-hover:text-dark/55 uppercase font-semibold leading-relaxed transition-all duration-300 group-hover:translate-x-1.5">
                    {pizza.ingredients.replace(/ \/ /g, ' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll hint */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-dark/20 animate-bounce">
            <span className="text-[9px] tracking-[0.4em] uppercase font-semibold">Przewiń</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
