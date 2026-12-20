import { h, ic, nav, big, sec, card, list, btn, chips, ring, bars, progress, art, grid, stat, pill, avatar, spark, wave } from '../kit.mjs';

// Riafy wellness suite: fasting, fitness, mindfulness, meditation, habits.
const fasting = {
  id: 'intermittent-fasting-app',
  name: 'Fasting Coach',
  theme: { mode: 'dark', acc: '#FFB547', accfg: '#1A1206' },
  screens: [
    {
      headline: ['Your fasting', 'coach.'],
      body: h`${big('Good morning, Asha', 'Day 12 of your 16:8 plan', `<span class="nb">${ic('Notification01', 20)}</span>`)}
      <div class="px">${card(
        h`<div class="flex between"><span class="muted" style="font-size:13px">Fasting now</span>${pill('16:8', 'var(--acc)')}</div>
        <div style="display:grid;place-items:center;margin:14px 0 10px">${ring(68, 220, 16, 'var(--acc)', h`<div class="muted" style="font-size:12.5px">Remaining</div><div style="font-size:38px;font-weight:650;letter-spacing:-.04em">05:08:44</div><div class="acc" style="font-size:12.5px;font-weight:600">Fat burning zone</div>`)}</div>
        <div class="flex between" style="margin-top:6px"><div><small class="muted" style="font-size:12px">Started</small><div style="font-weight:600">Yesterday, 8:00 PM</div></div><div style="text-align:right"><small class="muted" style="font-size:12px">Goal</small><div style="font-weight:600">Today, 12:00 PM</div></div></div>
        <div style="margin-top:16px">${btn('End fast early', 'ghost')}</div>`,
        'padding:18px',
      )}</div>
      ${sec('This week', 'See all')}
      <div class="px">${card(bars([14, 16, 15.5, 16, 12, 16.5, 11], { labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], hi: 6, hgt: 96 }))}</div>`,
    },
    {
      headline: ['Pick a plan', 'that fits.'],
      body: h`${nav('Fasting plans')}
      ${chips(['All', 'Beginner', 'Intermediate', 'Advanced'], 1)}
      <div class="px" style="display:grid;gap:12px">
        ${[
          ['12:12', 'Circadian rhythm', 'A gentle start: 12 hours eating, 12 fasting.', '#FFB547', '#E26D2E', true],
          ['14:10', 'Steady progress', 'Push the fast past breakfast.', '#F87171', '#B93A62'],
          ['16:8', 'Lean gains', 'The most popular plan. Two meals, one window.', '#A78BFA', '#5B3FD1'],
          ['18:6', 'Fat burner', 'For experienced fasters.', '#34D399', '#0F766E'],
        ]
          .map(
            ([r, t, d, a, b, on]) =>
              h`<div class="card flex" style="gap:14px;${on ? 'border-color:var(--acc);box-shadow:0 0 0 1px var(--acc) inset' : ''}">${art(a, b, '', { h: 76, w: 76, r: 18, label: `<span style="font-size:22px">${r}</span>` })}<div style="flex:1"><b style="font-size:16px">${t}</b><p class="muted" style="font-size:13px;margin-top:3px;line-height:1.35">${d}</p></div>${on ? `<span class="acc">${ic('CheckmarkCircle02', 24)}</span>` : ''}</div>`,
          )
          .join('')}
      </div>`,
    },
    {
      headline: ['See the', 'progress.'],
      body: h`${nav('Progress', { right: 'Calendar03' })}
      ${chips(['Week', 'Month', 'Year'], 1)}
      <div class="px">${card(
        h`<div class="flex between"><div>${stat('68.4 kg', 'Current weight')}</div>${pill('−3.6 kg', '#34D399')}</div><div style="margin-top:12px">${spark([72, 71.6, 71.8, 70.9, 70.4, 70.6, 69.8, 69.5, 69.1, 68.9, 68.4], { w: 318, hgt: 90, color: '#34D399' })}</div>`,
      )}</div>
      <div class="px" style="margin-top:12px">${card(h`<div class="flex between" style="margin-bottom:10px"><b>Fasting hours</b><span class="muted" style="font-size:13px">Avg 15.2 h</span></div>${bars([12, 14, 16, 15, 16, 17, 13, 16, 16, 18, 15, 16, 14, 16], { hgt: 120, hi: 9 })}`)}</div>
      <div class="px" style="margin-top:12px">${grid(2, [card(stat('21', 'Day streak', `<div style="margin-top:10px">${progress(70)}</div>`)), card(stat('96%', 'Plan completion', `<div style="margin-top:10px">${progress(96, '#34D399')}</div>`))].join(''))}</div>`,
    },
  ],
};


