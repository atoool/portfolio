import { h, ic, nav, big, sec, card, list, btn, chips, ring, progress, art, grid, stat, pill, avatar, map, search, field, wave } from '../kit.mjs';

const money = (n) => `₹${n.toLocaleString('en-IN')}`;
const line = (l, r, strong = false) => `<div class="flex between" style="padding:7px 0;${strong ? 'font-weight:650;font-size:16px' : 'font-size:14px'}"><span class="${strong ? '' : 'muted'}">${l}</span><span>${r}</span></div>`;

const vcare = {
  id: 'vcare-app-car-wash',
  name: 'VCare Car Wash',
  theme: { mode: 'dark', acc: '#FF4D7D', accfg: '#fff', bg: '#13111C', card: '#1C1928', soft: '#262236' },
  screens: [
    {
      headline: ['Book a wash', 'in a minute.'],
      body: h`${big('Hi, Rahul', 'Where should we come today?', avatar('R', '#FF4D7D', 40))}
      <div class="px">${card(h`<div class="flex" style="gap:12px"><span class="ri">${ic('Car01', 22)}</span><div style="flex:1"><b>Volkswagen Polo</b><div class="muted" style="font-size:13px">KL 07 CD 4521 · Hatchback</div></div><span class="acc" style="font-size:13px;font-weight:600">Change</span></div>`)}</div>
      ${sec('Packages')}
      <div class="px" style="display:grid;gap:12px">${[
        ['Silver', 'Exterior foam wash, tyre shine', 800, '#94A3B8', '#475569'],
        ['Gold', 'Silver + interior vacuum, dashboard polish', 1250, '#FBBF24', '#B45309', true],
        ['Platinum', 'Gold + wax coat, alloy and engine bay', 1900, '#C4B5FD', '#6D28D9'],
      ]
        .map(([t, d, p, a, b, on]) => card(h`<div class="flex" style="gap:14px">${art(a, b, 'Car03', { h: 62, w: 62, r: 16, iconSize: 28 })}<div style="flex:1"><div class="flex between"><b style="font-size:16px">${t}</b><b>${money(p)}</b></div><div class="muted" style="font-size:13px;margin-top:3px">${d}</div></div></div>`, on ? 'border-color:var(--acc);box-shadow:0 0 0 1px var(--acc) inset' : ''))
        .join('')}</div>`,
    },
    {
      headline: ['Add-ons and', 'offers, priced live.'],
      body: h`${nav('Total price')}
      <div style="text-align:center;margin:8px 0 18px"><div class="muted" style="font-size:13px">To pay</div><div style="font-size:46px;font-weight:650;letter-spacing:-.04em">₹1,050</div>${pill('CHRISTMAS200 applied', '#34D399')}</div>
      <div class="px">${card(line('Gold package', '₹1,250') + line('Alloy cleaning', '₹350') + line('Remove 1 service', '−₹350') + line('Christmas offer', '−₹200') + '<div style="border-top:1px dashed var(--line);margin:8px 0"></div>' + line('Total', '₹1,050', true))}</div>
      ${sec('Slot')}
      ${chips(['Today 4 PM', 'Today 6 PM', 'Tomorrow 9 AM', 'Tomorrow 11 AM'], 1)}
      <div class="px">${btn('Confirm booking', 'primary')}</div>`,
    },
    {
      headline: ['Every booking,', 'tracked.'],
      body: h`${nav('Booking history', { right: 'FilterHorizontal' })}
      ${chips(['All', 'Upcoming', 'Completed', 'Cancelled'], 0)}
      ${list([
        ['Gold package', '20 Dec · 6:00 PM · Polo', pill('Upcoming', '#FBBF24')],
        ['Silver package', '02 Dec · 10:00 AM · Polo', pill('Done', '#34D399')],
        ['Platinum package', '14 Nov · 4:00 PM · City', pill('Done', '#34D399')],
        ['Gold package', '30 Oct · 9:00 AM · Polo', pill('Cancelled', '#F87171')],
        ['Silver package', '12 Oct · 5:00 PM · Polo', pill('Done', '#34D399')],
      ].map(([t, s, e]) => ({ icon: 'Car01', title: t, sub: s, end: e })))}
      <div class="px" style="margin-top:14px">${card(h`<div class="flex" style="gap:12px"><span class="ri" style="background:#34D39922;color:#34D399">${ic('CheckmarkBadge01', 20)}</span><div><b>Booking confirmed</b><div class="muted" style="font-size:13px">Our washer will call 20 minutes before arriving.</div></div></div>`)}</div>`,
    },
  ],
};

