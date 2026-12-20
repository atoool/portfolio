import type { ReactNode } from 'react';
import MagicBento, { type MagicBentoItem } from '@/components/reactbits/MagicBento';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import Folder from '@/components/reactbits/Folder';
import CountUp from '@/components/reactbits/CountUp';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import { useIsMobile, useReducedMotion } from '@/lib/hooks';

const Chips = ({ items }: { items: string[] }) => (
  <div className="flex flex-wrap gap-1.5">
    {items.map((t) => (
      <span key={t} className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[11px] text-soft">{t}</span>
    ))}
  </div>
);

const Watches = () => (
  <div className="flex items-center gap-5" aria-label="Apple Watch and WearOS app faces">
    <div className="grid size-[104px] place-items-center rounded-[28px] border border-white/15 bg-black/60">
      <svg viewBox="0 0 80 80" className="size-[76px]" aria-hidden>
        <circle cx="40" cy="40" r="30" fill="none" stroke="#2a2a2d" strokeWidth="7" />
        <circle cx="40" cy="40" r="30" fill="none" stroke="#FF5A1F" strokeWidth="7" strokeLinecap="round" strokeDasharray="130 190" transform="rotate(-90 40 40)" />
        <text x="40" y="44" textAnchor="middle" fontSize="11" fill="#F2EEE5" fontFamily="Geist Mono Variable, monospace">Swift</text>
      </svg>
    </div>
    <div className="grid size-[104px] place-items-center rounded-full border border-white/15 bg-black/60">
      <svg viewBox="0 0 80 80" className="size-[80px]" aria-hidden>
        <circle cx="40" cy="40" r="31" fill="none" stroke="#2a2a2d" strokeWidth="6" />
        <circle cx="40" cy="40" r="31" fill="none" stroke="#6EE7B7" strokeWidth="6" strokeLinecap="round" strokeDasharray="150 200" transform="rotate(-60 40 40)" />
        <text x="40" y="38" textAnchor="middle" fontSize="8.5" fill="#F2EEE5" fontFamily="Geist Mono Variable, monospace">Kotlin</text>
        <text x="40" y="49" textAnchor="middle" fontSize="8.5" fill="#F2EEE5" fontFamily="Geist Mono Variable, monospace">Compose</text>
      </svg>
    </div>
    <p className="m-0 hidden font-mono text-[11px] leading-5 text-muted sm:block">iOS · SwiftUI<br />Android · Jetpack Compose<br />Bridge · native modules</p>
  </div>
);

const ShipLoop = () => (
  <ol className="relative m-0 list-none space-y-2.5 p-0 pl-5 text-sm text-soft">
    <span aria-hidden className="absolute left-[3px] top-1 bottom-1 w-px bg-white/15" />
    <span aria-hidden className="ship-dot absolute left-0 size-[7px] rounded-full bg-signal" />
    {['GitHub Actions CI/CD', 'EAS Build', 'OTA updates', 'App Store and Google Play'].map((s) => (
      <li key={s}>{s}</li>
    ))}
  </ol>
);

// Newest first. The folder shows the six most recent; the rest are in the archive.
const libs = [
  { title: 'Wear token bridge', description: 'Hands the signed-in session from phone to the WearOS app' },
  { title: 'Background upload', description: 'Uploads recordings in an Android background job' },
  { title: 'Theme preference', description: 'Native light and dark theming, down to the nav bar' },
  { title: 'IME bridge', description: 'Links the app to its Android dictation keyboard' },
  { title: 'Share receiver', description: 'Receives files, text and links shared from other apps' },
  { title: 'Mic availability', description: 'Knows when another app takes the microphone' },
  { title: 'Audio duration', description: 'Reads audio length natively from file and content URIs' },
  { title: 'Native recorder', description: 'Foreground-service WAV recorder that survives backgrounding' },
  { title: 'FTP connection', description: 'React Native FTP connection library' },
  { title: 'Device gallery media list', description: 'Fetches gallery media from the device' },
  { title: 'Network connectivity plugin', description: 'Connectivity state for React Native' },
  { title: 'Modified VLC player', description: 'A modified VLC player plugin' },
];