// Shared shape for Riafy's course apps: a "continue" hero and a lesson list, then a lesson player.
const course = ({ id, name, acc, accfg = '#0B0B0C', mode = 'dark', topic, hero, lessons, headlines, player, tags }) => ({
  id,
  name,
  theme: { mode, acc, accfg },
  screens: [
    {
      headline: headlines[0],
      body: h`${big(`Ready, Asha?`, `Keep learning ${topic}`, avatar('A', acc, 40))}
      <div class="px">${art(hero.a, hero.b, hero.icon, { h: 190, r: 24, iconSize: 64, label: `<small style="opacity:.8;font-weight:500">Continue · Lesson 4 of 12</small><br>${hero.title}` })}
      <div style="margin-top:12px">${progress(34)}</div></div>
      ${chips(tags, 0)}
      ${sec('My courses', 'See all')}
      ${list(lessons.slice(0, 3).map(([t, s, a, b, i]) => ({ art: art(a, b, i, { h: 54, w: 54, r: 14, iconSize: 24 }), title: t, sub: s, end: ic('ArrowRight01', 18) })))}`,
    },
    {
      headline: headlines[1],
      body: h`${nav(player.course, { right: 'FavouriteIcon'.replace('Icon', '') })}
      <div class="px" style="position:relative">${art(hero.a, hero.b, '', { h: 214, r: 24 })}<span class="playbtn">${ic('Play', 30)}</span></div>
      <div class="px" style="margin-top:16px"><div class="muted" style="font-size:13px">Lesson 4 · 9 min</div><h3 style="font-size:23px;letter-spacing:-.03em;margin-top:4px">${player.title}</h3>
      <p class="muted" style="margin-top:6px;line-height:1.45;font-size:14px">${player.desc}</p></div>
      ${sec('Up next')}
      ${list(lessons.slice(3).map(([t, s, a, b, i], k) => ({ art: art(a, b, i, { h: 46, w: 46, r: 12, iconSize: 20 }), title: t, sub: s, end: k === 0 ? pill('Next', acc) : ic('LockKey', 16) })))}`,
    },
  ],
});

const piano = course({
  id: 'learn-piano-beginner-tutorial', name: 'Learn Piano', acc: '#5EEAD4', topic: 'piano',
  hero: { a: '#2DD4BF', b: '#0E7490', icon: 'MusicNote01', title: 'Beginner lessons' },
  tags: ['Beginner', 'Chords', 'Songs', 'Theory'],
  lessons: [
    ['Beginner lessons', '12 lessons · 1h 40m', '#2DD4BF', '#0E7490', 'MusicNote01'],
    ['Reading sheet music', '8 lessons · 52m', '#A78BFA', '#6D28D9', 'Book02'],
    ['Piano chord basics', '10 lessons · 1h 10m', '#FB923C', '#C2410C', 'MusicNote02'],
    ['Both hands together', '7 min', '#60A5FA', '#1D4ED8', 'MusicNote01'],
    ['Your first song', '11 min', '#F472B6', '#BE185D', 'Music01'],
    ['Rhythm and timing', '8 min', '#FBBF24', '#B45309', 'Timer02'],
  ],
  headlines: [['Learn piano,', 'step by step.'], ['Lessons that', 'play along.']],
  player: { course: 'Beginner lessons', title: 'Finding middle C', desc: 'Learn the layout of the keys, find middle C and play your first five-note pattern with the right hand.' },
});

