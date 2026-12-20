import { h, ic, art, spark, bars, pill, avatar, progress, ring, map } from '../kit.mjs';

// Landscape UI is written at 1280 px wide; about 680 px of height is visible in the frame.
const shell = ({ brand, logo = 'Grid', links, active = 0, main, width = 232 }) =>
  h`<div style="display:flex;height:100%"><div class="side" style="width:${width}px"><div class="brand"><span class="ri" style="width:32px;height:32px;border-radius:9px">${ic(logo, 18)}</span>${brand}</div>${links.map(([i, t], k) => `<div class="lk ${k === active ? 'on' : ''}">${ic(i, 18)}${t}</div>`).join('')}</div><div class="main">${main}</div></div>`;
const top = (title, right = '') => h`<div class="topbar"><div class="h1">${title}</div><div class="flex" style="gap:10px">${right}</div></div>`;
const kpis = (items) => h`<div style="display:grid;grid-template-columns:repeat(${items.length},1fr);gap:14px;margin-bottom:18px">${items.map(([l, v, d, c = '#34D399']) => `<div class="kpi"><small>${l}</small><b>${v}</b>${d ? `<span class="pill" style="margin-top:8px;color:${c};background:color-mix(in srgb, ${c} 14%, transparent)">${d}</span>` : ''}</div>`).join('')}</div>`;
const table = (cols, rows) => h`<div class="kpi" style="padding:6px 8px"><table class="tbl"><tr>${cols.map((c) => `<th>${c}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const wbtn = (t, kind = 'primary', i = '') => `<span class="btn ${kind}" style="height:40px;border-radius:11px;font-size:14px;padding:0 16px">${i ? ic(i, 16) : ''}${t}</span>`;
const inputBox = (t, i = 'Search01', w = 280) => `<span style="display:inline-flex;align-items:center;gap:8px;height:40px;width:${w}px;padding:0 12px;border-radius:11px;background:var(--soft);color:var(--sub)">${ic(i, 16)}${t}</span>`;

