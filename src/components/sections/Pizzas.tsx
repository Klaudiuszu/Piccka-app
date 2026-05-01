import { useState } from 'react';

// Pizza geometry — all slices share the same SVG coordinate space (200×240)
// Tip of every slice sits at (TX, TY); the crust faces up (toward y=0)
const TX = 134, TY = 190;
const RO = 128;   // outer radius (crust edge)
const RI = 112;   // inner radius (sauce / crust boundary)

function pt(r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: TX + r * Math.sin(rad), y: TY - r * Math.cos(rad) };
}

const Lo = pt(RO, -30), Ro = pt(RO, 30);   // outer left / right
const Li = pt(RI, -30), Ri = pt(RI, 30);   // inner left / right

const f = (n: number) => n.toFixed(2);

const PATH_DOUGH = `M ${TX} ${TY} L ${f(Lo.x)} ${f(Lo.y)} A ${RO} ${RO} 0 0 1 ${f(Ro.x)} ${f(Ro.y)} Z`;
const PATH_SAUCE = `M ${TX} ${TY} L ${f(Li.x)} ${f(Li.y)} A ${RI} ${RI} 0 0 1 ${f(Ri.x)} ${f(Ri.y)} Z`;
const PATH_CRUST = `M ${f(Lo.x)} ${f(Lo.y)} A ${RO} ${RO} 0 0 1 ${f(Ro.x)} ${f(Ro.y)} L ${f(Ri.x)} ${f(Ri.y)} A ${RI} ${RI} 0 0 0 ${f(Li.x)} ${f(Li.y)} Z`;

// ── Topping helpers ──────────────────────────────────────────────────────────

const Mozz = ({ r, d }: { r: number; d: number }) => {
  const p = pt(r, d);
  return <circle cx={p.x} cy={p.y} r="8.5" fill="#fff8f0" stroke="#e8d5c0" strokeWidth="1" />;
};

const Salami = ({ r, d }: { r: number; d: number }) => {
  const p = pt(r, d);
  return (
    <g>
      <circle cx={p.x} cy={p.y} r="12" fill="#8B2010" stroke="#6B1008" strokeWidth="1" />
      <circle cx={p.x} cy={p.y} r="8.5" fill="#a82818" />
      <circle cx={+(p.x + 3).toFixed(1)} cy={+(p.y - 2).toFixed(1)} r="1.8" fill="#6B1008" />
      <circle cx={+(p.x - 3).toFixed(1)} cy={+(p.y + 2.5).toFixed(1)} r="1.4" fill="#6B1008" />
    </g>
  );
};

const Tomato = ({ r, d }: { r: number; d: number }) => {
  const p = pt(r, d);
  return (
    <g>
      <circle cx={p.x} cy={p.y} r="7" fill="#cc3010" stroke="#aa2008" strokeWidth="0.8" />
      <circle cx={+(p.x - 1.5).toFixed(1)} cy={+(p.y - 1.5).toFixed(1)} r="2" fill="#e85030" opacity="0.6" />
    </g>
  );
};

const Ham = ({ r, d }: { r: number; d: number }) => {
  const p = pt(r, d);
  return <ellipse cx={p.x} cy={p.y} rx="12" ry="7.5" fill="#e09080" stroke="#c07060" strokeWidth="0.8" />;
};

const Basil = ({ r, d }: { r: number; d: number }) => {
  const p = pt(r, d);
  return (
    <g>
      <ellipse cx={p.x} cy={p.y} rx="8" ry="5.5" fill="#2d6b30" />
      <line x1={p.x.toFixed(1)} y1={(p.y - 4.5).toFixed(1)} x2={p.x.toFixed(1)} y2={(p.y + 4.5).toFixed(1)} stroke="#1a4a1d" strokeWidth="0.7" />
    </g>
  );
};

const Caper = ({ r, d }: { r: number; d: number }) => {
  const p = pt(r, d);
  return <circle cx={p.x} cy={p.y} r="3" fill="#4a6020" stroke="#2d4010" strokeWidth="0.5" />;
};

const Rocket = ({ r, d }: { r: number; d: number }) => {
  const p = pt(r, d);
  return <ellipse cx={p.x} cy={p.y} rx="4.5" ry="9" fill="#4a7c3f" />;
};

const Burrata = ({ r, d }: { r: number; d: number }) => {
  const p = pt(r, d);
  return (
    <g>
      <circle cx={p.x} cy={p.y} r="13" fill="#fff8f0" stroke="#e8d5c0" strokeWidth="1" />
      <circle cx={p.x} cy={p.y} r="6.5" fill="#f8e8c0" opacity="0.85" />
    </g>
  );
};