const mindful = course({
  id: 'mindfulness-coach-relax-calm', name: 'Mindfulness Coach', acc: '#86EFAC', topic: 'mindfulness',
  hero: { a: '#4ADE80', b: '#15803D', icon: 'Leaf01', title: 'Reduce stress and anxiety' },
  tags: ['Calm', 'Self love', 'Sleep', 'Focus'],
  lessons: [
    ['Reduce stress and anxiety', '10 sessions · 1h', '#4ADE80', '#15803D', 'Leaf01'],
    ['Build self love', '7 sessions · 45m', '#F9A8D4', '#BE185D', 'FavouriteIcon'.replace('Icon','')],
    ['Sleep better', '8 sessions · 50m', '#818CF8', '#3730A3', 'Moon02'],
    ['Body scan', '12 min', '#5EEAD4', '#0F766E', 'Yoga01'],
    ['Breathing for calm', '6 min', '#FDE68A', '#B45309', 'Sun03'],
    ['Letting go', '9 min', '#C4B5FD', '#6D28D9', 'Cloud'],
  ],
  headlines: [['Start practicing', 'mindfulness.'], ['Guided, one', 'breath at a time.']],
  player: { course: 'Reduce stress', title: 'The 4-7-8 breath', desc: 'Breathe in for four, hold for seven, out for eight. A short practice to settle a busy mind.' },
});

const craft = course({
  id: 'diy-art-and-craft-course', name: 'DIY Art & Craft', acc: '#FDA4AF', topic: 'crafts',
  hero: { a: '#FB7185', b: '#9F1239', icon: 'Scissor01', title: 'Origami flowers' },
  tags: ['Paper', 'Kids', 'Decor', 'Gifts'],
  lessons: [
    ['Origami flowers', '9 projects', '#FB7185', '#9F1239', 'Origami'],
    ['Paper quilling', '6 projects', '#FCD34D', '#B45309', 'PaintBrush02'],
    ['Handmade cards', '8 projects', '#93C5FD', '#1D4ED8', 'GiftCard'],
    ['Fold the petals', '6 min', '#F9A8D4', '#BE185D', 'Origami'],
    ['Shape the stem', '5 min', '#86EFAC', '#15803D', 'Leaf02'],
    ['Make a bouquet', '8 min', '#FDBA74', '#C2410C', 'Flower'],
  ],
  headlines: [['Ideas you can', 'make today.'], ['Every fold,', 'on video.']],
  player: { course: 'Origami flowers', title: 'A paper lily in 10 folds', desc: 'One square of paper, no glue. Follow along at your own pace and pause on any fold.' },
});

const nursery = course({
  id: 'nursery-rhymes', name: 'Nursery Rhymes', acc: '#FDE047', accfg: '#1A1400', topic: 'with your little one',
  hero: { a: '#FACC15', b: '#EA580C', icon: 'MusicNote02', title: 'Sing about nature' },
  tags: ['Songs', 'Dance', 'Words', 'Animals'],
  lessons: [
    ['Sing about nature', '14 songs', '#FACC15', '#EA580C', 'Sun03'],
    ['Dance along', '10 songs', '#F472B6', '#9D174D', 'MusicNote01'],
    ['Improve vocabulary', '12 videos', '#60A5FA', '#1E40AF', 'Book02'],
    ['Twinkle little star', '2 min', '#C4B5FD', '#5B21B6', 'Moon02'],
    ['The farm song', '3 min', '#86EFAC', '#166534', 'Leaf01'],
    ['Rain, rain', '2 min', '#7DD3FC', '#0369A1', 'Cloud'],
  ],
  headlines: [['Sing and learn', 'together.'], ['Songs that', 'teach words.']],
  player: { course: 'Sing about nature', title: 'Walking through the woods', desc: 'A gentle song about trees, birds and rivers, with words on screen to read along.' },
});

