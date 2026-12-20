import { lazy, Suspense, useRef } from 'react';
import SplitText from '@/components/reactbits/SplitText';
import ShinyText from '@/components/reactbits/ShinyText';
import CountUp from '@/components/reactbits/CountUp';
import CardSwap from '@/components/reactbits/CardSwap';
import ScrollVelocity from '@/components/reactbits/ScrollVelocity';
import { heroCards, marquee } from '@/data/site';
import { useInView, useIsMobile, useReducedMotion } from '@/lib/hooks';

const LightRays = lazy(() => import('@/components/reactbits/LightRays'));
const DotGrid = lazy(() => import('@/components/reactbits/DotGrid'));

const stats = [
  { node: <CountUp to={1000000} separator="," suffix="+" duration={2.2} />, label: 'users on apps I lead' },
  { node: <span>#1</span>, label: 'Product Hunt, product of the week' },
  { node: <CountUp to={25} suffix="+" duration={1.6} />, label: 'production apps shipped' },
  { node: <CountUp to={7} suffix="+" duration={1.2} />, label: 'years in mobile' },
];

const Marquee = () => (
  <ScrollVelocity
    texts={[marquee.join('  ✦  ') + '  ✦  ']}
    velocity={40}
    fadeEdges
    className="font-serif italic text-muted"
    fontSize="clamp(22px, 3vw, 34px)"
    gap={24}
  />
);

export default function Hero() {
  const mobile = useIsMobile();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, '0px');

  return (
    <section ref={ref} id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* background: one WebGL canvas (rays) + a quiet dot grid */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_30%_35%,rgba(255,90,31,0.22),transparent_70%)]" />
      {!reduced && !mobile && seen && (
        <Suspense fallback={null}>
          <div aria-hidden className="absolute inset-0 -z-10 opacity-70">
            <LightRays raysOrigin="top-left" raysColor="#FF7A45" followMouse mouseInfluence={0.08} />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]">
            <DotGrid baseColor="#3a3a3c" activeColor="#FF5A1F" gap={28} dotSize={2} />
          </div>
        </Suspense>
      )}

      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-5 pb-10 pt-28 md:grid-cols-[1.1fr_0.9fr] md:px-10 md:pt-32">
        <div>
          <ShinyText
            text="Athul Mohan · Lead Mobile Engineer"
            className="font-mono text-xs uppercase tracking-[0.14em]"
            color="#A19D93"
            shineColor="#F2EEE5"
            speed={4}
          />
          <h1 className="mt-6 text-[clamp(40px,5.2vw,76px)] font-medium leading-[1] tracking-[-0.035em]">
            <SplitText text="I build software that feels" tag="span" className="block" splitType="words" delay={55} duration={0.9} from={{ opacity: 0, y: 40 }} to={{ opacity: 1, y: 0 }} textAlign="left" />
            <SplitText text="native everywhere." tag="span" className="serif-accent block text-[1.1em]" splitType="words" delay={55} duration={0.9} from={{ opacity: 0, y: 40 }} to={{ opacity: 1, y: 0 }} textAlign="left" />
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
            Lead mobile engineer behind Voicenotes, Buy Me a Coffee and Biolink. Seven-plus years of React Native, Swift and Kotlin, from first commit to the App Store.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#story" className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 text-sm font-medium text-ink transition-[background-color,transform] duration-200 hover:bg-signal-soft active:scale-[0.97]">
              Read the story <span aria-hidden className="inline-block transition-transform duration-200 group-hover:translate-y-0.5">↓</span>
            </a>
            <a href="#ask" className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-paper transition-[border-color,background-color,transform] duration-200 hover:border-white/50 hover:bg-white/5 active:scale-[0.97]">
              <span aria-hidden className="text-signal-soft transition-transform duration-300 group-hover:rotate-90">✦</span> Ask my portfolio
            </a>
          </div>
        </div>

        <div className="relative mx-auto flex h-[420px] w-full max-w-[380px] items-center justify-center md:h-[560px] md:max-w-none" aria-label="App screens from Voicenotes, Buy Me a Coffee, Biolink, the wellness suite and more">
          <CardSwap
            items={heroCards}
            width={mobile ? 220 : 290}
            height={mobile ? 330 : 435}
            cardDistance={mobile ? 34 : 52}
            verticalDistance={mobile ? 40 : 56}
            depth={90}
            delay={3800}
            autoplay={!reduced}
            cardRadius={22}
          />
        </div>
      </div>

      <dl className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-y-6 px-5 pb-8 md:grid-cols-4 md:px-10">
        {stats.map((s) => (
          <div key={s.label} className="border-l border-white/10 pl-4">
            <dt className="sr-only">{s.label}</dt>
            <dd className="m-0">
              <div className="font-serif text-[clamp(34px,4.4vw,56px)] leading-none">{s.node}</div>
              <div className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted">{s.label}</div>
            </dd>
          </div>
        ))}
      </dl>

      <div className="border-y border-white/10 py-3" aria-hidden>
        {reduced ? <p className="px-5 font-serif italic text-muted">{marquee.join('  ✦  ')}</p> : <Marquee />}
      </div>
    </section>
  );
}
