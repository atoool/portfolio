import { useEffect, useRef, useState } from 'react';
import SignalOrb from '@/components/reactbits/SignalOrb';
import CallChip from '@/components/reactbits/CallChip';
import SourceStack from '@/components/reactbits/SourceStack';
import BlurText from '@/components/reactbits/BlurText';
import PromptBar from '@/components/reactbits/PromptBar';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import { answer, suggestions, type Answer } from '@/data/copilot';
import { useReducedMotion } from '@/lib/hooks';

type Turn = { q: string; a: Answer; phase: 'searching' | 'done' };

export default function Ask() {
  const reduced = useReducedMotion();
  const [turns, setTurns] = useState<Turn[]>([]);
  const timers = useRef<number[]>([]);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: reduced ? 'auto' : 'smooth' });
  }, [turns, reduced]);

  const ask = (q: string) => {
    const text = q.trim();
    if (!text) return;
    const a = answer(text);
    const idx = turns.length;
    setTurns((t) => [...t, { q: text, a, phase: 'searching' }]);
    const id = window.setTimeout(() => setTurns((t) => t.map((x, i) => (i === idx ? { ...x, phase: 'done' } : x))), reduced ? 0 : 1100);
    timers.current.push(id);
  };

  const last = turns[turns.length - 1];
  const orb = !last ? 'idle' : last.phase === 'searching' ? 'thinking' : 'speaking';

  return (
    <section id="ask" className="relative px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <AnimatedContent distance={40} duration={0.8}>
          <p className="eyebrow">Chapter 06 · Ask Athul</p>
          <h2 className="mt-5 text-[clamp(36px,5vw,68px)] font-medium leading-[1] tracking-[-0.035em]">
            The portfolio that <span className="serif-accent">answers back.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            Skip the scroll. Ask about projects, skills or how to get in touch and get an answer written from the CV, with the sections it used shown underneath so you can check it.
          </p>
          <p className="mt-3 text-sm text-muted/80">Curated, not generative: no account, and nothing leaves your browser.</p>
          <div className="mt-8">
            <p className="eyebrow !text-muted">Try one</p>
            <ul className="m-0 mt-3 flex list-none flex-col items-start gap-2 p-0">
              {suggestions.map((s) => (
                <li key={s}>
                  <button onClick={() => ask(s)} className="rounded-full border border-white/20 px-4 py-2 text-left text-sm text-soft transition hover:border-paper hover:bg-paper hover:text-ink">
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedContent>

        <AnimatedContent distance={40} duration={0.8} delay={0.1}>
          <div className="flex h-[620px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-card/80 backdrop-blur">
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <SignalOrb state={orb} size={40} color="#FF5A1F" highlight="#FFB08A" />
              <div>
                <div className="text-sm font-medium">Ask Athul</div>
                <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-muted"><span className="size-1.5 rounded-full bg-ok" />Answers from this site</div>
              </div>
            </div>

            <div ref={scroller} className="flex-1 space-y-6 overflow-y-auto px-5 py-6" aria-live="polite">
              {turns.length === 0 && <p className="text-sm text-muted">Pick a question on the left, or type your own below.</p>}
              {turns.map((t, i) => (
                <div key={i} className="space-y-4">
                  <div className="ml-auto w-fit max-w-[85%] rounded-2xl bg-paper px-4 py-2.5 text-sm text-ink">{t.q}</div>
                  <CallChip icon="search" name="Searched" argument={t.a.searched} status={t.phase === 'searching' ? 'running' : 'done'} expectedMs={1000} />
                  {t.phase === 'done' && (
                    <div className="space-y-4">
                      <div className="text-[15px] leading-relaxed text-soft">
                        {reduced ? t.a.text : <BlurText text={t.a.text} animateBy="words" delay={18} stepDuration={0.25} />}
                      </div>
                      <SourceStack sources={t.a.sources.map((s) => ({ title: s.title, publisher: s.publisher, href: s.href, excerpt: s.excerpt }))} label="Sections" width={360} newTab={false} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 p-4 [&_button[aria-label='Add_files_and_sources']]:hidden">
              <PromptBar placeholder="Ask about projects, skills or contact" sources={[]} commands={[]} models={[]} efforts={[]} width={640} onSend={(text) => ask(text)} />
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