const nesto = {
  id: 'nesto-dubai',
  name: 'Nesto Dubai',
  theme: { mode: 'light', acc: '#E3262E', accfg: '#fff' },
  screens: [
    {
      headline: ['Groceries,', 'delivered in Dubai.'],
      body: h`<div class="flex between px" style="padding-top:4px;padding-bottom:10px"><div><small class="muted">Deliver to</small><div class="flex" style="gap:4px;font-weight:650">Al Barsha 1, Dubai ${ic('ArrowDown01', 16)}</div></div><span class="nb">${ic('ShoppingCart01', 20)}</span></div>
      ${search('Search 20,000+ products')}
      <div class="px">${art('#EF4444', '#7F1D1D', 'ShoppingBasket01', { h: 140, r: 20, iconSize: 54, label: '<small style="font-weight:500;opacity:.85">Weekend deals</small><br>Up to 40% off fresh produce' })}</div>
      ${sec('Shop by category', 'All')}
      <div class="px">${grid(4, [['Fruits', '#FDE68A', 'Apple'], ['Dairy', '#BFDBFE', 'MilkCarton'], ['Bakery', '#FED7AA', 'Bread01'], ['Meat', '#FECACA', 'SteakIcon'.replace('Icon','')], ['Drinks', '#C7D2FE', 'Drink'], ['Snacks', '#FBCFE8', 'Cookie'], ['Home', '#BBF7D0', 'Home01'], ['Baby', '#DDD6FE', 'Baby01']].map(([t, c, i]) => `<div style="text-align:center"><div style="height:64px;border-radius:18px;background:${c};display:grid;place-items:center;color:#3b2f2f">${ic(i, 26)}</div><small style="font-size:12px;font-weight:550;display:block;margin-top:6px">${t}</small></div>`).join(''), 12)}</div>`,
    },
    {
      headline: ['Fresh deals,', 'one tap away.'],
      body: h`${nav('Fruits & vegetables', { right: 'Search01' })}
      ${chips(['All', 'Fruits', 'Vegetables', 'Organic', 'Herbs'], 1)}
      <div class="px">${grid(2, [
        ['Avocado Hass', '4 pcs', 'AED 12.50', '#BBF7D0', 'Avocado', '−20%'], ['Bananas', '1 kg', 'AED 5.95', '#FEF08A', 'Banana'], ['Red apples', '1 kg', 'AED 8.25', '#FECACA', 'Apple'], ['Strawberries', '250 g', 'AED 9.00', '#FBCFE8', 'Cherry', '−15%'],
      ].map(([t, q, p, c, i, d]) => card(h`<div style="position:relative;height:110px;border-radius:14px;background:${c};display:grid;place-items:center;color:#4b3b3b">${ic(i, 44)}${d ? `<span class="pill" style="position:absolute;left:8px;top:8px;background:var(--acc);color:#fff">${d}</span>` : ''}</div><b style="display:block;margin-top:10px;font-size:14.5px">${t}</b><small class="muted">${q}</small><div class="flex between" style="margin-top:8px"><b>${p}</b><span style="width:32px;height:32px;border-radius:10px;background:var(--acc);color:#fff;display:grid;place-items:center">${ic('Add01', 18)}</span></div>`, 'padding:10px')).join(''), 12)}</div>`,
    },
    {
      headline: ['Track it to', 'your door.'],
      theme: { mapbg: '#EDEAE4', maproad: '#FFFFFF', mapblock: 'rgba(0,0,0,.04)' },
      body: h`${nav('Order #NS-48213')}
      ${map({ hgt: 250, pins: [[80, 70], [290, 190]] })}
      <div class="px" style="margin-top:-30px;position:relative">${card(h`<div class="flex between"><div><b style="font-size:18px">Arriving in 14 min</b><div class="muted" style="font-size:13px">Out for delivery · 18 items</div></div>${avatar('IK', '#E3262E', 44)}</div><div style="margin-top:14px">${progress(78)}</div><div class="flex between muted" style="font-size:12px;margin-top:8px"><span>Packed</span><span>Picked up</span><span style="color:var(--acc);font-weight:600">On the way</span><span>Delivered</span></div>`, 'box-shadow:0 12px 30px rgba(0,0,0,.08)')}</div>
      <div class="px" style="margin-top:12px">${card(line('Subtotal', 'AED 214.30') + line('Delivery', 'Free') + line('Total', 'AED 214.30', true))}</div>`,
    },
  ],
};

