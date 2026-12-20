import { h, ic, art, progress } from '../kit.mjs';

// Riafy's Android TV learning apps share one shell: a hero, a row of courses, a row of lessons.
// Designed at 1280×720.
const tvApp = ({ id, name, acc, accfg = '#0B0B0C', hero, rows, headline }) => ({
  id,
  name,
  frame: 'tv',
  theme: { mode: 'dark', acc, accfg, bg: '#0B0B0C' },
  screens: [
    {
      headline,
      body: h`<div style="position:absolute;inset:0;background:radial-gradient(70% 90% at 80% 10%, ${hero.a}66, transparent 60%), linear-gradient(180deg, #0B0B0C 0%, #0B0B0C 100%)"></div>
      <div style="position:absolute;right:0;top:0;width:640px;height:420px;-webkit-mask-image:linear-gradient(to left,#000 40%,transparent);mask-image:linear-gradient(to left,#000 40%,transparent)">${art(hero.a, hero.b, hero.icon, { h: 420, r: 0, iconSize: 150 })}</div>
      <div style="position:relative;display:flex;gap:34px;padding:34px 64px 0;font-size:17px;color:var(--sub)"><b style="color:var(--fg)">${name}</b><span style="color:var(--fg);border-bottom:2px solid var(--acc);padding-bottom:6px">Home</span><span>Courses</span><span>My list</span><span>${ic('Search01', 20)}</span></div>
      <div style="position:relative;padding:70px 64px 0;max-width:620px"><div class="mono acc" style="font-size:13px;letter-spacing:.18em">${hero.kicker}</div><div style="font-size:54px;font-weight:650;letter-spacing:-.04em;line-height:1;margin-top:12px">${hero.title}</div><p class="muted" style="font-size:17px;margin-top:14px;line-height:1.45">${hero.desc}</p>
      <div class="flex" style="gap:12px;margin-top:24px"><span class="btn primary" style="height:52px;border-radius:12px;box-shadow:0 0 0 4px #fff">${ic('Play', 20)}Continue · Lesson 3</span><span class="btn ghost" style="height:52px;border-radius:12px">${ic('Add01', 20)}My list</span></div></div>
      <div style="position:absolute;left:64px;right:0;top:470px"><b style="font-size:19px">${rows[0].title}</b><div class="flex" style="gap:16px;margin-top:14px">${rows[0].items
        .map(([t, a, b, i, p], k) => `<div style="width:236px;flex-shrink:0">${art(a, b, i, { h: 133, r: 12, iconSize: 44, style: k === 0 ? 'box-shadow:0 0 0 4px var(--acc)' : '' })}<div style="margin-top:10px;font-size:15px;font-weight:600">${t}</div>${p ? `<div style="margin-top:8px;width:200px">${progress(p)}</div>` : ''}</div>`)
        .join('')}</div></div>`,
    },
  ],
});

const pal = {
  rose: ['#FB7185', '#881337'], amber: ['#FBBF24', '#92400E'], sky: ['#38BDF8', '#0C4A6E'], violet: ['#A78BFA', '#4C1D95'], green: ['#4ADE80', '#14532D'], orange: ['#FB923C', '#7C2D12'], pink: ['#F472B6', '#831843'], teal: ['#2DD4BF', '#134E4A'], lime: ['#A3E635', '#365314'], indigo: ['#818CF8', '#312E81'],
};
const row = (title, items) => ({ title, items: items.map(([t, c, i, p]) => [t, pal[c][0], pal[c][1], i, p]) });