const indoorDash = {
  id: 'indoor-map-dashboard',
  name: 'NaviGO Dashboard',
  frame: 'web',
  url: 'dashboard.navigo.app',
  theme: { mode: 'dark', acc: '#22D3EE', accfg: '#031A1F' },
  screens: [
    {
      headline: ['Map the building,', 'place the markers.'],
      body: shell({
        brand: 'NaviGO', logo: 'Navigation03', active: 1,
        links: [['Home01', 'Overview'], ['MapIcon'.replace('Icon',''), 'Floor plans'], ['QrCode', 'AR markers'], ['Location01', 'Destinations'], ['Analytics01', 'Analytics'], ['Settings01', 'Settings']],
        main: h`${top('Lulu Mall · Level 2', `${wbtn('Floors: L2', 'ghost', 'Layers01')}${wbtn('Add marker', 'primary', 'Add01')}`)}
        <div style="display:grid;grid-template-columns:1fr 300px;gap:16px">
          <div class="kpi" style="padding:0;overflow:hidden;height:540px;position:relative;background:#141a1c">
            <svg width="100%" height="100%" viewBox="0 0 700 540">
              <g fill="rgba(34,211,238,.06)" stroke="rgba(34,211,238,.35)" stroke-width="1.5">
                <rect x="40" y="40" width="190" height="140" rx="8"/><rect x="250" y="40" width="160" height="140" rx="8"/><rect x="430" y="40" width="230" height="140" rx="8"/>
                <rect x="40" y="330" width="250" height="170" rx="8"/><rect x="310" y="330" width="120" height="170" rx="8"/><rect x="450" y="330" width="210" height="170" rx="8"/>
              </g>
              <g fill="#9C988F" font-size="13" font-family="Geist Variable"><text x="58" y="68">Food court</text><text x="268" y="68">Pharmacy</text><text x="448" y="68">Electronics</text><text x="58" y="358">Hypermarket</text><text x="328" y="358">Restrooms</text><text x="468" y="358">Cinema</text></g>
              <path d="M120 260 C 220 240, 330 290, 560 255" stroke="#22D3EE" stroke-width="5" fill="none" stroke-dasharray="2 12" stroke-linecap="round"/>
              ${[[120, 260], [300, 262], [460, 268], [560, 255]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 0 || i === 3 ? 11 : 7}" fill="${i === 3 ? '#22D3EE' : '#0B0B0C'}" stroke="#22D3EE" stroke-width="3"/>`).join('')}
              ${[[150, 120], [330, 120], [540, 120], [170, 420], [370, 420], [560, 420]].map(([x, y]) => `<rect x="${x - 9}" y="${y - 9}" width="18" height="18" rx="4" fill="#22D3EE" opacity=".9"/>`).join('')}
            </svg>
            <div style="position:absolute;left:16px;bottom:16px" class="flex">${pill('6 markers live', '#22D3EE')}&nbsp;${pill('Route preview', '#FBBF24')}</div>
          </div>
          <div style="display:grid;gap:14px;align-content:start">
            <div class="kpi"><small>Marker</small><b style="font-size:20px">L2 · Food court entrance</b><div class="muted" style="margin-top:6px">QR marker · anchored 2 days ago</div><div style="margin-top:14px;height:120px;border-radius:12px;background:#0f1416;display:grid;place-items:center;color:#22D3EE">${ic('QrCode', 64)}</div></div>
            <div class="kpi"><small>Scans today</small><b>1,284</b><div style="margin-top:8px">${spark([40, 52, 48, 70, 66, 90, 84, 110], { w: 250, hgt: 70 })}</div></div>
          </div>
        </div>`,
      }),
    },
    {
      headline: ['See how people', 'move through it.'],
      body: shell({
        brand: 'NaviGO', logo: 'Navigation03', active: 4,
        links: [['Home01', 'Overview'], ['MapIcon'.replace('Icon',''), 'Floor plans'], ['QrCode', 'AR markers'], ['Location01', 'Destinations'], ['Analytics01', 'Analytics'], ['Settings01', 'Settings']],
        main: h`${top('Analytics', `${wbtn('Last 30 days', 'ghost', 'Calendar03')}${wbtn('Export', 'ghost', 'Download01')}`)}
        ${kpis([['Navigations', '18,420', '+24%'], ['Avg. route', '142 m'], ['Markers scanned', '41,902', '+12%'], ['Top destination', 'Food court']])}
        <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:16px">
          <div class="kpi"><div class="flex between"><b style="font-size:16px">Daily navigations</b><span class="muted">Dec</span></div><div style="margin-top:16px">${spark([320, 410, 380, 520, 610, 580, 690, 720, 640, 810, 870, 790, 920, 1010], { w: 640, hgt: 230 })}</div></div>
          <div class="kpi"><b style="font-size:16px">Top destinations</b>${[['Food court', 86], ['Hypermarket', 71], ['Cinema', 54], ['Restrooms', 47], ['Pharmacy', 30]].map(([t, p]) => `<div style="margin-top:16px"><div class="flex between" style="font-size:13.5px;margin-bottom:6px"><span>${t}</span><span class="muted">${p}%</span></div>${progress(p)}</div>`).join('')}</div>
        </div>`,
      }),
    },
  ],
};

const uacUser = {
  id: 'uniqueautocorp-user-web-app',
  name: 'UniqueAutoCorp',
  frame: 'web',
  url: 'uniqueautocorp.com',
  theme: { mode: 'dark', acc: '#A3E635', accfg: '#0F1A02', bg: '#0A0B0A' },
  screens: [
    {
      headline: ['Car culture,', 'online.'],
      body: h`<div style="position:relative;height:100%;overflow:hidden">
        <div style="position:absolute;inset:0;background:radial-gradient(60% 70% at 70% 60%,#1f2a12,#0A0B0A 70%)"></div>
        <svg style="position:absolute;right:-40px;bottom:-10px;opacity:.95" width="820" height="420" viewBox="0 0 820 420"><defs><linearGradient id="car" x1="0" x2="1"><stop offset="0" stop-color="#7f1d1d"/><stop offset="1" stop-color="#dc2626"/></linearGradient></defs>
          <ellipse cx="420" cy="380" rx="360" ry="24" fill="rgba(0,0,0,.6)"/>
          <path d="M80 300 C 110 230, 200 210, 300 200 L 380 140 C 420 115, 560 112, 610 140 L 700 200 C 760 210, 790 240, 790 300 L 790 330 L 80 330 Z" fill="url(#car)"/>
          <path d="M395 150 L 590 148 L 660 200 L 340 205 Z" fill="#1c1c1f" opacity=".85"/>
          <circle cx="230" cy="330" r="52" fill="#111"/><circle cx="230" cy="330" r="26" fill="#A3E635" opacity=".25"/><circle cx="650" cy="330" r="52" fill="#111"/><circle cx="650" cy="330" r="26" fill="#A3E635" opacity=".25"/></svg>
        <div style="position:relative;display:flex;justify-content:space-between;align-items:center;padding:22px 48px"><b style="font-size:18px;letter-spacing:-.02em">Unique<span class="acc">AutoCorp</span></b><div class="flex muted" style="gap:30px;font-size:14px"><span style="color:var(--fg)">Home</span><span>Services</span><span>Offers</span><span>Gallery</span><span>About</span></div>${wbtn('Book a visit', 'primary')}</div>
        <div style="position:relative;padding:90px 48px 0;max-width:620px"><div class="mono acc" style="font-size:12px;letter-spacing:.2em">WE BELIEVE IN SIMPLICITY AND EXCELLENCE</div><div style="font-size:76px;font-weight:650;letter-spacing:-.05em;line-height:.95;margin-top:16px">Tuned to<br><span class="serif acc" style="font-size:1.1em">perfection.</span></div><p class="muted" style="font-size:17px;margin-top:20px;line-height:1.5">Detailing, wraps, performance tuning and restoration under one roof.</p><div class="flex" style="gap:12px;margin-top:26px">${wbtn('Explore services', 'primary', 'ArrowRight01')}${wbtn('View gallery', 'ghost')}</div></div>
      </div>`,
    },
    {
      headline: ['Pick a service,', 'book a slot.'],
      body: h`<div style="padding:26px 48px"><div class="flex between"><b style="font-size:18px">Unique<span class="acc">AutoCorp</span></b>${wbtn('My bookings', 'ghost', 'Calendar03')}</div>
        <div class="h1" style="font-size:34px;margin-top:30px">Services</div><p class="muted" style="margin-top:6px">Every job starts with a free inspection.</p>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:22px">${[['Ceramic coating', 'from ₹18,000', '#A3E635', '#365314', 'Shield01'], ['Full body wrap', 'from ₹55,000', '#F472B6', '#831843', 'PaintBrush02'], ['Stage 1 tune', 'from ₹32,000', '#FB923C', '#7C2D12', 'Dashboard'.replace('Dashboard', 'DashboardSpeed01')], ['Restoration', 'Quote on visit', '#60A5FA', '#1E3A8A', 'Wrench01']].map(([t, p, a, b, i]) => `<div class="kpi" style="padding:12px">${art(a, b, i, { h: 150, r: 12, iconSize: 46 })}<b style="display:block;margin-top:12px;font-size:16px">${t}</b><small class="muted">${p}</small><div style="margin-top:12px">${wbtn('Book', 'ghost')}</div></div>`).join('')}</div></div>`,
    },
  ],
};