const picker = {
  id: 'nesto-pick-and-pack-app',
  name: 'Nesto Pick & Pack',
  theme: { mode: 'dark', acc: '#F97316', accfg: '#1A0D02' },
  screens: [
    {
      headline: ['Pick lists,', 'sorted by aisle.'],
      body: h`${big('Order #48213', '18 items · Aisles 2 → 14', pill('12 / 18', 'var(--acc)'))}
      <div class="px">${progress(66)}</div>
      ${sec('Aisle 7 · Dairy')}
      ${list([
        ['Almarai full fat milk 2L', 'Qty 2 · Shelf B3', true], ['Greek yogurt 500g', 'Qty 1 · Shelf B5', true], ['Cheddar slices 200g', 'Qty 1 · Shelf C1', false], ['Salted butter 400g', 'Qty 1 · Shelf C4', false],
      ].map(([t, s, d]) => ({ icon: d ? 'CheckmarkCircle02' : 'Package', title: t, sub: s, tint: d ? '#34D399' : undefined, end: d ? pill('Picked', '#34D399') : ic('ArrowRight01', 18) })))}
      <div class="px" style="margin-top:14px">${btn('Scan next item', 'primary', 'BarcodeScan')}</div>`,
    },
    {
      headline: ['Scan, confirm,', 'pack.'],
      body: h`${nav('Scan item', { left: 'Cancel01', right: 'Flash' })}
      <div class="px"><div style="height:300px;border-radius:24px;background:linear-gradient(160deg,#2a2622,#151311);position:relative;overflow:hidden;display:grid;place-items:center">
        <div style="width:230px;height:120px;border:3px solid var(--acc);border-radius:18px;box-shadow:0 0 0 999px rgba(0,0,0,.35)"></div>
        <div style="position:absolute;left:80px;right:80px;top:150px;height:2px;background:var(--acc);box-shadow:0 0 18px var(--acc)"></div></div></div>
      <div class="px" style="margin-top:14px">${card(h`<div class="flex" style="gap:12px"><span class="ri" style="background:#34D39922;color:#34D399">${ic('CheckmarkCircle02', 22)}</span><div style="flex:1"><b>Cheddar slices 200g</b><div class="muted mono" style="font-size:12px">6291003012048</div></div>${pill('Match', '#34D399')}</div>`)}</div>
      <div class="px" style="margin-top:12px">${grid(2, [btn('Substitute', 'ghost'), btn('Confirm', 'primary')].join(''))}</div>`,
    },
  ],
};

const worker = {
  id: 'nesto-special-worker-app',
  name: 'Nesto Staff',
  theme: { mode: 'light', acc: '#2563EB', accfg: '#fff' },
  screens: [
    {
      headline: ['Shifts and tasks', 'in one place.'],
      body: h`${big('Morning, Imran', 'Shift 7:00 AM – 3:00 PM · Store 12', avatar('IK', '#2563EB', 40))}
      <div class="px">${grid(3, [card(stat('6', 'Tasks')), card(stat('4', 'Done')), card(stat('5h 12m', 'On shift'))].join(''), 10)}</div>
      ${sec('Today', 'Calendar')}
      ${list([
        ['Restock aisle 4 · beverages', 'Due 9:00 AM', pill('Done', '#16A34A')], ['Price tag update · promo', 'Due 11:00 AM', pill('Done', '#16A34A')], ['Cold room temperature log', 'Due 12:00 PM', pill('Now', '#2563EB')], ['Expiry check · bakery', 'Due 2:00 PM', pill('Later', '#94A3B8')],
      ].map(([t, s, e]) => ({ icon: 'TaskDone01', title: t, sub: s, end: e })))}`,
    },
    {
      headline: ['Clock in', 'with a tap.'],
      body: h`${nav('Attendance')}
      <div style="display:grid;place-items:center;margin:10px 0 14px">${ring(64, 230, 14, 'var(--acc)', h`<div class="muted" style="font-size:12.5px">On shift</div><div style="font-size:38px;font-weight:650;letter-spacing:-.04em">05:12</div><div class="muted" style="font-size:12.5px">of 8 h</div>`)}</div>
      <div class="px">${btn('Start break', 'ghost', 'Coffee02')}</div>
      ${sec('This week')}
      ${list([['Mon', '7:02 AM – 3:05 PM', '8h 03m'], ['Tue', '6:58 AM – 3:01 PM', '8h 03m'], ['Wed', '7:10 AM – 3:00 PM', '7h 50m']].map(([d, s, e]) => ({ icon: 'Clock01', title: d, sub: s, end: e })))}`,
    },
  ],
};

