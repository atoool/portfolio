import { screens } from '@/data/screens';
import { useEffect, useState } from 'react';
import ScrollStack, { ScrollStackItem } from '@/components/reactbits/ScrollStack';
import ScrollReveal from '@/components/reactbits/ScrollReveal';
import TiltedCard from '@/components/reactbits/TiltedCard';
import GlareHover from '@/components/reactbits/GlareHover';
import CountUp from '@/components/reactbits/CountUp';
import { chapters } from '@/data/site';
import { useIsMobile, useReducedMotion } from '@/lib/hooks';

const railIds = chapters.map((c) => c.href.slice(1));

function Rail() {
  const [active, setActive] = useState('story');
  useEffect(() => {
    const els = railIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: '-30% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const idx = Math.max(0, railIds.indexOf(active));
  return (
    <nav aria-label="Story chapters" className="relative hidden pl-5 md:block">
      <span aria-hidden className="absolute left-0 top-1 bottom-1 w-px bg-white/10" />
      <span aria-hidden className="absolute left-0 top-1 w-px bg-signal transition-[height] duration-500" style={{ height: `${(idx / (chapters.length - 1)) * 100}%` }} />
      <ul className="m-0 flex list-none flex-col gap-3 p-0">
        {chapters.map((c) => {
          const on = c.href.slice(1) === active;
          return (
            <li key={c.n}>
              <a href={c.href} aria-current={on ? 'location' : undefined} className={`group flex items-baseline gap-3 text-sm transition ${on ? 'text-paper' : 'text-muted hover:text-paper'}`}>
                <span className={`font-mono text-[11px] ${on ? 'text-signal-soft' : ''}`}>{c.n}</span>
                <span>{c.title}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

const Meta = ({ n, label, where }: { n: string; label: string; where: string }) => (
  <div className="flex flex-wrap items-baseline justify-between gap-2">
    <div className="flex items-baseline gap-3">
      <span className="serif-accent text-xl">{n}</span>
      <span className="text-lg font-medium">{label}</span>
    </div>
    <span className="font-mono text-[11px] uppercase tracking-[0.08em] opacity-60">{where}</span>
  </div>
);

function Cards() {
  const mobile = useIsMobile();
  return (
    <>
      <ScrollStackItem itemClassName="!h-auto min-h-[340px] !bg-card !text-paper border border-white/10 !p-7 md:!p-10">
        <div id="story" className="-mt-24 pt-24" aria-hidden />
        <Meta n="01" label="Origin" where="2017 – 2018 · Bentura Technologies · Kochi" />
        <h3 className="mt-6 text-[clamp(32px,4.4vw,56px)] font-medium leading-[1.02] tracking-[-0.03em]">
          It started with a <span className="serif-accent">company of my own.</span>
        </h3>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">
          Founder and product engineer at Bentura Technologies, building a travel social app while finishing a B.Tech in Computer Science. Product thinking and shipping started here, long before the title said Lead.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <span className="chip">Travel social app</span>
          <span className="chip">B.Tech Computer Science · 2014–2018</span>
          <span className="chip">Full Stack Web Development certification</span>
        </div>
      </ScrollStackItem>

      <ScrollStackItem itemClassName="!h-auto min-h-[380px] !bg-[#1a1512] !text-paper border border-signal/30 !p-7 md:!p-10">
        <div id="volume" className="-mt-24 pt-24" aria-hidden />
        <Meta n="02" label="Volume" where="2019 – 2022 · Riafy Technologies · Kochi" />
        <h3 className="mt-6 text-[clamp(32px,4.4vw,56px)] font-medium leading-[1.02] tracking-[-0.03em]">
          Then, <span className="serif-accent">volume.</span>
        </h3>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">
          Software engineer at Riafy, shipping 25+ production apps across Android, iOS, Android TV and Huawei, including enterprise builds like VCare Car Wash and the Nesto Dubai e-commerce app. Shipping at that pace is where reusable architecture and release habits were built.
        </p>
        <div className="mt-8 grid max-w-xl grid-cols-2 gap-6">
          <div><div className="font-serif text-5xl leading-none"><CountUp to={25} suffix="+" /></div><div className="mt-2 text-sm text-muted">production apps</div></div>
          <div><div className="font-serif text-5xl leading-none">4</div><div className="mt-2 text-sm text-muted">platforms: Android, iOS, Android TV, Huawei</div></div>
        </div>
      </ScrollStackItem>

      <ScrollStackItem itemClassName="!h-auto min-h-[520px] !bg-paper !text-ink !p-7 md:!p-10">
        <div id="scale" className="-mt-24 pt-24" aria-hidden />
        <Meta n="03" label="Scale" where="2022 – now · Minimalister Network LLP · Remote" />
        <div className="mt-6 grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h3 className="text-[clamp(36px,5vw,68px)] font-medium leading-[1] tracking-[-0.035em]">
              Then, <span className="font-serif italic font-normal text-signal">scale.</span>
            </h3>
            <p className="mt-5 text-[17px] leading-relaxed text-ink/80">
              Lead Mobile Engineer across Buy Me a Coffee, Biolink and Voicenotes, working with founders, design and backend to take ideas from product discussion to production monitoring. I designed and built Voicenotes on my own, from first architecture to launch in two weeks.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-ink/15 pt-6">
              {[
                { v: <CountUp to={100} suffix="K+" />, l: 'users across the apps I lead' },
                { v: <>2<span className="text-3xl"> wks</span></>, l: 'Voicenotes, architecture to production' },
                { v: <CountUp to={20} suffix="+" />, l: 'production SDKs and integrations' },
                { v: <>2</>, l: 'native watch apps: Apple Watch and WearOS' },
              ].map((s, i) => (
                <div key={i}>
                  <div className="font-serif text-[44px] leading-none">{s.v}</div>
                  <div className="mt-2 text-sm text-ink/65">{s.l}</div>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              <GlareHover width="auto" height="auto" background="#0B0B0C" borderRadius="999px" borderColor="#0B0B0C" glareColor="#ffffff" glareOpacity={0.3}>
                <span className="block px-4 py-2 text-xs font-medium text-paper">Product Hunt #1 Product of the Week</span>
              </GlareHover>
              <span className="rounded-full border border-ink/25 px-4 py-2 text-xs font-medium">Golden Kitty</span>
              <span className="rounded-full border border-ink/25 px-4 py-2 text-xs font-medium">Y Combinator W19-backed (Buy Me a Coffee)</span>
            </div>
          </div>
          <div className="relative mx-auto flex h-[360px] w-full max-w-[420px] items-center justify-center md:h-[460px]" aria-hidden={false}>
            <img src={screens['buy-me-a-coffee'][1]} alt="Buy Me a Coffee app screen" loading="lazy" className="absolute left-0 top-12 w-[38%] -rotate-6 rounded-2xl shadow-2xl md:w-[36%]" />
            <img src={screens['bio-link-app'][0]} alt="Biolink app screen" loading="lazy" className="absolute bottom-6 right-0 w-[38%] rotate-6 rounded-2xl shadow-2xl md:w-[36%]" />
            <div className="relative z-10">
              <TiltedCard
                imageSrc={screens['voicenotes-ai'][1]}
                altText="Voicenotes app screen"
                containerWidth={mobile ? 170 : 210}
                containerHeight={mobile ? 255 : 315}
                imageWidth={mobile ? 170 : 210}
                imageHeight={mobile ? 255 : 315}
                rotateAmplitude={12}
                scaleOnHover={1.06}
                showTooltip={false}
              />
            </div>
          </div>
        </div>
      </ScrollStackItem>
    </>
  );
}

export default function Story() {
  const reduced = useReducedMotion();
  return (
    <section aria-label="Story" className="relative px-5 pb-20 pt-24 md:px-10 md:pt-36">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow">The story</p>
        <div className="mt-6 max-w-5xl text-[clamp(26px,3.6vw,52px)] font-medium leading-[1.1] tracking-[-0.03em]">
          {reduced ? (
            <p>Seven years in three chapters: a company of my own, apps by the dozen, then products with six-figure users.</p>
          ) : (
            <ScrollReveal baseOpacity={0.12} enableBlur blurStrength={6} splitBy="words" mode="scrub">
              Seven years in three chapters: a company of my own, apps by the dozen, then products with six-figure users.
            </ScrollReveal>
          )}
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-[200px_1fr] md:gap-14">
          <div className="md:sticky md:top-32 md:self-start">
            <Rail />
          </div>
          <div>
            {reduced ? (
              <div className="flex flex-col gap-6"><Cards /></div>
            ) : (
              <ScrollStack useWindowScroll stackPosition="14vh" itemDistance={90} itemStackDistance={26} baseScale={0.9} itemScale={0.03} smoothScroll={false}>
                <Cards />
              </ScrollStack>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