// ── Per-slice toppings ────────────────────────────────────────────────────────

function Toppings({ id }: { id: number }) {
  switch (id) {
    case 0: return <>  {/* Prosciutto Cotto */}
      <Ham r={58} d={-8} /><Ham r={86} d={14} />
      <Tomato r={72} d={-17} /><Tomato r={96} d={-5} />
      <Mozz r={50} d={12} /><Mozz r={100} d={21} />
    </>;
    case 1: return <>  {/* Margherita */}
      <Mozz r={52} d={0} /><Mozz r={78} d={-18} /><Mozz r={82} d={21} /><Mozz r={103} d={4} />
      <Basil r={66} d={16} /><Basil r={93} d={-10} />
    </>;
    case 2: return <>  {/* Di Burrata */}
      <Salami r={63} d={-10} /><Salami r={91} d={17} />
      <Burrata r={55} d={14} />
      <Caper r={78} d={0} /><Caper r={85} d={-19} /><Caper r={74} d={-23} /><Caper r={101} d={-7} />
    </>;
    case 3: return <>  {/* Classica / Parma */}
      <Ham r={55} d={5} /><Ham r={87} d={-14} /><Ham r={76} d={22} />
      <Rocket r={68} d={17} /><Rocket r={92} d={2} /><Rocket r={100} d={-12} />
    </>;
    case 4: return <>  {/* Diavola */}
      <Salami r={59} d={-5} /><Salami r={84} d={19} /><Salami r={103} d={-2} />
      <Caper r={70} d={-20} /><Caper r={76} d={11} /><Caper r={95} d={-15} /><Caper r={107} d={9} />
    </>;
    case 5: return <>  {/* Salame */}
      <Salami r={61} d={8} /><Salami r={85} d={-12} /><Salami r={101} d={17} />
      <Mozz r={50} d={-16} /><Mozz r={76} d={22} /><Mozz r={95} d={-3} />
    </>;
    default: return null;
  }
}

// ── SVG slice component ───────────────────────────────────────────────────────

function PizzaSlice({ id }: { id: number }) {
  const clipId = `sc${id}`;
  return (
    <svg viewBox="0 0 200 240" width="200" height="240" style={{ display: 'block' }}>
      <defs>
        <clipPath id={clipId}>
          <path d={PATH_DOUGH} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {/* Dough base */}
        <path d={PATH_DOUGH} fill="#f2d9a0" />
        {/* Tomato sauce */}
        <path d={PATH_SAUCE} fill="#c84010" opacity="0.82" />
        {/* Toppings */}
        <Toppings id={id} />
        {/* Crust ring */}
        <path d={PATH_CRUST} fill="#a84010" />
        {/* Cut lines */}
        <line x1={TX} y1={TY} x2={Lo.x} y2={Lo.y} stroke="#fdf6ee" strokeWidth="2.5" opacity="0.7" />
        <line x1={TX} y1={TY} x2={Ro.x} y2={Ro.y} stroke="#fdf6ee" strokeWidth="2.5" opacity="0.7" />
      </g>
    </svg>
  );
}

// ── Slice data ────────────────────────────────────────────────────────────────

type Slice = {
  id: number;
  startAngle: number; // rotation of this slice's div (no separate OFFSET needed)
  label: string;
  desc: string;
  side: 'left' | 'right';
};

const slices: Slice[] = [
  { id: 0, startAngle: 0,   label: 'Prosciutto Cotto',  desc: 'Gotowana szynka, pomidorki koktajlowe, mozarella',    side: 'right' },
  { id: 1, startAngle: 60,  label: 'Margherita',         desc: 'Sos pomidorowy, mozarella, świeża bazylia',           side: 'right' },
  { id: 2, startAngle: 120, label: 'Di Burrata',          desc: 'Salami piccante, kapary, kremowa burrata',            side: 'right' },
  { id: 3, startAngle: 180, label: 'Classica / Parma',   desc: 'Prosciutto, rukola, sos balsamiczny, mozarella',      side: 'left'  },
  { id: 4, startAngle: 240, label: 'Diavola',             desc: 'Salami piccante, kapary, bazylia',                    side: 'left'  },
  { id: 5, startAngle: 300, label: 'Salame',              desc: 'Sos pomidorowy, salami piccante, mozarella',          side: 'left'  },
];

const leftSlices  = [slices[5], slices[4], slices[3]];
const rightSlices = [slices[0], slices[1], slices[2]];

// ── Main component ────────────────────────────────────────────────────────────