const uacAdmin = {
  id: 'uniqueautocorp-admin-console',
  name: 'UAC Admin',
  frame: 'web',
  url: 'admin.uniqueautocorp.com',
  theme: { mode: 'light', acc: '#65A30D', accfg: '#fff' },
  screens: [
    {
      headline: ['Every lead and booking,', 'one console.'],
      body: shell({
        brand: 'UAC Admin', logo: 'Car01', active: 1,
        links: [['Home01', 'Dashboard'], ['Calendar03', 'Bookings'], ['UserMultiple', 'Customers'], ['Wrench01', 'Services'], ['Image01', 'Gallery'], ['Settings01', 'Settings']],
        main: h`${top('Bookings', `${inputBox('Search bookings')}${wbtn('New booking', 'primary', 'Add01')}`)}
        ${kpis([['This week', '42', '+8'], ['Revenue', '₹6.8L', '+14%'], ['In workshop', '9'], ['Avg. rating', '4.8 ★']])}
        ${table(['Customer', 'Vehicle', 'Service', 'Date', 'Status', 'Amount'], [
          [`<span class="flex" style="gap:8px">${avatar('AK', '#65A30D', 26)}Arjun K</span>`, 'Mahindra Thar', 'Ceramic coating', '20 Dec', pill('Confirmed', '#16A34A'), '₹18,000'],
          [`<span class="flex" style="gap:8px">${avatar('NS', '#0EA5E9', 26)}Neha S</span>`, 'Honda City', 'Full body wrap', '21 Dec', pill('Quote sent', '#F59E0B'), '₹58,500'],
          [`<span class="flex" style="gap:8px">${avatar('RM', '#A855F7', 26)}Rahul M</span>`, 'VW Polo GT', 'Stage 1 tune', '21 Dec', pill('In workshop', '#2563EB'), '₹32,000'],
          [`<span class="flex" style="gap:8px">${avatar('FT', '#F43F5E', 26)}Fathima T</span>`, 'Contessa 1996', 'Restoration', '23 Dec', pill('Inspection', '#64748B'), '—'],
          [`<span class="flex" style="gap:8px">${avatar('JV', '#14B8A6', 26)}Joel V</span>`, 'Hyundai i20', 'Ceramic coating', '24 Dec', pill('Confirmed', '#16A34A'), '₹18,000'],
        ])}`,
      }),
    },
    {
      headline: ['Edit the site', 'without a developer.'],
      body: shell({
        brand: 'UAC Admin', logo: 'Car01', active: 3,
        links: [['Home01', 'Dashboard'], ['Calendar03', 'Bookings'], ['UserMultiple', 'Customers'], ['Wrench01', 'Services'], ['Image01', 'Gallery'], ['Settings01', 'Settings']],
        main: h`${top('Edit service', `${wbtn('Preview', 'ghost', 'View')}${wbtn('Publish', 'primary')}`)}
        <div style="display:grid;grid-template-columns:1fr 360px;gap:18px">
          <div class="kpi" style="display:grid;gap:14px">${[['Title', 'Ceramic coating'], ['Starting price', '₹18,000'], ['Duration', '2 days']].map(([l, v]) => `<div><small style="display:block;margin-bottom:6px">${l}</small><div style="height:42px;border-radius:10px;border:1px solid var(--line);display:flex;align-items:center;padding:0 12px">${v}</div></div>`).join('')}<div><small style="display:block;margin-bottom:6px">Description</small><div style="height:110px;border-radius:10px;border:1px solid var(--line);padding:12px;line-height:1.5">Nine-H ceramic protection with a two-year warranty. Includes paint correction and a free top-up at six months.</div></div><div class="flex between"><span>Show on homepage</span><span class="tog on"><i></i></span></div></div>
          <div class="kpi"><small>Cover image</small><div style="margin-top:8px">${art('#A3E635', '#365314', 'Shield01', { h: 200, r: 12, iconSize: 60 })}</div><div class="flex" style="gap:8px;margin-top:12px">${art('#D9F99D', '#4D7C0F', '', { h: 64, w: 90, r: 8 })}${art('#BEF264', '#3F6212', '', { h: 64, w: 90, r: 8 })}${art('#ECFCCB', '#65A30D', '', { h: 64, w: 90, r: 8 })}</div></div>
        </div>`,
      }),
    },
  ],
};