const Libraries = () => (
  <div className="flex h-full min-h-0 flex-col justify-between gap-2 p-1 sm:flex-row sm:items-center">
    <div className="max-w-[240px]">
      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-signal-soft">Built when npm did not have it</span>
      <h3 className="mt-2 text-xl font-medium leading-tight">{libs.length} custom native modules and libraries.</h3>
      <p className="mt-2 text-sm text-muted">Newest first: Android and WearOS modules for Voicenotes. Tap the folder to open the latest six.</p>
    </div>
    <div className="relative mx-auto h-[150px] w-[220px] sm:mx-0">
      <div className="absolute inset-0 grid place-items-center">
        <Folder items={libs} label="Libraries" color="#FF5A1F" paperColor="#F2EEE5" size={0.8} layout="spread" openOn="click" theme="dark" />
      </div>
    </div>
  </div>
);

type Tile = { label: string; title: string; description?: string; visual?: ReactNode; wide?: boolean; tall?: boolean; custom?: ReactNode };

const tiles: Tile[] = [
  {
    label: 'Native bridging',
    title: 'A watch on your wrist, a codebase you can share.',
    description: 'A standalone Apple Watch app in Swift and a native WearOS app in Kotlin and Jetpack Compose, connected to the React Native app through native modules.',
    visual: <Watches />,
    wide: true,
    tall: true,
  },
  {
    label: 'Integrations',
    title: '',
    description: 'production SDKs: analytics, subscriptions, payments, AI infrastructure, push (FCM, Notifee).',
    visual: <div className="font-serif text-6xl leading-none"><CountUp to={20} suffix="+" /></div>,
  },
  { label: 'Ship loop', title: '', visual: <ShipLoop /> },
  {
    label: 'In production',
    title: 'Watched, not hoped for.',
    description: 'Continuous monitoring with Firebase Crashlytics and Sentry, used to cut crash frequency release over release.',
  },
  {
    label: 'State and motion',
    title: '',
    visual: <Chips items={['Zustand', 'TanStack Query', 'Redux Toolkit', 'MobX', 'Reanimated', 'React Navigation']} />,
  },
  { label: '', title: '', wide: true, custom: <Libraries /> },
  {
    label: 'Quality',
    title: 'Tested, accessible, linkable.',
    description: 'Jest, accessibility, deep links and universal links, A/B testing, and Expo and React Native upgrades done on schedule.',
  },
  {
    label: 'Workflow',
    title: 'AI-assisted, reviewed by people.',
    description: 'Cursor, GitHub Copilot, Claude and Codex in daily use, with code review and agile delivery around them.',
  },
];

export default function Craft() {
  const mobile = useIsMobile();
  const reduced = useReducedMotion();

  const items: MagicBentoItem[] = tiles.map((t, i) => ({
    id: i,
    label: t.label || undefined,
    title: t.title || undefined,
    description: t.description,
    visual: t.visual,
    content: t.custom,
    colSpan: t.wide ? 2 : 1,
    rowSpan: t.tall ? 2 : 1,
  }));

  return (
    <section id="craft" className="relative px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-7xl">
        <AnimatedContent distance={40} duration={0.8}>
          <p className="eyebrow">Chapter 04 · Craft</p>
          <h2 className="mt-5 max-w-4xl text-[clamp(36px,5.4vw,76px)] font-medium leading-[1] tracking-[-0.035em]">
            Cross-platform on the surface. <span className="serif-accent">Native underneath.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-muted">The things I reach for when a feature needs more than what is on npm.</p>
        </AnimatedContent>

        <div className="mt-14">
          {mobile ? (
            <div className="grid gap-3">
              {tiles.map((t, i) => (
                <SpotlightCard key={i} spotlightColor="rgba(255,90,31,0.22)" className="rounded-[20px] border border-white/10 bg-card p-5">
                  {t.custom ?? (
                    <>
                      {t.label && <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-signal-soft">{t.label}</span>}
                      {t.title && <h3 className="mt-2 text-xl font-medium leading-tight">{t.title}</h3>}
                      {t.visual && <div className="mt-3">{t.visual}</div>}
                      {t.description && <p className="mt-3 text-sm leading-relaxed text-muted">{t.description}</p>}
                    </>
                  )}
                </SpotlightCard>
              ))}
            </div>
          ) : (
            <MagicBento items={items} columns={4} rowHeight={236} gap={14} radius={22} theme="dark" glowColor="#FF5A1F" textAutoHide={false} enableSpotlight enableBorderGlow disableAnimations={reduced} />
          )}
        </div>
      </div>
    </section>
  );
}