export default function Pizzas() {
  const [hovered, setHovered] = useState<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const dist = Math.sqrt(x * x + y * y);
    if (dist > rect.width / 2) { setHovered(null); return; }
    let angle = Math.atan2(x, -y) * (180 / Math.PI);
    if (angle < 0) angle += 360;
    setHovered(Math.floor((angle + 30) / 60) % 6);
  };

  // Label positions around the pizza
  // Outer container: 700×560px, pizza (480×480) starts at left:110 top:40
  // Pizza center in outer container: (350, 280)
  const PIZZA_CX = 350, PIZZA_CY = 280;
  const R_LABEL = 205; // distance from pizza center to label anchor

  return (
    <section id="pizze" className="py-24 px-4 bg-cream">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-accent text-sm font-semibold tracking-[0.3em] uppercase mb-3">
            Nasze pizze
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-dark mb-4">
            Sześć smaków{' '}
            <span className="text-orange-brand">Neapolu</span>
          </h2>
          <p className="text-dark-soft/60 text-lg max-w-xl mx-auto">
            Najedź na kawałek i sprawdź, co na nim ląduje. Ciasto fermentuje 48h,
            piec grzeje do 500°C, składniki przywozimy prosto z Włoch.
          </p>
        </div>

        {/* Desktop — pizza with floating labels */}
        <div className="hidden lg:flex justify-center">
          <div className="relative" style={{ width: '700px', height: '560px' }}>

            {/* Pizza (480×480), centered in the 700×560 outer div */}
            <div
              className="absolute cursor-none"
              style={{ left: '110px', top: '40px', width: '480px', height: '480px' }}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setHovered(null)}
            >
              {slices.map((s) => (
                <div
                  key={s.id}
                  className="absolute"
                  style={{
                    top: '50px', left: '106px',
                    width: '200px', height: '240px',
                    transform: `rotate(${s.startAngle}deg)`,
                    transformOrigin: `${TX}px ${TY}px`,
                    zIndex: hovered === s.id ? 10 : 1,
                    filter: hovered !== null && hovered !== s.id
                      ? 'brightness(0.72) saturate(0.55)'
                      : 'brightness(1) saturate(1)',
                    transition: 'filter 0.25s ease',
                  }}
                >
                  <div style={{
                    width: '100%', height: '100%',
                    transform: hovered === s.id
                      ? 'translateY(-20px) scale(1.06)'
                      : 'translateY(0) scale(1)',
                    transformOrigin: `${TX}px ${TY}px`,
                    transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  }}>
                    <PizzaSlice id={s.id} />
                  </div>
                </div>
              ))}
              {/* Center nub */}
              <div className="absolute rounded-full pointer-events-none" style={{
                left: '236px', top: '236px', width: '8px', height: '8px',
                background: '#f2d9a0', zIndex: 20, boxShadow: '0 0 0 2px #a84010',
              }} />
            </div>

            {/* Floating labels around the pizza */}
            {slices.map((s) => {
              const mid = (s.startAngle + 30) * Math.PI / 180;
              const sinA = Math.sin(mid);
              const cosA = Math.cos(mid);
              const lx = PIZZA_CX + R_LABEL * sinA;
              const ly = PIZZA_CY - R_LABEL * cosA;

              // Anchor the label so it "grows away" from the pizza
              const tx = sinA > 0.15 ? '0%' : sinA < -0.15 ? '-100%' : '-50%';
              const ty = cosA > 0.15 ? '-100%' : cosA < -0.15 ? '0%' : '-50%';
              const align = sinA > 0.15 ? 'left' : sinA < -0.15 ? 'right' : 'center';

              const isActive = hovered === s.id;
              const isDimmed = hovered !== null && !isActive;

              return (
                <div
                  key={s.id}
                  className="absolute pointer-events-none transition-all duration-300"
                  style={{
                    left: `${lx}px`,
                    top: `${ly}px`,
                    transform: `translate(${tx}, ${ty})`,
                    opacity: isDimmed ? 0.25 : 1,
                    textAlign: align,
                    maxWidth: '140px',
                  }}
                >
                  <p className={`font-black uppercase text-sm leading-tight tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-orange-brand' : 'text-dark'
                  }`}>
                    {s.label}
                  </p>
                  <p className={`font-normal uppercase text-[11px] leading-snug mt-0.5 transition-colors duration-200 ${
                    isActive ? 'text-dark/70' : 'text-dark/45'
                  }`}>
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile — simple list */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-3">
          {slices.map((s) => (
            <div key={s.id} className="bg-white rounded-xl p-4 border border-orange-brand/10">
              <p className="text-accent font-bold text-sm mb-1 uppercase">{s.label}</p>
              <p className="text-dark/60 text-xs leading-relaxed uppercase">{s.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