const med = {
  id: 'relax-meditation-sleep-coach', name: 'Relax Meditation', theme: { mode: 'dark', acc: '#A5B4FC', accfg: '#0F1030', bg: '#0E0F1A', card: '#171829', soft: '#20223A' },
  screens: [
    {
      headline: ['Calm, on', 'demand.'],
      body: h`${big('Good evening', 'Take a moment for yourself', avatar('A', '#6366F1', 40))}
      <div class="px">${grid(2, [
        ['Pregnancy', '#F9A8D4', '#9D174D', 'Baby01'], ['Fear', '#FDBA74', '#9A3412', 'Shield01'], ['Confidence', '#86EFAC', '#166534', 'Sun03'], ['Happiness', '#A5B4FC', '#3730A3', 'Flower'],
      ].map(([t, a, b, i]) => art(a, b, i, { h: 150, r: 20, label: t, iconSize: 44 })).join(''))}</div>
      ${sec('Tonight', 'More')}
      ${list([{ icon: 'Moon02', title: 'Deep sleep body scan', sub: '18 min · Sleep', end: ic('PlayCircle', 22) }, { icon: 'Yoga01', title: 'Unwind after work', sub: '10 min · Calm', end: ic('PlayCircle', 22) }])}`,
    },
    {
      headline: ['Breathe in.', 'Let it go.'],
      body: h`${nav('Deep sleep', { right: 'MoreHorizontal' })}
      <div style="display:grid;place-items:center;margin:28px 0 18px">${ring(62, 250, 6, 'var(--acc)', h`<div style="width:170px;height:170px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#C7D2FE,#4F46E5 70%);box-shadow:0 0 80px #6366F180"></div>`)}</div>
      <div style="text-align:center"><h3 style="font-size:24px;letter-spacing:-.03em">Breathe out slowly</h3><p class="muted" style="margin-top:6px">Body scan · 11:24 left</p></div>
      <div class="px" style="margin-top:26px">${wave(52, 'var(--acc)', 7, 40)}</div>
      <div class="flex" style="justify-content:center;gap:34px;margin-top:22px;color:var(--fg)">${ic('GoBackward15Sec', 28)}<span style="width:74px;height:74px;border-radius:50%;background:var(--acc);color:var(--accfg);display:grid;place-items:center">${ic('Pause', 32)}</span>${ic('GoForward15Sec', 28)}</div>`,
    },
  ],
};

const fastingTracker = {
  id: 'fasting-tracker', name: 'Fasting Tracker', theme: { mode: 'light', acc: '#10B981', accfg: '#fff' },
  screens: [
    {
      headline: ['Track your', 'fasting hours.'],
      body: h`${big('Today', 'Fri, 13 Sep')}
      <div style="display:grid;place-items:center;margin:4px 0 12px">${ring(81, 236, 18, 'var(--acc)', h`<div class="muted" style="font-size:12.5px">Elapsed · 81%</div><div style="font-size:40px;font-weight:650;letter-spacing:-.04em">13:02:15</div><div style="font-size:12.5px;font-weight:600" class="acc">3 h to goal</div>`)}</div>
      <div class="px">${grid(2, [card(stat('8:00 PM', 'Started')), card(stat('12:00 PM', 'Goal · 16 h'))].join(''))}</div>
      <div class="px" style="margin-top:14px">${btn('End fast', 'primary')}</div>
      ${sec('Last 7 days')}
      <div class="px">${card(bars([15, 16, 13, 16, 17, 16, 13], { labels: ['S', 'M', 'T', 'W', 'T', 'F', 'S'], hgt: 90 }))}</div>`,
    },
    {
      headline: ['Eat anything,', 'just on time.'],
      body: h`${nav('Body', { right: 'Add01' })}
      <div class="px">${card(h`<div class="flex between"><div>${stat('72.1 kg', 'Weight')}</div>${pill('−4.2 kg', '#10B981')}</div><div style="margin-top:10px">${spark([76.3, 75.8, 75.9, 75, 74.6, 74.1, 73.8, 73.2, 72.9, 72.1], { w: 318, hgt: 96 })}</div>`)}</div>
      <div class="px" style="margin-top:12px">${grid(3, [card(stat('24.1', 'BMI')), card(stat('2.1 L', 'Water')), card(stat('34', 'Fasts'))].join(''), 10)}</div>
      ${sec('Log')}
      ${list([{ icon: 'GlassWater', title: 'Water', sub: '8 of 10 glasses', end: progressInline(80) }, { icon: 'Fire02', title: 'Longest fast', sub: '19 h 40 m · Tuesday' }, { icon: 'Award01', title: 'New badge', sub: '30 days of fasting', tint: '#F59E0B' }])}`,
    },
  ],
};
function progressInline(p) { return `<span style="width:60px">${progress(p)}</span>`; }