const listing = {
  id: 'app-listing-console',
  name: 'Riafy App Console',
  frame: 'web',
  url: 'apps.riafy.me',
  theme: { mode: 'dark', acc: '#818CF8', accfg: '#0B0B1E', bg: '#111218', card: '#191A23', soft: '#22232F' },
  screens: [
    {
      headline: ['136 apps,', 'one console.'],
      body: shell({
        brand: 'Riafy', logo: 'Store01'.replace('Store01', 'AppStore'), active: 0,
        links: [['Grid', 'All apps'], ['Android', 'Android'], ['SmartPhone01', 'iOS'], ['Tv01', 'TV'], ['Analytics01', 'Installs'], ['Settings01', 'Settings']],
        main: h`${top('136 apps', `${inputBox('Search apps')}${wbtn('Upload build', 'primary', 'Upload01')}`)}
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px">${[
          ['Learn Crafts and DIY', 'com.stream.crafts', '#FB7185', '#9F1239', 'Scissor01', '1.2M'], ['Learn to Draw Anime', 'com.stream.drawing', '#A78BFA', '#4C1D95', 'PaintBrush02', '640K'], ['Eye Makeup Tutorials', 'com.riafy.eyes', '#F472B6', '#831843', 'View', '410K'],
          ['Paper Crafts', 'com.stream.papercrafts', '#FBBF24', '#92400E', 'Origami', '380K'], ['Learn Dance at Home', 'com.stream.dance', '#34D399', '#065F46', 'MusicNote01', '920K'], ['Piano Lessons', 'com.stream.piano', '#22D3EE', '#155E75', 'MusicNote02', '1.1M'],
          ['Hairstyles', 'com.stream.hair', '#FDBA74', '#9A3412', 'Scissor01', '530K'], ['Magic Tricks', 'com.stream.magic', '#C084FC', '#581C87', 'MagicWand01', '270K'], ['Yoga for Beginners', 'com.stream.yoga', '#86EFAC', '#166534', 'Yoga01', '760K'],
        ].map(([t, p, a, b, i, n]) => `<div class="kpi flex" style="gap:14px;padding:14px">${art(a, b, i, { h: 64, w: 64, r: 16, iconSize: 28 })}<div style="flex:1;min-width:0"><b style="display:block;font-size:15px">${t}</b><small class="muted mono" style="font-size:11.5px">${p}</small><div class="flex" style="gap:8px;margin-top:8px">${pill(n + ' installs', '#818CF8')}${pill('Live', '#34D399')}</div></div></div>`).join('')}</div>`,
      }),
    },
    {
      headline: ['Release notes to', 'rollout, tracked.'],
      body: shell({
        brand: 'Riafy', logo: 'AppStore', active: 4,
        links: [['Grid', 'All apps'], ['Android', 'Android'], ['SmartPhone01', 'iOS'], ['Tv01', 'TV'], ['Analytics01', 'Installs'], ['Settings01', 'Settings']],
        main: h`${top('Piano Lessons · com.stream.piano', `${wbtn('v4.2.0', 'ghost', 'GitBranch')}`)}
        ${kpis([['Installs', '1.1M', '+3.1%'], ['Rating', '4.6 ★'], ['Crash-free', '99.4%', '+0.2%'], ['Rollout', '50%', '', '#818CF8']])}
        <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:16px"><div class="kpi"><b>Daily installs</b><div style="margin-top:14px">${bars([30, 34, 31, 40, 46, 44, 52, 58, 50, 61, 66, 70, 64, 72], { hgt: 200 })}</div></div>
        <div class="kpi"><b>Release history</b>${[['4.2.0', 'Rolling out · 50%', '#818CF8'], ['4.1.3', 'Live · 100%', '#34D399'], ['4.1.2', 'Halted · crash spike', '#F87171'], ['4.1.0', 'Live · 100%', '#34D399']].map(([v, s, c]) => `<div class="flex between" style="padding:12px 0;border-bottom:1px solid var(--line)"><span class="mono">${v}</span>${pill(s, c)}</div>`).join('')}</div></div>`,
      }),
    },
  ],
};

