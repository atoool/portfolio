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
  { title: 'Voicenotes', image: '/img/vn1.webp', alt: 'Voicenotes app screen: record new ideas, family moments, meetings and podcast takeaways' },
  { title: 'Buy Me a Coffee', image: '/img/bmc1.webp', alt: 'Buy Me a Coffee app screen' },
  { title: 'Biolink', image: '/img/biolink1.webp', alt: 'Biolink app screen' },
  { title: 'Wellness suite', image: '/img/fasting-rstream1.webp', alt: 'Intermittent fasting app screen' },
  { title: 'VCare Car Wash', image: '/img/vcare/34.webp', alt: 'VCare car-wash booking app screen' },
  { title: '30 Day Fitness', image: '/img/30day1.webp', alt: '30 day fitness workout plan screen' },
  { title: 'Mindfulness Coach', image: '/img/Mindful1.webp', alt: 'Mindfulness coach app screen' },
  { title: 'AR navigation', image: '/img/ar1.webp', alt: 'AR indoor navigation scanning screen' },
  { title: 'Learn Piano', image: '/img/piano1.webp', alt: 'Learn piano beginner tutorial app screen' },
  { title: 'Laser Defender', image: '/img/galaxyfighter1.webp', alt: 'Laser Defender space shooter game start screen' },
];

export const marquee = ['React Native', 'Expo', 'TypeScript', 'Swift', 'Kotlin', 'Reanimated', 'EAS', 'TanStack Query', 'Firebase'];

export const chapters = [
  { n: '00', title: 'Hello', q: 'Who is this, and why care?', href: '#top' },
  { n: '01', title: 'Origin', q: 'Where does the drive come from?', href: '#story' },
  { n: '02', title: 'Volume', q: 'Has he shipped broadly?', href: '#volume' },
  { n: '03', title: 'Scale', q: 'Can he carry a product?', href: '#scale' },
  { n: '04', title: 'Craft', q: 'How deep does he go?', href: '#craft' },
  { n: '05', title: 'Work', q: 'Show me.', href: '#work' },
  { n: '06', title: 'Ask Athul', q: 'Can I skip the scrolling?', href: '#ask' },
  { n: '07', title: 'Contact', q: 'What do I do next?', href: '#contact' },
];

export const featured = [
  {
    name: 'Voicenotes',
    sub: 'AI voice notes · iOS, Android',
    desc: 'Record ideas, meetings and moments, then ask your notes questions. Built solo from first architecture to production in two weeks. #1 Product of the Week and a Golden Kitty on Product Hunt.',
    tags: ['React Native', 'Expo', 'AI transcription', '100+ languages'],
    images: ['/img/vn2.webp', '/img/vn3.webp', '/img/vn1.webp', '/img/vn4.webp'],
  },
  {
    name: 'Buy Me a Coffee',
    sub: 'Creator monetisation · iOS, Android',
    desc: 'Supporters, memberships, posts and payments for creators, with a subscription architecture and payment integrations at production scale. Lead mobile engineer.',
    tags: ['React Native', 'Subscriptions', 'Payments'],
    images: ['/img/bmc1.webp', '/img/bmc2.webp', '/img/bmc3.webp'],
  },
  {
    name: 'Biolink',
    sub: 'Link-in-bio for creators · iOS, Android',
    desc: 'A creator app in the spirit of Linktree: profile customisation, link management, creator analytics and monetisation workflows.',
    tags: ['React Native', 'Analytics', 'Creator tools'],
    images: ['/img/biolink1.webp', '/img/biolink2.webp', '/img/biolink3.webp', '/img/biolink4.webp'],
  },
  {
    name: 'Wellness suite',
    sub: 'Fasting, fitness, mindfulness · TV',
    desc: 'A family of fasting, fitness, mindfulness and sleep apps built at Riafy for everyday routines, across Android, iOS and Android TV.',
    tags: ['React Native', 'Android TV', 'Subscriptions'],
    images: ['/img/fasting-rstream1.webp', '/img/Mindful1.webp', '/img/30day2.webp'],
  },
  {
    name: 'VCare Car Wash',
    sub: 'Car-wash booking · enterprise',
    desc: 'Customer booking, packages, add-ons and confirmation for a car-wash service. An enterprise React Native build delivered at Riafy.',
    tags: ['React Native', 'Booking', 'Enterprise'],
    images: ['/img/vcare/34.webp', '/img/vcare/22.webp'],
  },
  {
    name: 'Nesto Dubai',
    sub: 'E-commerce · enterprise',
    desc: 'The e-commerce mobile application for Nesto Dubai, delivered as an enterprise React Native solution at Riafy.',
    tags: ['React Native', 'E-commerce', 'Enterprise'],
    images: [],
  },
  {
    name: 'Indoor navigation',
    sub: 'AR wayfinding + web dashboard',
    desc: 'An augmented-reality wayfinding concept paired with a web dashboard that connects physical spaces, mapped destinations and guided movement.',
    tags: ['AR', 'React', 'Dashboard'],
    images: ['/img/ar1.webp', '/img/indoorDash1.webp'],
  },
  {
    name: 'UniqueAutoCorp',
    sub: 'Automotive web platform + admin',
    desc: 'A visual customer journey for automotive discovery, paired with an admin console for managing the experience behind it.',
    tags: ['React', 'Full stack', 'Admin console'],
    images: ['/img/uniqueuser0.webp', '/img/uniqueadmin0.webp'],
  },
];
