// Live apps: their official store screenshots, unchanged, on the portfolio backdrop.
const store = (id, name, glow, images) => ({ id, name, frame: 'store', glow, screens: images.map((image) => ({ image, headline: [''] })) });

export default [
  store('voicenotes-ai', 'Voicenotes', '#1F5F4A', ['store/vn1.webp', 'store/vn2.webp', 'store/vn3.webp', 'store/vn4.webp']),
  store('buy-me-a-coffee', 'Buy Me a Coffee', '#FFDD00', ['store/bmc1.webp', 'store/bmc2.webp', 'store/bmc3.webp']),
  store('bio-link-app', 'Biolink', '#7C5CFF', ['store/biolink1.webp', 'store/biolink2.webp', 'store/biolink3.webp', 'store/biolink4.webp']),
];