const ar = {
  id: 'ar-indoor-navigation',
  name: 'NaviGO',
  theme: { mode: 'dark', acc: '#22D3EE', accfg: '#031A1F' },
  screens: [
    {
      headline: ['Indoor maps,', 'in AR.'],
      lightStatus: true,
      body: h`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#3b3a40 0%,#2a2930 45%,#1b1a1f 100%)"></div>
      <svg style="position:absolute;inset:0" width="390" height="870" viewBox="0 0 390 870"><path d="M0 330 L150 300 L240 300 L390 330" stroke="rgba(255,255,255,.12)" stroke-width="2" fill="none"/><path d="M0 870 L150 300 M390 870 L240 300" stroke="rgba(255,255,255,.08)" stroke-width="2"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => { const y = 840 - i * 95; const s = 1 - i * 0.14; return `<path d="M${195 - 34 * s} ${y} L195 ${y - 30 * s} L${195 + 34 * s} ${y}" stroke="#22D3EE" stroke-width="${10 * s}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${1 - i * 0.12}"/>`; }).join('')}</svg>
      <div style="position:relative;padding:8px 16px 0">${card(h`<div class="flex" style="gap:10px"><span class="ri">${ic('Location01', 20)}</span><div style="flex:1"><small class="muted">Navigating to</small><b style="display:block">Food court · Level 2</b></div><b class="acc">48 m</b></div>`, 'background:rgba(20,20,24,.72);backdrop-filter:blur(14px)')}</div>
      <div style="position:absolute;left:16px;right:16px;top:560px">${card(h`<div class="flex" style="gap:12px"><span class="ri">${ic('ArrowUpRight01', 22)}</span><div><b>Turn right after the escalator</b><div class="muted" style="font-size:13px">Then 20 m straight</div></div></div>`, 'background:rgba(20,20,24,.78);backdrop-filter:blur(14px)')}</div>`,
    },
    {
      headline: ['Pick where', 'you’re going.'],
      body: h`${nav('Choose a destination', { left: 'Cancel01' })}
      ${search('Shops, gates, restrooms…')}
      ${chips(['Popular', 'Food', 'Shops', 'Services'], 0)}
      ${list([
        ['Food court', 'Level 2 · 3 min walk', 'Restaurant01'], ['Pharmacy', 'Level 1 · 2 min walk', 'Medicine02'], ['Gate B · Parking', 'Ground · 5 min walk', 'Car01'], ['Restrooms', 'Level 2 · 1 min walk', 'Toilet01'], ['Customer service', 'Ground · 4 min walk', 'CustomerService01'],
      ].map(([t, s, i]) => ({ icon: i, title: t, sub: s, end: ic('ArrowRight01', 18) })))}
      <div class="px" style="margin-top:14px">${btn('Scan a marker to start', 'primary', 'QrCode')}</div>`,
    },
  ],
};

