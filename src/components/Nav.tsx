import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { site } from '@/data/site';

const ids = site.nav.map((n) => n.href.slice(1));

type Indicator = { left: number; width: number; visible: boolean };

export default function Nav() {
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [indicator, setIndicator] = useState<Indicator>({ left: 0, width: 0, visible: false });
  const listRef = useRef<HTMLUListElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current ? '#' + current : '');
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const target = hovered ?? active;

  useLayoutEffect(() => {
    const place = () => {
      const el = target ? linkRefs.current[target] : null;
      const list = listRef.current;
      if (!el || !list) {
        setIndicator((i) => ({ ...i, visible: false }));
        return;
      }
      const a = el.getBoundingClientRect();
      const b = list.getBoundingClientRect();
      setIndicator({ left: a.left - b.left, width: a.width, visible: true });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [target]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-4">
      <nav
        aria-label="Primary"
        className={[
          'pointer-events-auto flex max-w-full items-center gap-1 rounded-full border p-1 pl-1.5 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300',
          scrolled
            ? 'border-white/10 bg-[#141415]/80 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.7)]'
            : 'border-white/[0.07] bg-[#141415]/45',
        ].join(' ')}
      >
        <a
          href="#top"
          aria-label="Athul Mohan, back to top"
          className="serif-accent grid h-8 shrink-0 place-items-center rounded-full px-2.5 text-[17px] leading-none !text-paper transition-opacity hover:opacity-80"
        >
          AM
        </a>
        <span aria-hidden className="mx-0.5 h-4 w-px shrink-0 bg-white/15" />
        <ul ref={listRef} className="relative m-0 flex list-none items-center p-0" onMouseLeave={() => setHovered(null)}>
          <span
            aria-hidden
            className="absolute inset-y-0 rounded-full bg-white/[0.08] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.2,0.9,0.2,1)]"
            style={{
              width: indicator.width,
              transform: `translateX(${indicator.left}px)`,
              opacity: indicator.visible ? 1 : 0,
            }}
          />
          {site.nav.map((n) => {
            const current = n.href === active;
            return (
              <li key={n.href}>
                <a
                  ref={(node) => {
                    linkRefs.current[n.href] = node;
                  }}
                  href={n.href}
                  aria-current={current ? 'location' : undefined}
                  onMouseEnter={() => setHovered(n.href)}
                  onFocus={() => setHovered(n.href)}
                  onBlur={() => setHovered(null)}
                  className={[
                    'relative block rounded-full px-2.5 py-1.5 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 sm:px-3.5 sm:text-sm',
                    current ? 'text-paper' : 'text-paper/55 hover:text-paper',
                  ].join(' ')}
                >
                  {n.label}
                  <span
                    aria-hidden
                    className={[
                      'absolute bottom-[3px] left-1/2 size-1 -translate-x-1/2 rounded-full bg-signal transition-[opacity,transform] duration-300',
                      current ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                    ].join(' ')}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
