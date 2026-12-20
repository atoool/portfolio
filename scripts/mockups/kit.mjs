// Building blocks for the portfolio's app mockups.
// UI inside a phone is written in iPhone points (390 wide) and zoomed up to the frame.
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const icons = require('@hugeicons/core-free-icons');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const nm = (p) => pathToFileURL(path.join(ROOT, 'node_modules', p)).href;

// ---------- icons ----------
const kebab = (k) => k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
export const ic = (name, size = 20, extra = '') => {
  const data = icons[name.endsWith('Icon') ? name : name + 'Icon'];
  if (!data) { console.warn('missing icon: ' + name); return ic('Circle', size, extra); }
  const body = data
    .map(([tag, attrs]) => {
      const a = Object.entries(attrs)
        .filter(([k]) => k !== 'key')
        .map(([k, v]) => `${kebab(k)}="${v}"`)
        .join(' ');
      return `<${tag} ${a} />`;
    })
    .join('');
  return `<svg class="ic" ${extra} width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke-width="1.7">${body}</svg>`;
};

// ---------- themes ----------
// Every app gets a palette; the frame around it is always the portfolio's dark, warm stage.
export const theme = (t) => {
  const base =
    t.mode === 'light'
      ? { bg: '#FBFAF7', fg: '#161514', sub: '#6F6B64', card: '#FFFFFF', line: 'rgba(20,18,15,0.08)', soft: '#F1EEE8' }
      : { bg: '#121212', fg: '#F2EEE5', sub: '#9C988F', card: '#1C1B1A', line: 'rgba(242,238,229,0.09)', soft: '#232220' };
  return { ...base, acc: '#FF5A1F', accfg: '#0B0B0C', ...t };
};
const vars = (t) =>
  Object.entries(t)
    .filter(([k]) => k !== 'mode')
    .map(([k, v]) => `--${k}:${v}`)
    .join(';');

// ---------- primitives (phone points) ----------
export const h = (strings, ...vals) => strings.reduce((s, str, i) => s + str + (i < vals.length ? [].concat(vals[i]).join('') : ''), '');

export const status = (light = false) => h`<div class="sb ${light ? 'sb-l' : ''}"><span>9:41</span><span class="sb-r">${ic('Wifi01', 15)}<b class="batt"><i></i></b></span></div>`;
export const nav = (title, { left = 'ArrowLeft01', right = '', sub = '' } = {}) =>
  h`<div class="nav">${left ? `<span class="nb">${ic(left, 22)}</span>` : '<span></span>'}<div class="nt">${title}${sub ? `<small>${sub}</small>` : ''}</div>${right ? `<span class="nb">${ic(right, 22)}</span>` : '<span></span>'}</div>`;
export const big = (title, sub = '', right = '') => h`<div class="big"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${right}</div>`;
export const search = (ph = 'Search') => h`<div class="search">${ic('Search01', 17)}<span>${ph}</span></div>`;
export const chips = (items, active = 0) => h`<div class="chips">${items.map((c, i) => `<span class="chip ${i === active ? 'on' : ''}">${c}</span>`)}</div>`;
export const sec = (title, more = '') => h`<div class="sec"><span>${title}</span>${more ? `<em>${more}</em>` : ''}</div>`;
export const card = (inner, style = '') => h`<div class="card" style="${style}">${inner}</div>`;
export const row = ({ icon, art: a, title, sub = '', end = '', tint }) =>
  h`<div class="row">${a ? a : icon ? `<span class="ri" style="${tint ? `background:${tint}22;color:${tint}` : ''}">${ic(icon, 20)}</span>` : ''}<div class="rt"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</div>${end ? `<span class="re">${end}</span>` : ''}</div>`;
export const list = (rows) => h`<div class="list">${rows.map(row)}</div>`;
export const btn = (text, kind = 'primary', icon = '') => h`<span class="btn ${kind}">${icon ? ic(icon, 18) : ''}${text}</span>`;
export const tabbar = (items, active = 0) =>
  h`<div class="tabbar">${items.map(([icon, label], i) => `<span class="${i === active ? 'on' : ''}">${ic(icon, 23)}<small>${label}</small></span>`)}</div>`;
export const avatar = (txt, color = '#FF8A5C', size = 40) =>
  h`<span class="av" style="width:${size}px;height:${size}px;background:${color};font-size:${size * 0.38}px">${txt}</span>`;