// ---------- games ----------
const stars = (n, seed = 5) => {
  let x = seed;
  const r = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: n }, () => `<i style="position:absolute;left:${r() * 100}%;top:${r() * 100}%;width:${1 + r() * 2.4}px;height:${1 + r() * 2.4}px;border-radius:50%;background:#fff;opacity:${0.3 + r() * 0.7}"></i>`).join('');
};
const laser = {
  id: 'laser-defender',
  name: 'Laser Defender',
  theme: { mode: 'dark', acc: '#22D3EE', accfg: '#00131A', bg: '#070A1F' },
  screens: [
    {
      headline: ['Protect the', 'planet.'],
      lightStatus: true,
      body: h`<div style="position:absolute;inset:0;background:radial-gradient(80% 50% at 50% 30%,#2b1d6b,#070A1F 70%)">${stars(90)}</div>
      <div style="position:relative;text-align:center;padding-top:120px"><div class="mono" style="color:#22D3EE;letter-spacing:.3em;font-size:12px">ARCADE SHOOTER</div>
      <div style="font-size:54px;font-weight:800;letter-spacing:-.03em;line-height:.95;margin-top:10px;background:linear-gradient(180deg,#fff,#7DD3FC);-webkit-background-clip:text;color:transparent">LASER<br>DEFENDER</div>
      <div style="margin:46px auto 0;width:110px;height:110px;color:#22D3EE;filter:drop-shadow(0 0 22px #22D3EE)">${ic('Rocket01', 110)}</div>
      <div style="margin-top:46px;display:grid;gap:12px;padding:0 60px">${btn('Start', 'primary', 'Play')}${btn('Leaderboard', 'ghost', 'Award01')}</div></div>`,
    },
    {
      headline: ['Waves get', 'harder.'],
      lightStatus: true,
      body: h`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#0b0f2e,#070A1F)">${stars(120, 9)}</div>
      <div class="flex between mono" style="position:relative;padding:4px 20px;color:#fff;font-size:15px"><span>WAVE 7</span><span style="color:#22D3EE">♥ ♥ ♥</span><span>04,620</span></div>
      ${[[70, 120], [170, 90], [270, 130], [120, 210], [230, 220]].map(([x, y]) => `<div style="position:absolute;left:${x}px;top:${y}px;color:#F472B6;filter:drop-shadow(0 0 10px #F472B6);transform:rotate(180deg)">${ic('Airplane01', 42)}</div>`).join('')}
      ${[[188, 330], [188, 410], [188, 480]].map(([x, y]) => `<i style="position:absolute;left:${x}px;top:${y}px;width:4px;height:30px;border-radius:3px;background:#22D3EE;box-shadow:0 0 12px #22D3EE"></i>`).join('')}
      <i style="position:absolute;left:92px;top:262px;width:4px;height:22px;border-radius:3px;background:#F472B6;box-shadow:0 0 12px #F472B6"></i>
      <div style="position:absolute;left:162px;top:540px;color:#22D3EE;filter:drop-shadow(0 0 16px #22D3EE)">${ic('Rocket01', 60)}</div>`,
    },
  ],
};