const pharma = {
  id: 'pharma-app',
  name: 'MVR Pharma Care',
  frame: 'web',
  url: 'erp.mvrpharmacare.in',
  theme: { mode: 'light', acc: '#0D9488', accfg: '#fff' },
  screens: [
    {
      headline: ['Stock, indents and sales', 'for every outlet.'],
      body: shell({
        brand: 'MVR Pharma', logo: 'Medicine02', active: 0,
        links: [['Home01', 'Dashboard'], ['ShoppingCart01', 'Purchase orders'], ['Package', 'Indent entry'], ['Invoice01', 'Sales'], ['Store01'.replace('Store01', 'Building03'), 'Outlets'], ['UserMultiple', 'Vendors']],
        main: h`${top('Dashboard', `${wbtn('All outlets', 'ghost', 'Building03')}${wbtn('New indent', 'primary', 'Add01')}`)}
        ${kpis([['Sales today', '₹4.82L', '+9%'], ['Low stock items', '37', 'Reorder', '#F59E0B'], ['Expiring in 30 days', '112', 'Review', '#EF4444'], ['Pending indents', '8']])}
        <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:16px"><div class="kpi"><div class="flex between"><b>Sales by day</b><span class="muted">All outlets</span></div><div style="margin-top:14px">${spark([3.1, 3.6, 3.4, 4.2, 3.9, 4.6, 4.4, 5.1, 4.7, 4.82], { w: 620, hgt: 210 })}</div></div>
        <div class="kpi"><b>Low stock</b>${[['Paracetamol 650', '42 strips', 30], ['Amoxicillin 500', '18 strips', 14], ['ORS sachets', '60 units', 40], ['Insulin glargine', '6 pens', 10]].map(([t, s, p]) => `<div style="margin-top:14px"><div class="flex between" style="font-size:13.5px;margin-bottom:6px"><span>${t}</span><span class="muted">${s}</span></div>${progress(p, p < 20 ? '#EF4444' : '#F59E0B')}</div>`).join('')}</div></div>`,
      }),
    },
    {
      headline: ['Indent entry that', 'checks itself.'],
      body: shell({
        brand: 'MVR Pharma', logo: 'Medicine02', active: 2,
        links: [['Home01', 'Dashboard'], ['ShoppingCart01', 'Purchase orders'], ['Package', 'Indent entry'], ['Invoice01', 'Sales'], ['Building03', 'Outlets'], ['UserMultiple', 'Vendors']],
        main: h`${top('Indent entry · Outlet 4, Kaloor', `${wbtn('Save draft', 'ghost')}${wbtn('Submit indent', 'primary')}`)}
        ${table(['Item', 'Code', 'In stock', 'Request qty', 'Unit price', 'Amount'], [
          ['Paracetamol 650 mg', 'PCM650', '42', '<b>200</b>', '₹1.80', '₹360'], ['Amoxicillin 500 mg', 'AMX500', '18', '<b>120</b>', '₹6.40', '₹768'], ['Cetirizine 10 mg', 'CTZ10', '210', '<b>0</b>', '₹0.90', '—'], ['ORS sachet 21 g', 'ORS21', '60', '<b>150</b>', '₹19.00', '₹2,850'], ['Insulin glargine pen', 'INSG', '6', `<b>20</b> ${pill('Cold chain', '#0EA5E9')}`, '₹640.00', '₹12,800'],
        ])}
        <div class="flex between" style="margin-top:16px"><span class="muted">5 items · vendor: Kerala Medical Distributors</span><b style="font-size:20px">Total ₹16,778</b></div>`,
      }),
    },
  ],
};

const flyer = {
  id: 'link-tree-like-web-app',
  name: 'Flyer',
  frame: 'web',
  url: 'flyer.page',
  theme: { mode: 'dark', acc: '#60A5FA', accfg: '#04122A' },
  screens: [
    {
      headline: ['Be discovered with', 'a single link.'],
      body: h`<div style="display:grid;grid-template-columns:1.1fr 1fr;height:100%;align-items:center;padding:0 70px;gap:40px;background:radial-gradient(50% 60% at 80% 50%,#1e3a8a55,transparent 70%)">
        <div><b style="font-size:20px">Flyer</b><div style="font-size:66px;font-weight:650;letter-spacing:-.05em;line-height:.98;margin-top:40px">One link for<br><span class="serif acc" style="font-size:1.1em">everything you make.</span></div><p class="muted" style="font-size:17px;margin-top:18px">Videos, shop, socials and your latest drop, on one page.</p><div class="flex" style="gap:10px;margin-top:28px"><span style="display:inline-flex;align-items:center;height:48px;padding:0 16px;border-radius:12px;background:var(--soft);color:var(--sub)">flyer.page/<b style="color:var(--fg)">yourname</b></span>${wbtn('Claim it', 'primary')}</div></div>
        <div style="justify-self:center;width:300px;border-radius:36px;padding:26px 20px;background:var(--card);border:1px solid var(--line);text-align:center">${avatar('J', '#60A5FA', 72)}<b style="display:block;margin-top:12px;font-size:18px">Janne</b><small class="muted">Travel films · Helsinki</small>${['Latest video', 'My presets', 'YouTube channel', 'Shop'].map((t, i) => `<div style="margin-top:${i ? 10 : 20}px;height:46px;border-radius:14px;background:${i ? 'var(--soft)' : 'var(--acc)'};color:${i ? 'var(--fg)' : 'var(--accfg)'};display:grid;place-items:center;font-weight:600">${t}</div>`).join('')}</div>
      </div>`,
    },
    {
      headline: ['Edit links,', 'watch the clicks.'],
      body: shell({
        brand: 'Flyer', logo: 'Link01', active: 0,
        links: [['Link01', 'Links'], ['PaintBrush02', 'Appearance'], ['Analytics01', 'Analytics'], ['Settings01', 'Settings']],
        main: h`${top('Links', `${wbtn('Share', 'ghost', 'Share01')}${wbtn('Add link', 'primary', 'Add01')}`)}
        <div style="display:grid;grid-template-columns:1fr 280px;gap:18px"><div style="display:grid;gap:12px;align-content:start">${[['Latest video', 'youtube.com/watch?v=…', '4,120'], ['My presets', 'gumroad.com/janne', '1,906'], ['YouTube channel', 'youtube.com/@janne', '3,340'], ['Shop', 'janne.shop', '822']].map(([t, u, c]) => `<div class="kpi flex" style="gap:14px;padding:14px">${ic('DragDropVertical', 18)}<div style="flex:1"><b>${t}</b><div class="muted mono" style="font-size:12px">${u}</div></div><span class="muted">${c} clicks</span><span class="tog on"><i></i></span></div>`).join('')}</div>
        <div class="kpi"><small>Views · 7 days</small><b>32.3K</b><div style="margin-top:10px">${spark([12, 18, 15, 22, 30, 27, 36], { w: 230, hgt: 90 })}</div></div></div>`,
      }),
    },
  ],
};

