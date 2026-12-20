import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import { beyond, builds, type BuildApp } from '@/data/builds';
import { useCanHover } from '@/lib/hooks';

const MAIN = new Set(['voicenotes', 'bmc', 'bmc-web', 'biolink', 'pairplay', 'windock']);
// The headline tools recruiters search for. Each one also matches the more specific
// chips listed with it, so "Firebase" finds Remote Config, App Check and the rest.
type Headline = { name: string; also?: string[] };
const groups: { label: string; tools: Headline[] }[] = [
  {
    label: 'Mobile',
    tools: [
      { name: 'React Native' },
      { name: 'Expo', also: ['Expo SDK', 'Expo Router', 'Expo Notifications', 'expo-audio', 'expo-video', 'expo-print', 'expo-secure-store', 'expo-sqlite', 'expo-localization', 'Document Picker', 'Media Library', 'Store Review', 'WebBrowser'] },
      { name: 'TypeScript' },
      { name: 'New Architecture' },
      { name: 'Reanimated', also: ['Gesture Handler', 'Lottie'] },
      { name: 'React Query' },
      { name: 'Redux Toolkit', also: ['Redux Persist', 'MobX'] },
    ],
  },
  {
    label: 'Native',
    tools: [
      { name: 'Kotlin', also: ['Foreground Service', 'AudioRecord', 'MediaCodec', 'MediaMuxer', 'WorkManager', 'Android IME', 'Android Intents', 'App Widgets', 'OkHttp', 'Room'] },
      { name: 'Swift', also: ['Objective-C', 'AVFoundation', 'Keychain', 'Share Extension', 'App Groups'] },
      { name: 'SwiftUI' },
      { name: 'Jetpack Compose' },
      { name: 'Expo Modules', also: ['Expo Config Plugins'] },
      { name: 'Wear OS', also: ['Wear Tiles', 'Complications', 'Data Layer API'] },
      { name: 'Android TV', also: ['D-pad focus'] },
      { name: 'ARKit / ARCore', also: ['ARKit', 'ARCore', 'AR'] },
    ],
  },
  {
    label: 'Realtime and backend',
    tools: [
      { name: 'WebSocket' },
      { name: 'WebRTC' },
      { name: 'Agora' },
      { name: 'ffmpeg-kit' },
      { name: 'Firebase', also: ['Firebase Analytics', 'Firebase App Check', 'Firebase Cloud Messaging', 'Firebase Performance', 'Firebase Realtime Database', 'Firebase Remote Config'] },
      { name: 'Node.js' },
      { name: 'REST APIs', also: ['REST', 'Webhooks', 'Axios', 'Streaming API'] },
      { name: 'PHP', also: ['CodeIgniter'] },
    ],
  },
  {
    label: 'Payments and sign-in',
    tools: [
      { name: 'RevenueCat' },
      { name: 'In-app purchases', also: ['StoreKit', 'Google Play Billing', 'Superwall', 'Recurring payments', 'Payment gateway', 'Payoneer'] },
      { name: 'OAuth and social sign-in', also: ['OAuth', 'Google Sign-In', 'Sign in with Apple', 'Facebook SDK', 'JWT'] },
    ],
  },
  {
    label: 'Tooling and quality',
    tools: [
      { name: 'EAS Build / Update', also: ['EAS Build', 'EAS Update', 'EAS Submit'] },
      { name: 'Sentry' },
      { name: 'PostHog', also: ['AppsFlyer'] },
      { name: 'Jest' },
      { name: 'XCTest', also: ['XCUITest'] },
      { name: 'Tailwind CSS' },
      { name: 'Accessibility' },
    ],
  },
];

const headlines = groups.flatMap((g) => g.tools);
const headlineOf = new Map<string, string>();
for (const h of headlines) for (const t of [h.name, ...(h.also ?? [])]) headlineOf.set(t, h.name);
/** The chips a filter matches: a headline and everything it covers, or one specific chip. */
const matchSet = (f: string) => {
  const h = headlines.find((x) => x.name === f);
  return new Set(h ? [h.name, ...(h.also ?? [])] : [f]);
};
const usesTool = (a: BuildApp, set: Set<string>) => a.stack.some((t) => set.has(t)) || a.items.some((it) => it.tech.some((t) => set.has(t)));
const appCount = new Map(headlines.map((h) => [h.name, builds.filter((a) => usesTool(a, matchSet(h.name))).length]));