export default [
  tvApp({
    id: 'learn-piano', name: 'Piano TV', acc: '#2DD4BF', headline: ['Piano lessons on', 'the big screen.'],
    hero: { a: '#2DD4BF', b: '#134E4A', icon: 'MusicNote01', kicker: 'BEGINNER COURSE', title: 'Play your first song', desc: 'Twelve short lessons, filmed over the keys so you can follow every finger.' },
    rows: [row('Continue learning', [['Finding middle C', 'teal', 'MusicNote01', 60], ['Both hands', 'sky', 'MusicNote02', 20], ['Reading notes', 'violet', 'Book02'], ['Chords 101', 'amber', 'MusicNote01'], ['Rhythm', 'rose', 'Timer02']])],
  }),
  tvApp({
    id: 'piano', name: 'Piano Songs', acc: '#818CF8', headline: ['Hundreds of songs,', 'slowed down.'],
    hero: { a: '#818CF8', b: '#312E81', icon: 'Music01', kicker: 'SONG LIBRARY', title: 'Learn songs note by note', desc: 'Pick a song, set the speed and play along with the highlighted keys.' },
    rows: [row('Popular songs', [['Für Elise', 'indigo', 'MusicNote02', 45], ['Canon in D', 'violet', 'MusicNote01'], ['River flows', 'sky', 'MusicNote02'], ['Happy birthday', 'pink', 'GiftIcon'.replace('Icon','')], ['Moonlight', 'teal', 'Moon02']])],
  }),
  tvApp({
    id: 'learn-craft', name: 'Craft TV', acc: '#FB7185', headline: ['Craft along,', 'from the sofa.'],
    hero: { a: '#FB7185', b: '#881337', icon: 'Scissor01', kicker: 'NEW THIS WEEK', title: 'Paper flower bouquet', desc: 'A ten-minute project with one sheet of paper and a pair of scissors.' },
    rows: [row('Craft courses', [['Paper flowers', 'rose', 'Origami', 70], ['Gift wrapping', 'amber', 'GiftIcon'.replace('Icon','')], ['Clay basics', 'orange', 'PaintBrush02'], ['Home decor', 'green', 'Home01'], ['Card making', 'sky', 'GiftCard']])],
  }),
  tvApp({
    id: 'craft', name: 'DIY Craft', acc: '#FBBF24', accfg: '#1A1200', headline: ['DIY ideas for', 'every weekend.'],
    hero: { a: '#FBBF24', b: '#92400E', icon: 'PaintBrush02', kicker: 'WEEKEND PROJECT', title: 'Upcycled jar lanterns', desc: 'Turn old jars into warm lanterns with paint, wire and tea lights.' },
    rows: [row('Trending projects', [['Jar lanterns', 'amber', 'Bulb', 30], ['Macramé hanger', 'orange', 'Leaf01'], ['Painted pots', 'green', 'FlowerPot'], ['Photo wall', 'violet', 'Image01'], ['Rope baskets', 'rose', 'ShoppingBasket01']])],
  }),
  tvApp({
    id: 'kids-craft', name: 'Kids Craft', acc: '#4ADE80', headline: ['Crafts kids can', 'follow alone.'],
    hero: { a: '#4ADE80', b: '#14532D', icon: 'KidIcon'.replace('Icon', ''), kicker: 'AGES 4–8', title: 'Paper plate animals', desc: 'Lion, frog and owl faces from paper plates and crayons.' },
    rows: [row('For little hands', [['Plate animals', 'green', 'Origami', 50], ['Finger painting', 'pink', 'PaintBrush02'], ['Sock puppets', 'amber', 'Kid'], ['Paper crowns', 'violet', 'Crown'], ['Salt dough', 'sky', 'Cookie']])],
  }),
  tvApp({
    id: 'paper-craft', name: 'Paper Craft', acc: '#F472B6', headline: ['Fold it,', 'step by step.'],
    hero: { a: '#F472B6', b: '#831843', icon: 'Origami', kicker: 'ORIGAMI', title: 'The paper crane', desc: 'The classic fold, slowed down. Pause on any crease.' },
    rows: [row('Origami', [['Paper crane', 'pink', 'Origami', 80], ['Lotus', 'rose', 'Flower'], ['Jumping frog', 'green', 'Origami'], ['Star box', 'amber', 'StarIcon'.replace('StarIcon', 'Sparkles')], ['Fox', 'orange', 'Origami']])],
  }),
  tvApp({
    id: 'learn-nursery-rhymes', name: 'Rhymes TV', acc: '#FDE047', accfg: '#1A1400', headline: ['Sing-alongs for', 'the living room.'],
    hero: { a: '#FACC15', b: '#9A3412', icon: 'MusicNote02', kicker: 'SING ALONG', title: 'Twinkle, twinkle', desc: 'Big words on screen, gentle animation and a slow tempo for first singers.' },
    rows: [row('Favourite rhymes', [['Twinkle twinkle', 'amber', 'Moon02', 40], ['Old MacDonald', 'green', 'Leaf01'], ['Wheels on the bus', 'orange', 'Bus01'], ['Baa baa', 'sky', 'Cloud'], ['Row your boat', 'teal', 'Sailboat01'.replace('Sailboat01', 'Boat')]])],
  }),
  tvApp({
    id: 'learn-mindfulness', name: 'Mindful TV', acc: '#86EFAC', headline: ['Ten calm minutes,', 'on the TV.'],
    hero: { a: '#4ADE80', b: '#14532D', icon: 'Leaf01', kicker: 'GUIDED SESSION', title: 'Evening wind-down', desc: 'A slow body scan with soft visuals to end the day.' },
    rows: [row('Sessions', [['Wind-down', 'green', 'Moon02', 50], ['Morning focus', 'amber', 'Sun03'], ['Breathing', 'sky', 'Cloud'], ['Gratitude', 'pink', 'FavouriteIcon'.replace('Icon', '')], ['Sleep sounds', 'indigo', 'Moon01']])],
  }),
  tvApp({
    id: 'yoga', name: 'Yoga TV', acc: '#FB923C', headline: ['Yoga with room', 'to move.'],
    hero: { a: '#FB923C', b: '#7C2D12', icon: 'Yoga02', kicker: '20 MIN FLOW', title: 'Morning sun salutation', desc: 'A full-screen flow you can follow from across the room.' },
    rows: [row('Flows', [['Sun salutation', 'orange', 'Yoga02', 65], ['Hip openers', 'rose', 'Yoga01'], ['Back care', 'teal', 'Yoga03'], ['Balance', 'violet', 'Yoga'], ['Bedtime yoga', 'indigo', 'Moon02']])],
  }),
  tvApp({
    id: 'health-recipes', name: 'Healthy Kitchen', acc: '#A3E635', accfg: '#0F1A02', headline: ['Healthy recipes,', 'filmed to cook along.'],
    hero: { a: '#A3E635', b: '#365314', icon: 'Salad', kicker: 'QUICK MEALS', title: 'Green goddess bowl', desc: 'Fifteen minutes, one pan, lots of greens.' },
    rows: [row('Cook tonight', [['Green bowl', 'lime', 'Salad', 30], ['Lentil soup', 'amber', 'CookingPot'], ['Grilled paneer', 'orange', 'Restaurant01'], ['Overnight oats', 'pink', 'RiceBowl01'], ['Smoothies', 'violet', 'Drink']])],
  }),
  tvApp({
    id: 'drawing', name: 'Draw TV', acc: '#A78BFA', headline: ['Draw along,', 'line by line.'],
    hero: { a: '#A78BFA', b: '#4C1D95', icon: 'PencilEdit02', kicker: 'SKETCHING', title: 'Draw an anime face', desc: 'Proportions, eyes and hair in five short lessons.' },
    rows: [row('Drawing courses', [['Anime faces', 'violet', 'PencilEdit02', 55], ['Animals', 'amber', 'PaintBrush02'], ['Landscapes', 'sky', 'Mountain'], ['Lettering', 'rose', 'TextFont'.replace('TextFont', 'PenTool01')], ['Shading', 'indigo', 'Pencil']])],
  }),
  tvApp({
    id: 'keto', name: 'Keto TV', acc: '#F87171', accfg: '#fff', headline: ['Keto meals,', 'made simple.'],
    hero: { a: '#F87171', b: '#7F1D1D', icon: 'EggFried', kicker: '7-DAY PLAN', title: 'Keto breakfasts', desc: 'Low-carb breakfasts with macros on screen for every recipe.' },
    rows: [row('Meal plan', [['Egg muffins', 'rose', 'EggFried', 40], ['Avocado bowl', 'green', 'Avocado'], ['Cauli rice', 'amber', 'RiceBowl01'], ['Fat bombs', 'violet', 'Cookie'], ['Keto curry', 'orange', 'CookingPot']])],
  }),
];