const scraper = {
  id: 'web-scraping-with-node-js-python',
  name: 'Scraper Console',
  frame: 'web',
  url: 'localhost:3000/jobs',
  theme: { mode: 'dark', acc: '#FBBF24', accfg: '#1A1200' },
  screens: [
    {
      headline: ['Scrapers on a', 'schedule.'],
      body: shell({
        brand: 'Scraper', logo: 'Database01', active: 0,
        links: [['TaskDone01', 'Jobs'], ['Database01', 'Datasets'], ['Clock01', 'Schedules'], ['Alert02', 'Errors']],
        main: h`${top('Jobs', `${wbtn('New job', 'primary', 'Add01')}`)}
        ${kpis([['Running', '3'], ['Rows today', '184,220', '+12%'], ['Success rate', '98.7%'], ['Next run', '04:00']])}
        ${table(['Job', 'Runtime', 'Target', 'Rows', 'Last run', 'Status'], [
          ['Play Store listings', 'Node · Puppeteer', 'play.google.com', '42,180', '2 min ago', pill('Running', '#FBBF24')], ['App reviews', 'Python · Scrapy', '12 sources', '96,440', '18 min ago', pill('Done', '#34D399')], ['YouTube metadata', 'Node · API', '320 channels', '31,902', '1 h ago', pill('Done', '#34D399')], ['Price tracker', 'Python · requests', '4 stores', '13,698', '3 h ago', pill('Retrying', '#F87171')],
        ])}`,
      }),
    },
  ],
};

const translator = {
  id: 'translator-nodejs',
  name: 'Translator API',
  frame: 'web',
  url: 'translate.api.local/playground',
  theme: { mode: 'dark', acc: '#34D399', accfg: '#03140D' },
  screens: [
    {
      headline: ['Translate content', 'in bulk.'],
      body: h`<div style="padding:28px 40px"><div class="flex between"><b style="font-size:18px" class="flex">${ic('Translate', 20)}&nbsp;Translator API</b><span class="flex" style="gap:8px">${pill('POST /v1/translate', '#34D399')}${pill('Node.js', '#FBBF24')}</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:24px">
          <div class="kpi"><div class="flex between"><b>English</b>${ic('ArrowDown01', 16)}</div><p style="font-size:19px;line-height:1.5;margin-top:14px">Learn to paint a sunset in five simple steps. Start with a light wash of orange across the sky.</p></div>
          <div class="kpi" style="border-color:var(--acc)"><div class="flex between"><b>Hindi · Malayalam · Spanish</b>${ic('ArrowDown01', 16)}</div><p style="font-size:19px;line-height:1.5;margin-top:14px">पाँच आसान चरणों में सूर्यास्त बनाना सीखें।</p><p style="font-size:19px;line-height:1.5;margin-top:8px">അഞ്ച് എളുപ്പ ഘട്ടങ്ങളിൽ സൂര്യാസ്തമയം വരയ്ക്കാൻ പഠിക്കൂ.</p><p style="font-size:19px;line-height:1.5;margin-top:8px">Aprende a pintar un atardecer en cinco pasos.</p></div>
        </div>
        <div class="kpi mono" style="margin-top:18px;font-size:13px;line-height:1.7;color:var(--sub)"><span class="acc">$</span> curl -X POST /v1/translate -d '{"texts": [...240], "to": ["hi","ml","es"]}'<br>→ 200 OK · 720 strings · 1.8 s · cached 312</div></div>`,
    },
  ],
};

const iframePlayer = {
  id: 'iframe-custom-player',
  name: 'Custom Player',
  frame: 'web',
  url: 'learn.riafy.me/watch',
  theme: { mode: 'dark', acc: '#F43F5E', accfg: '#fff' },
  screens: [
    {
      headline: ['Embedded video,', 'our own controls.'],
      body: h`<div style="padding:24px 40px;display:grid;grid-template-columns:1fr 300px;gap:22px">
        <div><div style="position:relative;border-radius:16px;overflow:hidden">${art('#F43F5E', '#3B0712', 'PaintBrush02', { h: 470, r: 16, iconSize: 90 })}<div class="scrim"></div>
        <div style="position:absolute;left:20px;right:20px;bottom:18px;color:#fff"><div class="prog" style="background:rgba(255,255,255,.25);height:5px"><i style="width:38%;background:#F43F5E"></i></div><div class="flex between" style="margin-top:12px"><span class="flex" style="gap:18px">${ic('Pause', 24)}${ic('GoForward10Sec', 24)}${ic('VolumeHigh', 24)}<span class="mono" style="font-size:13px">03:42 / 09:50</span></span><span class="flex" style="gap:18px">${pill('1.25×', '#fff')}${ic('Subtitle', 22)}${ic('FullScreen', 22)}</span></div></div></div>
        <div class="h1" style="margin-top:16px;font-size:22px">Watercolour sunset in five steps</div><div class="muted" style="margin-top:4px">Lesson 3 · Painting basics</div></div>
        <div style="display:grid;gap:12px;align-content:start"><b>Up next</b>${[['Blending skies', '#FB923C', '#7C2D12'], ['Painting water', '#38BDF8', '#0C4A6E'], ['Silhouettes', '#A78BFA', '#3B0764']].map(([t, a, b]) => `<div class="flex" style="gap:12px">${art(a, b, 'PlayIcon'.replace('Icon', ''), { h: 64, w: 108, r: 10, iconSize: 22 })}<div><b style="font-size:14px">${t}</b><div class="muted" style="font-size:12.5px">8 min</div></div></div>`).join('')}</div></div>`,
    },
  ],
};