const runner = {
  id: '3d-runner-game',
  name: 'Pirate Runner',
  theme: { mode: 'dark', acc: '#FACC15', accfg: '#1A1400', bg: '#0b1a2a' },
  screens: [
    {
      headline: ['Run the', 'jungle path.'],
      lightStatus: true,
      body: h`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#7DD3FC 0%,#BAE6FD 30%,#166534 31%,#14532D 100%)"></div>
      <svg style="position:absolute;inset:0" width="390" height="870" viewBox="0 0 390 870"><path d="M170 270 L220 270 L390 870 L0 870 Z" fill="#A16207"/><path d="M182 270 L208 270 L250 870 L140 870 Z" fill="#CA8A04" opacity=".5"/>
      ${[0, 1, 2, 3, 4, 5, 6].map((i) => { const y = 300 + i * i * 14; return `<circle cx="${60 - i * 8}" cy="${y}" r="${18 + i * 6}" fill="#15803D"/><circle cx="${330 + i * 8}" cy="${y + 10}" r="${18 + i * 6}" fill="#166534"/>`; }).join('')}
      ${[0, 1, 2].map((i) => `<circle cx="${195 + (i - 1) * 18}" cy="${360 + i * 40}" r="${7 + i * 2}" fill="#FACC15" stroke="#fff" stroke-width="2"/>`).join('')}
      <ellipse cx="195" cy="690" rx="40" ry="10" fill="rgba(0,0,0,.25)"/><circle cx="195" cy="585" r="26" fill="#7C2D12"/><rect x="172" y="605" width="46" height="70" rx="16" fill="#9A3412"/><path d="M170 572 Q195 540 220 572 Z" fill="#111"/></svg>
      <div class="flex between mono" style="position:relative;padding:4px 18px;color:#0b1a2a;font-weight:700"><span>1,284 m</span><span>● 312</span></div>`,
    },
    {
      headline: ['Swipe, jump,', 'collect.'],
      body: h`<div style="text-align:center;padding:30px 20px 0"><div class="mono acc" style="letter-spacing:.24em;font-size:12px">RUN OVER</div><div style="font-size:56px;font-weight:750;letter-spacing:-.04em;margin-top:6px">2,940 m</div><div class="muted">New best distance</div></div>
      <div class="px" style="margin-top:22px">${grid(3, [card(stat('418', 'Coins')), card(stat('×6', 'Combo')), card(stat('12', 'Chests'))].join(''), 10)}</div>
      ${sec('Leaderboard')}
      ${list([['1', 'Captain Ana', '4,210 m'], ['2', 'You', '2,940 m'], ['3', 'Redbeard', '2,610 m'], ['4', 'Marlin', '1,980 m']].map(([n, t, e]) => ({ art: avatar(n, n === '2' ? '#FACC15' : '#334155', 38), title: t, end: e })))}
      <div class="px" style="margin-top:14px">${btn('Run again', 'primary', 'Refresh')}</div>`,
    },
  ],
};

const unity = {
  id: 'basic-tutorial-apps-in-unity',
  name: 'Unity Tutorials',
  theme: { mode: 'dark', acc: '#A3E635', accfg: '#0F1A02' },
  screens: [
    {
      headline: ['Learn by', 'building games.'],
      body: h`${big('Unity basics', '6 tutorials · build as you go')}
      <div class="px" style="display:grid;gap:12px">${[
        ['Roll-a-ball', 'Physics, input and a camera that follows', '#A3E635', '#3F6212', 'FootballIcon'.replace('Icon', ''), 100],
        ['Space shooter', 'Prefabs, spawning and collisions', '#22D3EE', '#0E7490', 'Rocket01', 70],
        ['Endless runner', 'Procedural tiles and swipe input', '#FACC15', '#A16207', 'RunningShoes', 20],
      ].map(([t, d, a, b, i, p]) => card(h`<div class="flex" style="gap:14px">${art(a, b, i, { h: 70, w: 70, r: 18, iconSize: 30 })}<div style="flex:1"><b>${t}</b><div class="muted" style="font-size:13px;margin:3px 0 8px">${d}</div>${progress(p)}</div></div>`)).join('')}</div>`,
    },
  ],
};

