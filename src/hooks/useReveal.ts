import { useEffect, useRef } from 'react';

/**
 * Returns a ref to attach to any element.
 * When the element enters the viewport, the class `is-visible` is added,
 * triggering the CSS fade-up animation defined in index.css.
 */
export function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