// ---------- desktop (Electron) ----------
const invoice = {
  id: 'invoice-app-using-electronjs',
  name: 'Invoicer',
  frame: 'desktop',
  theme: { mode: 'light', acc: '#7C3AED', accfg: '#fff' },
  screens: [
    {
      headline: ['Invoices,', 'offline first.'],
      body: shell({
        brand: 'Invoicer', logo: 'Invoice01', active: 1,
        links: [['Home01', 'Overview'], ['Invoice01', 'Invoices'], ['UserMultiple', 'Clients'], ['Package', 'Items'], ['Settings01', 'Settings']],
        main: h`${top('Invoices', `${inputBox('Search invoices', 'Search01', 220)}${wbtn('New invoice', 'primary', 'Add01')}`)}
        ${kpis([['Outstanding', '₹2,41,500', '6 invoices', '#F59E0B'], ['Paid this month', '₹4,08,000', '+18%'], ['Overdue', '₹38,000', '2 invoices', '#EF4444']])}
        ${table(['Invoice', 'Client', 'Issued', 'Due', 'Amount', 'Status'], [
          ['INV-0142', 'Riverstone Cafe', '02 Dec', '17 Dec', '₹48,000', pill('Paid', '#16A34A')], ['INV-0143', 'Kite Studio', '05 Dec', '20 Dec', '₹1,12,000', pill('Sent', '#7C3AED')], ['INV-0144', 'Northwind Traders', '09 Dec', '24 Dec', '₹62,500', pill('Draft', '#64748B')], ['INV-0139', 'Bluebell Bakery', '14 Nov', '29 Nov', '₹38,000', pill('Overdue', '#EF4444')], ['INV-0145', 'Orbit Labs', '12 Dec', '27 Dec', '₹29,000', pill('Sent', '#7C3AED')],
        ])}`,
      }),
    },
    {
      headline: ['Fill it in,', 'export a PDF.'],
      body: h`<div style="display:grid;grid-template-columns:420px 1fr;height:100%">
        <div style="padding:26px;border-right:1px solid var(--line);background:var(--card)"><div class="h1" style="font-size:22px">INV-0144</div><div style="display:grid;gap:12px;margin-top:18px">${[['Client', 'Northwind Traders'], ['Issue date', '09 Dec 2026'], ['Due date', '24 Dec 2026'], ['Currency', 'INR ₹']].map(([l, v]) => `<div><small class="muted" style="display:block;margin-bottom:5px">${l}</small><div style="height:40px;border-radius:10px;border:1px solid var(--line);display:flex;align-items:center;padding:0 12px">${v}</div></div>`).join('')}</div><div class="flex" style="gap:10px;margin-top:20px">${wbtn('Save', 'ghost')}${wbtn('Export PDF', 'primary', 'Download01')}</div></div>
        <div style="padding:30px;background:var(--soft)"><div style="background:#fff;border-radius:6px;padding:34px;box-shadow:0 10px 30px rgba(0,0,0,.08);height:600px"><div class="flex between"><b style="font-size:22px;color:#7C3AED">Invoicer</b><div style="text-align:right"><b>INVOICE</b><div class="muted mono" style="font-size:12px">INV-0144</div></div></div><div class="muted" style="margin-top:24px;font-size:13px">Bill to</div><b>Northwind Traders</b>
        <table class="tbl" style="margin-top:20px"><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr><tr><td>Website redesign</td><td>1</td><td>₹45,000</td><td>₹45,000</td></tr><tr><td>App store assets</td><td>5</td><td>₹2,500</td><td>₹12,500</td></tr><tr><td>Support · Dec</td><td>1</td><td>₹5,000</td><td>₹5,000</td></tr></table>
        <div style="text-align:right;margin-top:20px"><div class="muted">Subtotal ₹62,500</div><b style="font-size:22px">Total ₹62,500</b></div></div></div></div>`,
    },
  ],
};