function Tech({ items, active, onPick }: { items: string[]; active: Set<string> | null; onPick: (t: string) => void }) {
  return (
    <span className="mt-2 flex flex-wrap gap-1.5">
      {items.map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => onPick(t)}
          aria-pressed={!!active?.has(t)}
          className={`rounded-full border px-2 py-0.5 font-mono text-[10.5px] leading-5 transition-colors ${
            active?.has(t) ? 'border-signal bg-signal text-ink' : 'border-white/12 text-muted hover:border-signal/50 hover:text-signal-text'
          }`}
        >
          {t}
        </button>
      ))}
    </span>
  );
}

function ToolChip({ name, n, on, onClick }: { name: string; n: number; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[12px] transition-colors ${
        on ? 'border-signal bg-signal text-ink' : 'border-white/15 text-soft hover:border-signal/60 hover:text-signal-text'
      }`}
    >
      {name}
      <span className={`ml-1.5 ${on ? 'text-ink/60' : 'text-muted'}`}>{n}</span>
    </button>
  );
}

function AppCard({ app, active, label, onPick, onOpen, compact }: { app: BuildApp; active: Set<string> | null; label: string | null; onPick: (t: string) => void; onOpen: (a: BuildApp) => void; compact?: boolean }) {
  const hover = useCanHover();
  const matched = active ? app.items.filter((it) => it.tech.some((t) => active.has(t))) : [];
  const shown = matched.length ? matched : app.top.map((i) => app.items[i]);
  const dim = active !== null && !usesTool(app, active);
  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className={`${compact ? 'text-xl' : 'text-2xl'} font-medium tracking-tight`}>{app.name}</h3>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{app.role} · {app.years}</p>
        </div>
        {app.status && <span className="shrink-0 rounded-full border border-ok/40 px-2.5 py-1 font-mono text-[10.5px] text-ok">{app.status}</span>}
      </div>
      {!compact && (
        <p className="mt-3 font-mono text-[12px] text-signal-text">
          {app.stack.map((t, i) => (
            <span key={t}>{i > 0 && ' · '}<span className={active?.has(t) ? 'rounded bg-signal px-1 text-ink' : ''}>{t}</span></span>
          ))}
        </p>
      )}
      {dim ? (
        <p className="mt-4 text-sm text-muted">No {label} here.</p>
      ) : (
        <ul className="m-0 mt-4 list-none space-y-3.5 p-0">
          {shown.map((it) => (
            <li key={it.t} className="text-[15px] leading-snug text-soft">
              {it.t}
              <Tech items={it.tech} active={active} onPick={onPick} />
            </li>
          ))}
        </ul>
      )}
      {app.items.length > shown.length && (
        <button type="button" onClick={() => onOpen(app)} className="mt-5 font-mono text-[12px] text-signal-soft underline-offset-4 hover:underline">
          See all {app.items.length} →
        </button>
      )}
    </>
  );
  const cls = `h-full rounded-[22px] border border-white/10 bg-card ${compact ? 'p-5' : 'p-6 md:p-7'} transition-opacity duration-300 ${dim ? 'opacity-35' : ''}`;
  return hover ? (
    <SpotlightCard spotlightColor="rgba(255,90,31,0.16)" className={cls}>{body}</SpotlightCard>
  ) : (
    <div className={cls}>{body}</div>
  );
}

function AllDialog({ app, active, onPick, onClose }: { app: BuildApp | null; active: Set<string> | null; onPick: (t: string) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (app && !d.open) d.showModal();
    if (!app && d.open) d.close();
  }, [app]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={app ? `Everything I built in ${app.name}` : undefined}
      className="m-auto w-[min(820px,94vw)] max-h-[90vh] overflow-hidden rounded-[28px] border border-white/10 bg-card p-0 text-paper backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      {app && (
        <div className="flex max-h-[90vh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-white/10 p-6">
            <div>
              <p className="eyebrow">{app.role} · {app.stack.join(' · ')}</p>
              <h3 className="mt-1 text-3xl font-medium tracking-tight">{app.name}</h3>
            </div>
            <button onClick={onClose} aria-label="Close" className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 text-lg transition hover:bg-white/10">✕</button>
          </div>
          <ol className="m-0 list-none space-y-4 overflow-y-auto p-6">
            {app.items.map((it, i) => (
              <li key={it.t} className="grid grid-cols-[2.2rem_1fr] text-[15px] leading-snug text-soft">
                <span className="font-mono text-[12px] text-muted">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  {it.t}
                  <Tech items={it.tech} active={active} onPick={(t) => { onPick(t); onClose(); }} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </dialog>
  );
}

export default function UnderTheHood() {
  const [filter, setFilter] = useState<string | null>(null);
  const [open, setOpen] = useState<BuildApp | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // A chip on a feature line selects its headline tool when it has one.
  const pick = (t: string) => {
    const f = headlineOf.get(t) ?? t;
    setFilter((cur) => (cur === f ? null : f));
  };
  const active = useMemo(() => (filter ? matchSet(filter) : null), [filter]);
  const hits = useMemo(() => (active ? builds.filter((a) => usesTool(a, active)).length : null), [active]);
  const extra = filter && !appCount.has(filter) ? filter : null;

  const main = builds.filter((a) => MAIN.has(a.id));
  const more = builds.filter((a) => !MAIN.has(a.id));

  return (
    <section id="hood" ref={sectionRef} className="relative px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-7xl">
        <AnimatedContent distance={40} duration={0.8}>
          <p className="eyebrow">Chapter 06 · Under the hood</p>
          <h2 className="mt-5 max-w-4xl text-[clamp(36px,5.4vw,76px)] font-medium leading-[1] tracking-[-0.035em]">
            What I built, <span className="serif-accent">and what with.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-muted">The features I built inside each app, and the libraries, APIs and tools behind them. Pick a tool to see everywhere I used it.</p>
        </AnimatedContent>

        <div className="sticky top-[68px] z-20 -mx-5 mt-12 border-y border-white/10 bg-ink/90 px-5 py-3 backdrop-blur-md md:static md:mx-0 md:rounded-[22px] md:border md:bg-card/60 md:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="eyebrow !text-muted">Toolbox · tap a tool · number of apps</p>
            <p aria-live="polite" className="font-mono text-[12px] text-soft">
              {hits !== null ? (
                <>
                  {filter}: used in {hits} {hits === 1 ? 'app' : 'apps'}
                  <button type="button" onClick={() => setFilter(null)} className="ml-3 text-signal-soft underline-offset-4 hover:underline">Clear</button>
                </>
              ) : (
                'Pick a tool'
              )}
            </p>
          </div>
          <div className="-mx-5 mt-3 flex gap-1.5 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:grid md:gap-x-4 md:gap-y-2.5 md:overflow-visible md:px-0 lg:grid-cols-[170px_1fr]">
            {extra && <ToolChip name={extra} n={hits ?? 0} on onClick={() => setFilter(null)} />}
            {groups.map((g) => (
              <Fragment key={g.label}>
                <span className="shrink-0 self-center whitespace-nowrap pl-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted md:pl-0 lg:pt-0.5">{g.label}</span>
                <span className="flex shrink-0 gap-1.5 md:flex-wrap">
                  {g.tools.map((h) => (
                    <ToolChip key={h.name} name={h.name} n={appCount.get(h.name) ?? 0} on={filter === h.name} onClick={() => pick(h.name)} />
                  ))}
                </span>
              </Fragment>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {main.map((a) => (
            <AppCard key={a.id} app={a} active={active} label={filter} onPick={pick} onOpen={setOpen} />
          ))}
        </div>

        <p className="eyebrow mt-14 !text-muted">Earlier, at Riafy and beyond</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((a) => (
            <AppCard key={a.id} app={a} active={active} label={filter} onPick={pick} onOpen={setOpen} compact />
          ))}
        </div>

        <div className="mt-20">
          <p className="eyebrow">Beyond code</p>
          <h3 className="mt-3 text-3xl font-medium tracking-tight md:text-4xl">The work around the work.</h3>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {beyond.map((b) => (
              <div key={b.title} className="rounded-[22px] border border-white/10 p-5">
                <h4 className="text-lg font-medium">{b.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{b.text}</p>
                <span className="mt-3 flex flex-wrap gap-1.5">
                  {b.tech.map((t) => <span key={t} className="rounded-full border border-white/12 px-2 py-0.5 font-mono text-[10.5px] leading-5 text-muted">{t}</span>)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <AllDialog app={open} active={active} onPick={pick} onClose={() => setOpen(null)} />
    </section>
  );
}
