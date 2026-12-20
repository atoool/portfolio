import { useEffect, useState, type RefObject } from 'react';

const query = (q: string) => (typeof window !== 'undefined' ? window.matchMedia(q).matches : false);

export const useMedia = (q: string) => {
  const [match, setMatch] = useState(() => query(q));
  useEffect(() => {
    const mql = window.matchMedia(q);
    const on = () => setMatch(mql.matches);
    on();
    mql.addEventListener('change', on);
    return () => mql.removeEventListener('change', on);
  }, [q]);
  return match;
};

export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)');
export const useIsMobile = () => useMedia('(max-width: 767px)');
export const useCanHover = () => useMedia('(hover: hover) and (pointer: fine)');


/** True while the referenced element is within `margin` of the viewport. Used to mount heavy canvases only when seen. */
export const useInView = (ref: RefObject<Element | null>, margin = '200px') => {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return inView;
};
