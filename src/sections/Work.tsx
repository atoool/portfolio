import { useMemo, useState } from 'react';
import FlowingMenu from '@/components/reactbits/FlowingMenu';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import ProjectDialog, { type DialogProject } from '@/components/ProjectDialog';
import { featured } from '@/data/site';
import { archive } from '@/data/archive';
import { useIsMobile } from '@/lib/hooks';

const PAGE = 12;

function Featured({ onOpen }: { onOpen: (p: DialogProject) => void }) {
  const mobile = useIsMobile();
  if (mobile) {
    return (
      <ul className="m-0 grid list-none gap-3 p-0">
        {featured.map((f, i) => (
          <li key={f.name}>
            <button onClick={() => onOpen(f)} className="flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-card p-3 text-left">
              {f.images[0] ? <img src={f.images[0]} alt="" loading="lazy" className="h-20 w-14 rounded-lg object-cover" /> : <span className="grid h-20 w-14 place-items-center rounded-lg bg-white/5 font-mono text-xs text-muted">—</span>}
              <span className="flex-1">
                <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, '0')}</span>
                <span className="block text-lg font-medium">{f.name}</span>
                <span className="block text-sm text-muted">{f.sub}</span>
              </span>
              <span aria-hidden className="text-xl text-signal-soft">↗</span>
            </button>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div className="h-[640px]">
      <FlowingMenu
        items={featured.map((f) => ({ text: f.name, meta: f.sub, image: f.images[0], marquee: [f.name, ...f.tags].join('  ·  '), link: '#' }))}
        textColor="#F2EEE5"
        bgColor="transparent"
        marqueeBgColor="#FF5A1F"
        marqueeTextColor="#0B0B0C"
        magnet={0}
        bandInset={8}
        bandRadius={20}
        imageShape="rounded"
        borderColor="rgba(242,238,229,0.12)"
        showIndex
        showArrow
        dimInactive
        align="left"
        ariaLabel="Selected projects"
        onItemClick={(_, i, e) => {
          e.preventDefault();
          onOpen(featured[i]);
        }}
      />
    </div>
  );
}

function Archive({ onOpen }: { onOpen: (p: DialogProject) => void }) {
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const [shown, setShown] = useState(PAGE);

  const all = useMemo(() => archive.flatMap((c) => c.items.map((it) => ({ ...it, cat: c.id, catName: c.name }))), []);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return all.filter((it) => (cat === 'all' || it.cat === cat) && (!s || it.name.toLowerCase().includes(s) || it.catName.toLowerCase().includes(s)));
  }, [all, cat, q]);

  return (
    <div className="mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">The archive</p>
          <h3 className="mt-3 text-3xl font-medium tracking-tight md:text-4xl">Everything else, <span className="serif-accent">kept.</span></h3>
        </div>
        <label className="relative block w-full max-w-xs">
          <span className="sr-only">Search the archive</span>
          <input
            type="search"
            value={q}
            onChange={(e) => { setQ(e.target.value); setShown(PAGE); }}
            placeholder="Search apps, TV, games, scripts…"
            className="w-full rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm placeholder:text-muted focus:border-signal-soft focus:outline-none"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Archive categories">
        {[{ id: 'all', name: 'All' }, ...archive].map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={cat === c.id}
            onClick={() => { setCat(c.id); setShown(PAGE); }}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${cat === c.id ? 'border-paper bg-paper text-ink' : 'border-white/15 text-soft hover:border-white/40'}`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <p className="mt-5 font-mono text-xs text-muted" aria-live="polite">{list.length} {list.length === 1 ? 'project' : 'projects'}</p>

      <AnimatedContent key={cat + q} distance={24} duration={0.5} stagger={0.03}>
        <ul className="m-0 mt-4 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3 lg:grid-cols-4">
          {list.slice(0, shown).map((it) => (
            <li key={it.cat + it.id}>
              <SpotlightCard spotlightColor="rgba(255,90,31,0.2)" className="h-full rounded-2xl border border-white/10 bg-card !p-0">
                <button onClick={() => onOpen({ name: it.name, sub: it.catName, images: it.images })} className="flex h-full w-full flex-col text-left">
                  {it.images[0] ? (
                    <img src={it.images[0]} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-t-2xl object-cover object-top" />
                  ) : (
                    <span className="grid aspect-[4/5] w-full place-items-center rounded-t-2xl bg-white/[0.03] font-serif text-4xl italic text-white/20">{it.name.slice(0, 1)}</span>
                  )}
                  <span className="p-3.5">
                    <span className="block text-sm font-medium leading-snug">{it.name}</span>
                    <span className="mt-1 block font-mono text-[10.5px] uppercase tracking-wider text-muted">{it.catName}{it.images.length > 1 ? ` · ${it.images.length} screens` : ''}</span>
                  </span>
                </button>
              </SpotlightCard>
            </li>
          ))}
        </ul>
      </AnimatedContent>

      {list.length === 0 && <p className="mt-8 text-muted">Nothing matches that. Try “app”, “TV” or “game”.</p>}
      {shown < list.length && (
        <div className="mt-8 text-center">
          <button onClick={() => setShown((n) => n + PAGE)} className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium transition hover:bg-white/10">
            Show more ({list.length - shown} left)
          </button>
        </div>
      )}
    </div>
  );
}

export default function Work() {
  const [open, setOpen] = useState<DialogProject | null>(null);
  return (
    <section id="work" className="relative px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-7xl">
        <AnimatedContent distance={40} duration={0.8}>
          <p className="eyebrow">Chapter 05 · Work</p>
          <h2 className="mt-5 max-w-4xl text-[clamp(36px,5.4vw,76px)] font-medium leading-[1] tracking-[-0.035em]">
            Products with <span className="serif-accent">range.</span> Execution with depth.
          </h2>
          <p className="mt-6 max-w-xl text-lg text-muted">Hover a row, click to open the screens.</p>
        </AnimatedContent>
        <div className="mt-12"><Featured onOpen={setOpen} /></div>
        <Archive onOpen={setOpen} />
      </div>
      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
