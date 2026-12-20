import { lazy, Suspense, useRef, useState } from 'react';
import DecryptedText from '@/components/reactbits/DecryptedText';
import ProfileCard from '@/components/reactbits/ProfileCard';
import WarmTooltip from '@/components/reactbits/WarmTooltip';
import SwipeToast from '@/components/reactbits/SwipeToast';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import { site } from '@/data/site';
import { useInView, useIsMobile, useReducedMotion } from '@/lib/hooks';

const LightRays = lazy(() => import('@/components/reactbits/LightRays'));

const social = [
  { label: 'LinkedIn', href: site.links.linkedin },
  { label: 'GitHub', href: site.links.github },
  { label: 'Buy Me a Coffee', href: site.links.coffee },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref);
  const reduced = useReducedMotion();
  const mobile = useIsMobile();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section ref={ref} id="contact" className="relative isolate overflow-hidden px-5 pb-10 pt-24 md:px-10 md:pt-36">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(55%_55%_at_30%_70%,rgba(255,90,31,0.2),transparent_70%)]" />
      {!reduced && !mobile && seen && (
        <Suspense fallback={null}>
          <div aria-hidden className="absolute inset-0 -z-10 -scale-y-100 opacity-50">
            <LightRays raysOrigin="top-right" raysColor="#FF7A45" followMouse={false} />
          </div>
        </Suspense>
      )}

      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[1.2fr_0.8fr]">
        <AnimatedContent distance={40} duration={0.8}>
          <p className="eyebrow">Chapter 08 · Contact</p>
          <h2 className="mt-5 text-[clamp(36px,4.6vw,68px)] font-medium leading-[1] tracking-[-0.035em]">
            Have an ambitious product? <span className="serif-accent block text-[1.08em]">Let&apos;s give it momentum.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg text-muted">For roles, product conversations or engineering collaboration. I reply to every email.</p>

          <div className="mt-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">Email</p>
            <WarmTooltip content="Click to copy" side="top">
              <button onClick={copy} className="mt-2 border-b border-signal pb-1 text-left font-mono text-[clamp(18px,3.4vw,36px)] tracking-tight text-paper">
                <DecryptedText text={site.email} animateOn="view" sequential revealDirection="start" speed={35} />
              </button>
            </WarmTooltip>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href={`mailto:${site.email}`} className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 text-sm font-medium text-ink transition-[background-color,transform] duration-200 hover:bg-signal-soft active:scale-[0.97]">
              Email me <span aria-hidden className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </a>
            {social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-5 py-3 text-sm font-medium transition-[border-color,background-color,transform] duration-200 hover:border-white/50 hover:bg-white/5 active:scale-[0.97]">
                {s.label} <span aria-hidden>↗</span>
              </a>
            ))}
          </div>
        </AnimatedContent>

        <AnimatedContent distance={50} duration={0.9} delay={0.1}>
          <div className="mx-auto w-full max-w-[360px]">
            <ProfileCard
              avatarUrl="/img/athul.webp"
              miniAvatarUrl="/img/athul.webp"
              name={site.name}
              title={site.role}
              handle="atoool"
              status=""
              contactText="Email"
              onContactClick={() => (window.location.href = `mailto:${site.email}`)}
              enableTilt={!reduced}
              enableMobileTilt={false}
            />
          </div>
        </AnimatedContent>
      </div>

      <footer className="mx-auto mt-24 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-muted">
        <span className="flex items-center gap-3"><span className="serif-accent grid size-8 place-items-center rounded-full border border-white/15 text-[15px] !text-paper">AM</span>Software that feels native everywhere.</span>
        <span>© {new Date().getFullYear()} Athul Mohan</span>
        <a href="#top" className="transition hover:text-paper">Back to top ↑</a>
      </footer>

      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
        <div className="pointer-events-auto">
          <SwipeToast open={copied} onClose={() => setCopied(false)} title="Email copied" description={site.email} duration={2600} inline />
        </div>
      </div>
    </section>
  );
}
