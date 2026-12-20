import { screens } from './screens';

export const site = {
  name: 'Athul Mohan',
  role: 'Lead Mobile Engineer',
  email: 'athulmohan.mail@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/athul-mohan-223571146/',
    github: 'https://github.com/atoool',
    coffee: 'https://buymeacoffee.com/athulmohan',
  },
  nav: [
    { label: 'Story', href: '#story' },
    { label: 'Craft', href: '#craft' },
    { label: 'Work', href: '#work' },
    { label: 'Ask', href: '#ask' },
    { label: 'Contact', href: '#contact' },
  ],
} as const;

export const heroCards = [
  { title: 'Voicenotes', image: screens['voicenotes-ai'][0], alt: 'Voicenotes app screen: a place to dump your thoughts' },
  { title: 'Buy Me a Coffee', image: screens['buy-me-a-coffee'][0], alt: 'Buy Me a Coffee creator stats screen' },
  { title: 'Biolink', image: screens['bio-link-app'][0], alt: 'Biolink link-in-bio app screen' },
  { title: 'Fasting Coach', image: screens['intermittent-fasting-app'][0], alt: 'Fasting coach timer screen' },
  { title: 'VCare Car Wash', image: screens['vcare-app-car-wash'][0], alt: 'VCare car-wash package selection screen' },
  { title: 'Nesto Dubai', image: screens['nesto-dubai'][0], alt: 'Nesto Dubai grocery home screen' },
  { title: '30 Day Fitness', image: screens['30-day-fitness-workout-ios'][0], alt: '30 day fitness plan screen' },
  { title: 'NaviGO', image: screens['ar-indoor-navigation'][0], alt: 'AR indoor navigation screen' },
  { title: 'Relax Meditation', image: screens['relax-meditation-sleep-coach'][1], alt: 'Guided breathing screen' },
  { title: 'Laser Defender', image: screens['laser-defender'][0], alt: 'Laser Defender start screen' },
];

export const marquee = ['React Native', 'Expo', 'TypeScript', 'Swift', 'Kotlin', 'Reanimated', 'EAS', 'TanStack Query', 'Firebase'];

export const chapters = [
  { n: '00', title: 'Hello', q: 'Who is this, and why care?', href: '#top' },
  { n: '01', title: 'Origin', q: 'Where does the drive come from?', href: '#story' },
  { n: '02', title: 'Volume', q: 'Has he shipped broadly?', href: '#volume' },
  { n: '03', title: 'Scale', q: 'Can he carry a product?', href: '#scale' },
  { n: '04', title: 'Craft', q: 'How deep does he go?', href: '#craft' },
  { n: '05', title: 'Work', q: 'Show me.', href: '#work' },
  { n: '06', title: 'Under the hood', q: 'What exactly did he build?', href: '#hood' },
  { n: '07', title: 'Ask Athul', q: 'Can I skip the scrolling?', href: '#ask' },
  { n: '08', title: 'Contact', q: 'What do I do next?', href: '#contact' },
];

export const featured = [
  {
    name: 'Voicenotes',
    sub: 'AI voice notes · iOS, Android',
    desc: 'Record ideas, meetings and moments, then ask your notes questions. Built solo from first architecture to production in two weeks. #1 Product of the Week and a Golden Kitty on Product Hunt.',
    tags: ['React Native', 'Expo', 'AI transcription', '100+ languages'],
    images: screens['voicenotes-ai'],
  },
  {
    name: 'Buy Me a Coffee',
    sub: 'Creator monetisation · iOS, Android',
    desc: 'Supporters, memberships, posts and payments for creators, with a subscription architecture and payment integrations at production scale. Lead mobile engineer.',
    tags: ['React Native', 'Subscriptions', 'Payments'],
    images: screens['buy-me-a-coffee'],
  },
  {
    name: 'Biolink',
    sub: 'Link-in-bio for creators · iOS, Android',
    desc: 'A creator app in the spirit of Linktree: profile customisation, link management, creator analytics and monetisation workflows.',
    tags: ['React Native', 'Analytics', 'Creator tools'],
    images: screens['bio-link-app'],
  },
  {
    name: 'Wellness suite',
    sub: 'Fasting, fitness, mindfulness · TV',
    desc: 'A family of fasting, fitness, mindfulness and sleep apps built at Riafy for everyday routines, across Android, iOS and Android TV.',
    tags: ['React Native', 'Android TV', 'Subscriptions'],
    images: [...screens['intermittent-fasting-app'], screens['30-day-fitness-workout-ios'][0], screens['mindfulness-coach-relax-calm'][0], screens['relax-meditation-sleep-coach'][1]],
  },
  {
    name: 'VCare Car Wash',
    sub: 'Car-wash booking · enterprise',
    desc: 'Customer booking, packages, add-ons and confirmation for a car-wash service. An enterprise React Native build delivered at Riafy.',
    tags: ['React Native', 'Booking', 'Enterprise'],
    images: screens['vcare-app-car-wash'],
  },
  {
    name: 'Nesto Dubai',
    sub: 'E-commerce · enterprise',
    desc: 'The e-commerce mobile application for Nesto Dubai, delivered as an enterprise React Native solution at Riafy.',
    tags: ['React Native', 'E-commerce', 'Enterprise'],
    images: screens['nesto-dubai'],
  },
  {
    name: 'Indoor navigation',
    sub: 'AR wayfinding + web dashboard',
    desc: 'An augmented-reality wayfinding concept paired with a web dashboard that connects physical spaces, mapped destinations and guided movement.',
    tags: ['AR', 'React', 'Dashboard'],
    images: [...screens['ar-indoor-navigation'], ...screens['indoor-map-dashboard']],
  },
  {
    name: 'UniqueAutoCorp',
    sub: 'Automotive web platform + admin',
    desc: 'A visual customer journey for automotive discovery, paired with an admin console for managing the experience behind it.',
    tags: ['React', 'Full stack', 'Admin console'],
    images: [...screens['uniqueautocorp-user-web-app'], ...screens['uniqueautocorp-admin-console']],
  },
];
