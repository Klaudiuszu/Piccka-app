import { useEffect, useRef } from 'react';

interface Props {
  speed?: number;        // 0.05 = powolny, 0.15 = szybszy (jak aioli ~0.05)
  className?: string;   // rozmiar, pozycja, kolor
}

export default function ParallaxCircle({ speed = 0.07, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const parent = ref.current.closest('section') ?? document.body;
      const rect = parent.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const offset = (window.innerHeight / 2 - center) * speed;
      ref.current.style.transform = `translate3d(0px, ${offset}px, 0px)`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // ustaw pozycję startową
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <div
      ref={ref}
      className={`absolute rounded-full pointer-events-none ${className}`}
    />
  );
}