const candles = (n, seed = 4) => {
  let x = seed;
  let p = 60;
  const r = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: n }, (_, i) => {
    const o = p;
    const c = o + (r() - 0.45) * 10;
    const hi = Math.max(o, c) + r() * 4;
    const lo = Math.min(o, c) - r() * 4;
    p = c;
    const up = c >= o;
    const y = (v) => 300 - (v - 30) * 4;
    return `<line x1="${i * 18 + 9}" x2="${i * 18 + 9}" y1="${y(hi)}" y2="${y(lo)}" stroke="${up ? '#34D399' : '#F87171'}" stroke-width="1.5"/><rect x="${i * 18 + 3}" y="${y(Math.max(o, c))}" width="12" height="${Math.max(2, Math.abs(c - o) * 4)}" rx="2" fill="${up ? '#34D399' : '#F87171'}"/>`;
  }).join('');
};
const trading = {
  id: 'trading-app-like-forex-basic-desktop-app',
  name: 'FX Desk',
  frame: 'desktop',
  theme: { mode: 'dark', acc: '#34D399', accfg: '#03140D', bg: '#0D0F12', card: '#14171C', soft: '#1D2128' },
  screens: [
    {
      headline: ['Live rates,', 'clear charts.'],
      body: h`<div style="display:grid;grid-template-columns:240px 1fr 280px;height:100%">
        <div style="border-right:1px solid var(--line);padding:16px">${[['EUR/USD', '1.0942', '+0.18%', 1], ['GBP/USD', '1.2711', '−0.07%', 0], ['USD/JPY', '151.42', '+0.32%', 1], ['USD/INR', '83.21', '+0.04%', 1], ['AUD/USD', '0.6608', '−0.21%', 0], ['USD/CHF', '0.8814', '+0.11%', 1]].map(([s, v, d, up], i) => `<div class="flex between" style="padding:12px 10px;border-radius:10px;${i === 0 ? 'background:var(--soft)' : ''}"><b class="mono" style="font-size:13px">${s}</b><div style="text-align:right"><div class="mono" style="font-size:13px">${v}</div><small style="color:${up ? '#34D399' : '#F87171'}">${d}</small></div></div>`).join('')}</div>
        <div style="padding:18px 20px"><div class="flex between"><div><b class="mono" style="font-size:20px">EUR/USD</b> <span class="mono" style="font-size:20px;color:#34D399">1.0942</span></div><span class="flex" style="gap:6px">${['1m', '15m', '1h', '4h', '1D'].map((t, i) => `<span class="chip ${i === 2 ? 'on' : ''}" style="padding:5px 10px;font-size:12px">${t}</span>`).join('')}</span></div>
        <svg width="100%" height="330" viewBox="0 0 720 330" preserveAspectRatio="none" style="margin-top:14px">${[0, 1, 2, 3, 4].map((i) => `<line x1="0" x2="720" y1="${i * 70 + 20}" y2="${i * 70 + 20}" stroke="rgba(255,255,255,.05)"/>`).join('')}${candles(40)}</svg>
        ${bars([20, 34, 26, 40, 30, 44, 38, 50, 36, 28, 42, 48, 30, 26, 38, 44, 52, 40, 36, 30], { hgt: 60, color: 'rgba(52,211,153,.35)' })}</div>
        <div style="border-left:1px solid var(--line);padding:18px"><b>Trade</b><div class="flex" style="gap:8px;margin-top:14px"><span class="btn" style="flex:1;height:44px;background:#F87171;color:#fff;border-radius:10px;font-size:14px">Sell 1.0941</span><span class="btn" style="flex:1;height:44px;background:#34D399;color:#03140D;border-radius:10px;font-size:14px">Buy 1.0943</span></div>
        ${[['Amount', '10,000 EUR'], ['Stop loss', '1.0900'], ['Take profit', '1.1000']].map(([l, v]) => `<div style="margin-top:14px"><small class="muted">${l}</small><div class="mono" style="margin-top:6px;height:40px;border-radius:10px;background:var(--soft);display:flex;align-items:center;padding:0 12px">${v}</div></div>`).join('')}
        <div class="muted" style="margin-top:16px;font-size:12px">Demo account · paper trading</div></div></div>`,
    },
    {
      headline: ['Positions and P&L', 'at a glance.'],
      body: shell({
        brand: 'FX Desk', logo: 'ChartCandlestick', active: 1, width: 210,
        links: [['ChartCandlestick', 'Markets'], ['Briefcase01', 'Positions'], ['Clock01', 'History'], ['Wallet01', 'Account']],
        main: h`${top('Positions', pill('Demo account', '#FBBF24'))}
        ${kpis([['Balance', '$25,000'], ['Equity', '$25,412', '+1.65%'], ['Open P&L', '+$412', '', '#34D399'], ['Margin used', '12%']])}
        ${table(['Pair', 'Side', 'Size', 'Entry', 'Current', 'P&L'], [
          ['<b class="mono">EUR/USD</b>', pill('Buy', '#34D399'), '10,000', '1.0901', '1.0942', '<span style="color:#34D399">+$41.00</span>'], ['<b class="mono">USD/JPY</b>', pill('Buy', '#34D399'), '20,000', '150.62', '151.42', '<span style="color:#34D399">+$105.70</span>'], ['<b class="mono">GBP/USD</b>', pill('Sell', '#F87171'), '15,000', '1.2790', '1.2711', '<span style="color:#34D399">+$118.50</span>'], ['<b class="mono">AUD/USD</b>', pill('Buy', '#34D399'), '10,000', '0.6640', '0.6608', '<span style="color:#F87171">−$32.00</span>'],
        ])}`,
      }),
    },
  ],
};

export default [indoorDash, uacUser, uacAdmin, listing, pharma, flyer, scraper, translator, iframePlayer, invoice, trading];