const thirty = {
  id: '30-day-fitness-workout-ios', name: '30 Day Fitness', theme: { mode: 'dark', acc: '#2EE6A8', accfg: '#04140E' },
  screens: [
    {
      headline: ['Thirty days.', 'One plan.'],
      body: h`${big('Your plan', 'Day 12 of 30 · Full body')}
      <div class="px">${card(h`<div class="flex between"><b style="font-size:17px">Today’s workout</b>${pill('22 min', 'var(--acc)')}</div><div style="margin-top:12px">${art('#2EE6A8', '#0F766E', 'Dumbbell02', { h: 150, r: 16, iconSize: 60 })}</div><div class="flex between" style="margin-top:14px"><div class="muted" style="font-size:13px">8 moves · 210 kcal</div>${btn('Start', 'primary', 'Play')}</div>`)}</div>
      ${sec('Challenge')}
      <div class="px">${card(h`<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px">${Array.from({ length: 21 }, (_, i) => `<span style="aspect-ratio:1;border-radius:10px;display:grid;place-items:center;font-size:12.5px;font-weight:600;${i < 11 ? 'background:var(--acc);color:var(--accfg)' : i === 11 ? 'border:1.5px solid var(--acc);color:var(--acc)' : 'background:var(--soft);color:var(--sub)'}">${i + 1}</span>`).join('')}</div>`)}</div>`,
    },
    {
      headline: ['Every move,', 'counted.'],
      body: h`${nav('Full body · Day 12', { left: 'Cancel01' })}
      <div class="px">${art('#34D399', '#065F46', 'Yoga02', { h: 250, r: 24, iconSize: 90 })}</div>
      <div style="text-align:center;margin-top:18px"><div class="muted">Move 3 of 8</div><h3 style="font-size:27px;letter-spacing:-.03em;margin-top:2px">Jumping jacks</h3></div>
      <div style="display:grid;place-items:center;margin-top:12px">${ring(60, 150, 10, 'var(--acc)', '<div style="font-size:36px;font-weight:650">0:18</div>')}</div>
      <div class="px" style="margin-top:16px">${list([{ icon: 'ArrowRight02', title: 'Next: Squats', sub: '20 reps', end: '45s' }])}</div>`,
    },
  ],
};

const smoking = {
  id: 'quit-smoking', name: 'Quit Smoking', theme: { mode: 'dark', acc: '#818CF8', accfg: '#0B0B1E' },
  screens: [
    {
      headline: ['Smoke-free,', 'one day at a time.'],
      body: h`${big('You’re on a streak', 'Since 2 Sep, 9:14 AM')}
      <div class="px">${card(h`<div style="font-size:54px;font-weight:650;letter-spacing:-.05em">18 <span class="muted" style="font-size:22px;font-weight:550">days</span></div><div class="muted">6 h 21 m without a cigarette</div><div class="flex" style="gap:10px;margin-top:16px">${btn('I didn’t smoke today', 'primary', 'CheckmarkCircle02')}</div>`, 'padding:20px')}</div>
      <div class="px" style="margin-top:12px">${grid(3, [card(stat('₹2,160', 'Saved')), card(stat('216', 'Not smoked')), card(stat('1.5 d', 'Life regained'))].join(''), 10)}</div>
      ${sec('Health recovering')}
      ${list([{ icon: 'Lungs', title: 'Lung function', sub: 'Improving', end: progressInline(46) }, { icon: 'FavouriteIcon'.replace('Icon',''), title: 'Heart attack risk', sub: 'Dropping', end: progressInline(30) }])}`,
    },
    {
      headline: ['Climb the', 'milestones.'],
      body: h`${nav('Progress ladder')}
      <div class="px" style="display:grid;gap:10px">${[
        ['20 minutes', 'Heart rate drops to normal', 100], ['12 hours', 'Carbon monoxide levels normal', 100], ['2 weeks', 'Circulation improves', 100], ['1 month', 'Coughing decreases', 60], ['3 months', 'Lung function up 30%', 20], ['1 year', 'Heart disease risk halved', 4],
      ].map(([t, d, p]) => card(h`<div class="flex" style="gap:12px">${ring(p, 46, 5, p === 100 ? '#34D399' : 'var(--acc)', p === 100 ? `<span style="color:#34D399">${ic('Tick02', 18)}</span>` : `<small style="font-size:11px;font-weight:650">${p}%</small>`)}<div><b>${t}</b><div class="muted" style="font-size:13px">${d}</div></div></div>`, 'padding:12px 14px')).join('')}</div>`,
    },
  ],
};

