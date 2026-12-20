// Live apps: their official App Store screenshots (fetched 20 Dec 2026), unchanged, on the portfolio backdrop.
// Bio Link's two-part panorama (screens 3 and 4 on the store) is left out because each half looks cut off alone.
const store = (id, name, glow, images) => ({ id, name, frame: 'store', glow, screens: images.map((image) => ({ image, headline: [''] })) });

export default [
  store('voicenotes-ai', 'Voicenotes', '#1F5F4A', [1, 2, 3, 4, 5, 6, 7, 8].map((i) => `store/vn${i}.webp`)),
  store('buy-me-a-coffee', 'Buy Me a Coffee', '#FFDD00', ['store/bmc1.webp', 'store/bmc2.webp', 'store/bmc3.webp']),
  store('bio-link-app', 'Biolink', '#7C5CFF', ['store/biolink1.webp', 'store/biolink2.webp', 'store/biolink3.webp', 'store/biolink4.webp']),
];
