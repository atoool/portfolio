import { site } from './site';

export type Source = { title: string; publisher: string; href: string; excerpt?: string };

export type Answer = {
  id: string;
  keywords: string[];
  searched: string;
  text: string;
  sources: Source[];
};

const S = {
  voicenotes: { title: 'Voicenotes', publisher: 'Work · 01', href: '#work', excerpt: 'Built solo from first architecture to production in two weeks.' },
  bmc: { title: 'Buy Me a Coffee', publisher: 'Work · 02', href: '#work', excerpt: 'Subscriptions and payments at production scale.' },
  role: { title: 'Lead Mobile Engineer', publisher: 'Story · Scale', href: '#scale', excerpt: 'Buy Me a Coffee, Biolink and Voicenotes since 2022.' },
  riafy: { title: 'Riafy Technologies', publisher: 'Story · Volume', href: '#volume', excerpt: '25+ production apps across Android, iOS, Android TV and Huawei.' },
  bentura: { title: 'Bentura Technologies', publisher: 'Story · Origin', href: '#story', excerpt: 'Founder and product engineer, 2017 to 2018.' },
  native: { title: 'Native bridging', publisher: 'Craft', href: '#craft', excerpt: 'Apple Watch in Swift, WearOS in Kotlin and Compose.' },
  libs: { title: 'Custom libraries', publisher: 'Craft', href: '#craft', excerpt: 'FTP, gallery media list, connectivity, modified VLC.' },
  quality: { title: 'Quality and monitoring', publisher: 'Craft', href: '#craft', excerpt: 'Crashlytics, Sentry, Jest, accessibility, deep links.' },
  archive: { title: 'The archive', publisher: 'Work', href: '#work', excerpt: 'Apps, TV, games, desktop, backend and scripts.' },
  contact: { title: 'Contact', publisher: 'Contact', href: '#contact', excerpt: 'Email or LinkedIn.' },
};

export const answers: Answer[] = [
  {
    id: 'strongest',
    keywords: ['strongest', 'best', 'proud', 'voicenotes', 'react native', 'project', 'projects', 'work', 'impressive', 'shipped', 'product'],
    searched: 'case studies, experience',
    text: 'Voicenotes. Athul designed and built it on his own, from first architecture to production in two weeks, and it now serves 1,000,000+ users. It reached #1 Product of the Week on Product Hunt and won a Golden Kitty. For scale inside a team, look at Buy Me a Coffee, where he leads the mobile app, including subscriptions and payments.',
    sources: [S.voicenotes, S.bmc, S.role],
  },
  {
    id: 'native',
    keywords: ['native', 'swift', 'kotlin', 'watch', 'wearos', 'android', 'ios', 'compose', 'swiftui', 'bridge', 'module'],
    searched: 'craft, experience',
    text: 'Yes. He shipped a standalone Apple Watch app in Swift and a native WearOS app in Kotlin with Jetpack Compose, both connected to the React Native app through native modules. He has also written four React Native libraries when npm had no answer.',
    sources: [S.native, S.libs, S.role],
  },
  {
    id: 'libs',
    keywords: ['library', 'libraries', 'custom', 'ftp', 'vlc', 'plugin', 'npm', 'connectivity', 'gallery'],
    searched: 'craft',
    text: 'Four custom React Native libraries: an FTP connection, a device gallery media list, a network connectivity plugin and a modified VLC player. Each was built because nothing on npm covered the feature.',
    sources: [S.libs, S.native],
  },
  {
    id: 'experience',
    keywords: ['experience', 'background', 'career', 'history', 'years', 'journey', 'timeline', 'story', 'worked', 'companies', 'riafy', 'bentura'],
    searched: 'story, experience',
    text: 'Seven-plus years in mobile, in three chapters. Founder and product engineer at Bentura Technologies (2017 to 2018). Software engineer at Riafy (2019 to 2022), where he shipped 25+ production apps across Android, iOS, Android TV and Huawei. Lead Mobile Engineer since 2022 across Buy Me a Coffee, Biolink and Voicenotes.',
    sources: [S.bentura, S.riafy, S.role],
  },
  {
    id: 'stack',
    keywords: ['skills', 'stack', 'tech', 'technology', 'tools', 'typescript', 'expo', 'zustand', 'redux', 'query', 'reanimated', 'state', 'framework'],
    searched: 'craft, work',
    text: 'React Native and Expo with TypeScript, plus Swift and Kotlin where native is needed. State and data with Zustand, TanStack Query, Redux Toolkit and MobX, motion with Reanimated, and delivery through GitHub Actions, EAS Build and OTA updates.',
    sources: [S.native, S.quality, S.role],
  },
  {
    id: 'quality',
    keywords: ['quality', 'testing', 'test', 'crash', 'monitoring', 'sentry', 'crashlytics', 'accessibility', 'deep', 'links', 'release', 'ci', 'cd'],
    searched: 'craft',
    text: 'Releases are watched with Firebase Crashlytics and Sentry, and used to cut crash frequency release over release. Testing uses Jest, with accessibility, deep links and universal links, A/B testing and scheduled Expo and React Native upgrades.',
    sources: [S.quality, S.role],
  },
  {
    id: 'archive',
    keywords: ['tv', 'game', 'games', 'unity', 'desktop', 'electron', 'backend', 'scripts', 'archive', 'older', 'other', 'more', 'else'],
    searched: 'work archive',
    text: 'The archive keeps the rest: mobile apps, web apps, Android TV apps, Unity games, desktop apps, backend scripts and hosting experiments. Search it in the Work section.',
    sources: [S.archive, S.riafy],
  },
  {
    id: 'contact',
    keywords: ['contact', 'hire', 'hiring', 'email', 'reach', 'talk', 'available', 'availability', 'linkedin', 'github', 'collaborate', 'role', 'job'],
    searched: 'contact',
    text: `The quickest way is email at ${site.email}, or LinkedIn. He replies to every email.`,
    sources: [S.contact],
  },
];

export const fallback: Answer = {
  id: 'fallback',
  keywords: [],
  searched: 'everything on this site',
  text: `That one is not on this site, and I only answer from what is. Try asking about a project, native work, tooling, experience, or how to get in touch. For anything else, email ${site.email}.`,
  sources: [S.contact, S.archive],
};

const tokens = (s: string) => s.toLowerCase().replace(/[^a-z0-9+# ]/g, ' ').split(/\s+/).filter(Boolean);

export function answer(question: string): Answer {
  const q = ' ' + tokens(question).join(' ') + ' ';
  let best = fallback;
  let top = 0;
  for (const a of answers) {
    const score = a.keywords.reduce((n, k) => n + (q.includes(' ' + k + ' ') || (k.length > 4 && q.includes(k)) ? 1 : 0), 0);
    if (score > top) {
      top = score;
      best = a;
    }
  }
  return best;
}

export const suggestions = ['What is his strongest React Native work?', 'Does he write native code?', 'How does he keep releases stable?', 'How do I get in touch?'];