const workout = {
  id: 'workout-for-weight-loss', name: 'Weight Loss Workouts', theme: { mode: 'light', acc: '#EF4444', accfg: '#fff' },
  screens: [
    {
      headline: ['Choose your', 'level.'],
      body: h`${nav('Your fitness level')}
      <div class="px"><p class="muted" style="margin:4px 0 16px">We’ll build a plan around it. You can change it later.</p>
      <div style="display:grid;gap:12px">${[
        ['Beginner', 'New to working out, or coming back', 'Leaf01', true], ['Intermediate', 'Active 2–3 times a week', 'Fire02'], ['Advanced', 'Training most days', 'Dumbbell02'],
      ].map(([t, d, i, on]) => card(h`<div class="flex" style="gap:14px"><span class="ri" style="width:48px;height:48px;border-radius:14px">${ic(i, 24)}</span><div style="flex:1"><b style="font-size:16.5px">${t}</b><div class="muted" style="font-size:13.5px">${d}</div></div>${on ? `<span class="acc">${ic('CheckmarkCircle02', 24)}</span>` : ''}</div>`, on ? 'border:1.5px solid var(--acc)' : '')).join('')}</div>
      <div style="margin-top:22px">${btn('Next step', 'primary')}</div></div>`,
    },
    {
      headline: ['Burn it,', 'track it.'],
      body: h`${big('This week', '4 of 5 workouts done')}
      <div class="px">${grid(2, [card(stat('1,840', 'kcal burned')), card(stat('2h 46m', 'Active time'))].join(''))}</div>
      <div class="px" style="margin-top:12px">${card(h`<b>Calories</b><div style="margin-top:12px">${bars([320, 410, 0, 380, 450, 280, 0], { labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], hgt: 110, hi: 4 })}</div>`)}</div>
      ${sec('Up next')}
      ${list([{ icon: 'RunningShoes', title: 'HIIT fat burner', sub: '18 min · 8 moves' }, { icon: 'Yoga01', title: 'Core and stretch', sub: '12 min · 6 moves' }])}`,
    },
  ],
};

const sleepMed = {
  id: 'meditation-for-sleep', name: 'Health Goals', theme: { mode: 'dark', acc: '#5EEAD4', accfg: '#03201C' },
  screens: [
    {
      headline: ['Achieve your', 'health goals.'],
      body: h`${nav('Select your goals')}
      <div class="px" style="display:grid;gap:10px">${[
        ['Stay fit', 'Dumbbell02', true], ['Sleep better', 'Moon02', true], ['Improve immunity', 'Shield01'], ['Reduce stress and anxiety', 'Leaf01'], ['Eat healthier', 'Salad'],
      ].map(([t, i, on]) => card(h`<div class="flex" style="gap:12px"><span class="ri">${ic(i, 20)}</span><b style="flex:1">${t}</b>${toggleish(on)}</div>`, `padding:12px 14px;${on ? 'border-color:var(--acc)' : ''}`)).join('')}
      <div style="margin-top:12px">${btn('Build my plan', 'primary')}</div></div>`,
    },
    {
      headline: ['Recipes that', 'boost immunity.'],
      body: h`${big('Recipes', 'Load up on vitamins and minerals')}
      ${chips(['Soups', 'Salads', 'Drinks', 'Bowls'], 0)}
      <div class="px">${grid(2, [
        ['Turmeric lentil soup', '#FBBF24', '#B45309', 'CookingPot'], ['Ginger carrot soup', '#FB923C', '#9A3412', 'CookingPot'], ['Green detox bowl', '#4ADE80', '#166534', 'Salad'], ['Citrus avocado salad', '#A3E635', '#3F6212', 'Avocado'],
      ].map(([t, a, b, i]) => `<div>${art(a, b, i, { h: 140, r: 18, iconSize: 44 })}<b style="display:block;margin-top:8px;font-size:14px">${t}</b><small class="muted">20 min · 4 servings</small></div>`).join(''), 14)}</div>`,
    },
  ],
};
function toggleish(on) { return on ? `<span class="acc">${ic('CheckmarkCircle02', 22)}</span>` : `<span class="muted">${ic('Circle', 22)}</span>`; }

export default [fasting, fastingTracker, thirty, mindful, med, sleepMed, piano, craft, nursery, smoking, workout];