export const art = (a, b, icon = '', { h: hh = 120, w = '100%', r = 16, label = '', iconSize = 38, style = '' } = {}) =>
  h`<div class="art" style="height:${hh}px;width:${typeof w === 'number' ? w + 'px' : w};border-radius:${r}px;background:radial-gradient(120% 90% at 20% 15%, ${a} 0%, transparent 60%),linear-gradient(135deg, ${a}, ${b});${style}">${icon ? `<span class="art-i">${ic(icon, iconSize)}</span>` : ''}${label ? `<span class="art-l">${label}</span>` : ''}<i class="art-o"></i></div>`;
export const progress = (pct, color = 'var(--acc)') => h`<div class="prog"><i style="width:${pct}%;background:${color}"></i></div>`;
export const ring = (pct, size = 160, stroke = 14, color = 'var(--acc)', inner = '') => {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return h`<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="var(--line)" stroke-width="${stroke}" fill="none"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="${color}" stroke-width="${stroke}" fill="none" stroke-linecap="round" stroke-dasharray="${(c * pct) / 100} ${c}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg><div class="ring-in">${inner}</div></div>`;
};
export const wave = (n = 46, color = 'currentColor', seed = 3, height = 34) => {
  let x = seed;
  const bars = Array.from({ length: n }, () => {
    x = (x * 9301 + 49297) % 233280;
    return 0.2 + (x / 233280) * 0.8;
  });
  return h`<div class="wave" style="height:${height}px">${bars.map((b) => `<i style="height:${Math.round(b * 100)}%;background:${color}"></i>`)}</div>`;
};
export const spark = (pts, { w = 320, hgt = 110, color = 'var(--acc)', fill = true } = {}) => {
  const max = Math.max(...pts);
  const min = Math.min(...pts);
  const xy = pts.map((p, i) => [(i / (pts.length - 1)) * w, hgt - 8 - ((p - min) / (max - min || 1)) * (hgt - 16)]);
  const d = xy.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const id = 'g' + Math.round(pts.reduce((a, b) => a + b, 0) * 7) % 9999;
  return h`<svg class="spark" width="${w}" height="${hgt}" viewBox="0 0 ${w} ${hgt}"><defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".28"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>${fill ? `<path d="${d} L${w} ${hgt} L0 ${hgt} Z" fill="url(#${id})"/>` : ''}<path d="${d}" stroke="${color}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
};
export const bars = (vals, { hgt = 110, color = 'var(--acc)', labels = [], hi = -1 } = {}) => {
  const max = Math.max(...vals);
  return h`<div class="bars" style="height:${hgt}px">${vals.map((v, i) => `<span><i style="height:${(v / max) * 100}%;background:${i === hi || hi < 0 ? color : 'var(--soft)'}"></i>${labels[i] ? `<small>${labels[i]}</small>` : ''}</span>`)}</div>`;
};
export const lines = (n = 3, widths = [100, 92, 64]) => h`<div class="lines">${Array.from({ length: n }, (_, i) => `<i style="width:${widths[i % widths.length]}%"></i>`)}</div>`;
export const field = (label, value, icon = '') => h`<div class="field"><small>${label}</small><div>${icon ? ic(icon, 18) : ''}<span>${value}</span></div></div>`;
export const toggle = (on = true) => h`<span class="tog ${on ? 'on' : ''}"><i></i></span>`;
export const pill = (text, color = 'var(--acc)') => h`<span class="pill" style="color:${color};background:color-mix(in srgb, ${color} 14%, transparent)">${text}</span>`;
export const stat = (value, label, extra = '') => h`<div class="stat"><b>${value}</b><small>${label}</small>${extra}</div>`;
export const grid = (cols, items, gap = 12) => h`<div class="grid" style="grid-template-columns:repeat(${cols},1fr);gap:${gap}px">${items}</div>`;
export const home = () => h`<div class="homeind"></div>`;

// Stylised map tile (no real map data)
export const map = ({ hgt = 300, route = true, pins = [[70, 60], [250, 200]], color = 'var(--acc)' } = {}) =>
  h`<div class="map" style="height:${hgt}px"><svg width="100%" height="100%" viewBox="0 0 390 ${hgt}" preserveAspectRatio="none">
    <g stroke="var(--maproad,rgba(255,255,255,.09))" stroke-width="10" fill="none" stroke-linecap="round">
      <path d="M-10 ${hgt * 0.25} C 120 ${hgt * 0.2}, 200 ${hgt * 0.45}, 400 ${hgt * 0.38}"/>
      <path d="M90 -10 C 110 ${hgt * 0.4}, 70 ${hgt * 0.7}, 120 ${hgt + 10}"/>
      <path d="M-10 ${hgt * 0.78} C 150 ${hgt * 0.7}, 260 ${hgt * 0.92}, 400 ${hgt * 0.8}"/>
      <path d="M290 -10 C 270 ${hgt * 0.3}, 330 ${hgt * 0.6}, 300 ${hgt + 10}"/>
    </g>
    <g fill="var(--mapblock,rgba(255,255,255,.035))"><rect x="130" y="${hgt * 0.48}" width="120" height="${hgt * 0.16}" rx="8"/><rect x="20" y="${hgt * 0.36}" width="50" height="${hgt * 0.28}" rx="8"/><rect x="320" y="${hgt * 0.45}" width="60" height="${hgt * 0.2}" rx="8"/></g>
    ${route ? `<path d="M${pins[0][0]} ${pins[0][1]} C ${pins[0][0] + 60} ${pins[0][1] + 10}, ${pins[1][0] - 90} ${pins[1][1] - 60}, ${pins[1][0]} ${pins[1][1]}" stroke="${color}" stroke-width="5" fill="none" stroke-dasharray="1 10" stroke-linecap="round"/>` : ''}
  </svg>${pins.map(([x, y], i) => `<span class="pin ${i ? 'end' : ''}" style="left:${(x / 390) * 100}%;top:${y}px"></span>`).join('')}</div>`;

// ---------- page frames ----------
const fonts = [
  nm('@fontsource-variable/geist/index.css'),
  nm('@fontsource-variable/geist-mono/index.css'),
  nm('@fontsource/instrument-serif/400.css'),
  nm('@fontsource/instrument-serif/400-italic.css'),
];
const cssUrl = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), 'kit.css')).href;

const caption = (app, i, headline) =>
  h`<div class="cap"><div class="eyebrow">${app.name}<span>${String(i + 1).padStart(2, '0')}</span></div><h1>${headline[0]}${headline[1] ? ` <em>${headline[1]}</em>` : ''}</h1></div>`;

const doc = (body, size) => h`<!doctype html><html><head><meta charset="utf-8">${fonts.map((f) => `<link rel="stylesheet" href="${f}">`)}<link rel="stylesheet" href="${cssUrl}">
<style>html,body{width:${size[0]}px;height:${size[1]}px}</style></head><body>${body}</body></html>`;

export const SIZES = { store: [1100, 1650], phone: [1100, 1650], web: [1650, 1100], tv: [1650, 1100], desktop: [1650, 1100] };

export function page(app, screen, i) {
  const t = theme({ ...app.theme, ...(screen.theme || {}) });
  const glow = screen.glow || app.glow || t.acc;
  const frame = screen.frame || app.frame || 'phone';
  const stage = (inner) =>
    h`<div class="stage f-${frame}" style="--glow:${glow}">${caption(app, i, screen.headline)}${inner}</div>`;
  if (frame === 'store') {
    // An official store screenshot, unchanged, placed on the portfolio's backdrop.
    const src = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), screen.image)).href;
    return doc(h`<div class="stage f-store" style="--glow:${glow}"><img class="storeimg" src="${src}"></div>`, SIZES.phone);
  }
  if (frame === 'phone') {
    const lightBar = screen.lightStatus ?? t.mode !== 'light';
    return doc(
      stage(h`<div class="phone"><div class="screen" style="${vars(t)}"><div class="ui ${t.mode}">${screen.noStatus ? '' : status(lightBar)}${screen.body}</div><span class="island"></span></div></div>`),
      SIZES.phone,
    );
  }
  if (frame === 'tv') {
    return doc(stage(h`<div class="tv"><div class="tvs" style="${vars(t)}"><div class="tvui ${t.mode}">${screen.body}</div></div></div>`), SIZES.tv);
  }
  const chrome =
    frame === 'web'
      ? h`<div class="chrome"><span class="dots"><i></i><i></i><i></i></span><span class="url">${ic('LockKey', 13)}${screen.url || app.url || 'app.example.com'}</span><span></span></div>`
      : h`<div class="chrome mac"><span class="dots"><i></i><i></i><i></i></span><span class="wt">${screen.title || app.name}</span><span></span></div>`;
  return doc(stage(h`<div class="win">${chrome}<div class="wins" style="${vars(t)}"><div class="wui ${t.mode}">${screen.body}</div></div></div>`), SIZES[frame]);
}