// ---------- other apps ----------
const streamy = {
  id: 'streamy-app-watch-party',
  name: 'Streamy',
  theme: { mode: 'dark', acc: '#F43F5E', accfg: '#fff' },
  screens: [
    {
      headline: ['Watch together,', 'from anywhere.'],
      body: h`<div style="position:relative">${art('#F43F5E', '#4C0519', 'Film01', { h: 230, r: 0, iconSize: 70 })}<div class="scrim"></div><div style="position:absolute;left:16px;bottom:14px;right:16px;color:#fff"><div class="flex" style="gap:6px">${pill('● LIVE', '#fff')}<small style="opacity:.85">Movie night · 5 watching</small></div><div class="prog" style="margin-top:12px;background:rgba(255,255,255,.25)"><i style="width:42%;background:#F43F5E"></i></div></div></div>
      <div class="flex px" style="gap:-8px;margin-top:14px">${['A', 'R', 'M', 'S', 'J'].map((x, i) => `<span style="margin-left:${i ? -10 : 0}px;border:2px solid var(--bg);border-radius:50%">${avatar(x, ['#F43F5E', '#A78BFA', '#34D399', '#FBBF24', '#60A5FA'][i], 36)}</span>`).join('')}<span class="muted" style="margin-left:10px;font-size:13px">in sync · 0.2 s apart</span></div>
      <div class="px" style="margin-top:14px;display:grid;gap:10px">${[['Ravi', 'this scene 😂', '#A78BFA'], ['Meera', 'pause for snacks?', '#34D399'], ['Sam', 'back in 2', '#FBBF24']].map(([n, m, c]) => `<div class="flex" style="gap:10px">${avatar(n[0], c, 30)}<div class="card" style="padding:9px 12px;border-radius:14px"><b style="font-size:12.5px">${n}</b><div style="font-size:14px">${m}</div></div></div>`).join('')}</div>`,
    },
    {
      headline: ['Rooms for', 'every crowd.'],
      body: h`${big('Rooms', 'Join a party or start your own', `<span class="nb">${ic('Add01', 20)}</span>`)}
      <div class="px" style="display:grid;gap:12px">${[['Friday movie night', '5 watching · Interstellar', '#F43F5E', '#4C0519'], ['Anime club', '12 watching · Episode 8', '#8B5CF6', '#2E1065'], ['Cricket live', '31 watching · 2nd innings', '#10B981', '#064E3B']].map(([t, s, a, b]) => card(h`<div class="flex" style="gap:12px">${art(a, b, 'PlayCircle', { h: 64, w: 96, r: 12, iconSize: 26 })}<div style="flex:1"><b>${t}</b><div class="muted" style="font-size:13px">${s}</div></div>${btn('Join', 'ghost')}</div>`, 'padding:12px')).join('')}</div>`,
    },
  ],
};

const food = {
  id: 'food-delivery-app',
  name: 'Food Delivery',
  theme: { mode: 'light', acc: '#F97316', accfg: '#fff' },
  screens: [
    {
      headline: ['Hungry?', 'Sorted.'],
      body: h`<div class="flex between px" style="padding-bottom:10px"><div><small class="muted">Deliver to</small><div style="font-weight:650">Home · Kakkanad</div></div>${avatar('A', '#F97316', 38)}</div>
      ${search('Biryani, pizza, burgers…')}
      ${chips(['All', 'Biryani', 'Pizza', 'Burgers', 'Desserts'], 0)}
      ${sec('Near you', 'See all')}
      <div class="px" style="display:grid;gap:14px">${[['Paragon', 'Biryani · Kerala', '4.6', '25 min', '#FDBA74', '#C2410C', 'RiceBowl01'], ['Pizza Lab', 'Wood-fired pizza', '4.4', '30 min', '#FCA5A5', '#B91C1C', 'Pizza01']].map(([t, s, r, m, a, b, i]) => `<div>${art(a, b, i, { h: 140, r: 18, iconSize: 50 })}<div class="flex between" style="margin-top:8px"><b>${t}</b>${pill('★ ' + r, '#16A34A')}</div><small class="muted">${s} · ${m}</small></div>`).join('')}</div>`,
    },
    {
      headline: ['Live from', 'kitchen to door.'],
      theme: { mapbg: '#EFEBE5', maproad: '#fff', mapblock: 'rgba(0,0,0,.04)' },
      body: h`${nav('Order on the way')}
      ${map({ hgt: 270, pins: [[90, 60], [280, 210]] })}
      <div class="px" style="margin-top:-28px;position:relative">${card(h`<div class="flex between"><div><b style="font-size:18px">12 min away</b><div class="muted" style="font-size:13px">Arun is on the way · KL 07 AB 1234</div></div>${avatar('AR', '#F97316', 44)}</div><div class="flex" style="gap:10px;margin-top:14px">${btn('Call', 'ghost', 'Call')}${btn('Chat', 'ghost', 'Message01')}</div>`, 'box-shadow:0 12px 30px rgba(0,0,0,.08)')}</div>
      <div class="px" style="margin-top:12px">${card('<b>Chicken biryani ×2, Lime soda ×1</b><div class="muted" style="font-size:13px;margin-top:4px">Paragon · ₹640 · Paid</div>')}</div>`,
    },
  ],
};

const travel = {
  id: 'traveling-app',
  name: 'Travel Planner',
  theme: { mode: 'dark', acc: '#38BDF8', accfg: '#04121C' },
  screens: [
    {
      headline: ['Plan the trip,', 'not the stress.'],
      body: h`${big('Where to next?', '3 trips planned this year')}
      ${search('Search places, stays, things to do')}
      <div class="px">${art('#38BDF8', '#0C4A6E', 'Mountain', { h: 210, r: 24, iconSize: 72, label: '<small style="font-weight:500;opacity:.85">Next trip · 12 Jan</small><br>Munnar, Kerala' })}</div>
      ${sec('Popular')}
      <div class="px">${grid(2, [['Goa', '#FDBA74', '#9A3412', 'Beach'], ['Ladakh', '#A5B4FC', '#3730A3', 'MountainSnow']].map(([t, a, b, i]) => art(a, b, i, { h: 120, r: 18, label: t, iconSize: 40 })).join(''))}</div>`,
    },
    {
      headline: ['Every day,', 'planned out.'],
      body: h`${nav('Munnar · 3 days', { right: 'Share01' })}
      ${chips(['Day 1', 'Day 2', 'Day 3'], 0)}
      <div class="px" style="display:grid;gap:10px">${[['8:00 AM', 'Drive from Kochi', '4 h · 130 km', 'Car01'], ['1:00 PM', 'Check in · Tea County', 'Hotel', 'Hotel01'], ['3:30 PM', 'Tea museum', '1 h 30 m', 'Leaf01'], ['6:00 PM', 'Sunset at Top Station', '45 min drive', 'Sun03']].map(([t, n, s, i]) => card(h`<div class="flex" style="gap:12px"><span class="mono muted" style="width:62px;font-size:12px">${t}</span><span class="ri">${ic(i, 20)}</span><div><b>${n}</b><div class="muted" style="font-size:13px">${s}</div></div></div>`, 'padding:12px')).join('')}</div>`,
    },
  ],
};

const reels = {
  id: 'random-reels-like-app-content-from-youtube',
  name: 'Reels Feed',
  theme: { mode: 'dark', acc: '#FB7185', accfg: '#fff' },
  screens: [
    {
      headline: ['Short videos,', 'endless scroll.'],
      lightStatus: true,
      body: h`<div style="position:absolute;inset:0">${art('#7C3AED', '#0F172A', '', { h: 870, r: 0 })}</div><div class="scrim"></div>
      <div style="position:absolute;right:14px;top:400px;display:grid;gap:22px;color:#fff;text-align:center">${[['FavouriteIcon'.replace('Icon',''), '24.1K'], ['Comment01', '312'], ['Share01', 'Share']].map(([i, t]) => `<div>${ic(i, 30)}<small style="display:block;font-size:12px;margin-top:4px">${t}</small></div>`).join('')}</div>
      <div style="position:absolute;left:16px;right:80px;top:560px;color:#fff"><div class="flex" style="gap:8px">${avatar('K', '#FB7185', 32)}<b>@kitchenstories</b></div><p style="margin-top:8px;font-size:14px;line-height:1.4">Three-ingredient dessert in 60 seconds 🍫</p><div class="flex" style="gap:6px;margin-top:8px;font-size:13px;opacity:.85">${ic('MusicNote01', 15)} Original audio</div></div>
      <div style="position:absolute;left:0;right:0;top:56px;display:flex;justify-content:center;gap:18px;color:#fff;font-weight:600"><span style="opacity:.6">Following</span><span>For you</span></div>`,
    },
    {
      headline: ['Picked from', 'what you watch.'],
      body: h`${big('Explore', 'Short videos from YouTube, sorted by mood')}
      ${chips(['Trending', 'Food', 'Comedy', 'Travel', 'Music'], 0)}
      <div class="px">${grid(3, [['#F472B6', '#831843'], ['#60A5FA', '#1E3A8A'], ['#FBBF24', '#78350F'], ['#34D399', '#064E3B'], ['#A78BFA', '#4C1D95'], ['#FB923C', '#7C2D12']].map(([a, b], i) => art(a, b, 'PlayIcon'.replace('Icon', ''), { h: 170, r: 14, iconSize: 26, label: `<small>${['1.2M', '840K', '2.4M', '96K', '410K', '1.1M'][i]}</small>` })).join(''), 8)}</div>`,
    },
  ],
};

export default [vcare, nesto, picker, worker, ar, laser, runner, unity, streamy, food, travel, reels];
