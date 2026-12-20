import { useEffect, useRef } from 'react';

export type DialogProject = { name: string; sub?: string; desc?: string; tags?: string[]; images: string[] };

export default function ProjectDialog({ project, onClose }: { project: DialogProject | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-label={project ? `${project.name} details` : undefined}
      className="m-auto w-[min(960px,94vw)] max-h-[90vh] overflow-hidden rounded-[28px] border border-white/10 bg-card p-0 text-paper backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      {project && (
        <div className="flex max-h-[90vh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-white/10 p-6">
            <div>
              {project.sub && <p className="eyebrow">{project.sub}</p>}
              <h3 className="mt-1 text-3xl font-medium tracking-tight">{project.name}</h3>
            </div>
            <button onClick={onClose} aria-label="Close" className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 text-lg transition hover:bg-white/10">✕</button>
          </div>
          <div className="overflow-y-auto p-6">
            {project.desc && <p className="max-w-2xl text-lg leading-relaxed text-soft">{project.desc}</p>}
            {project.tags && (
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
            )}
            {project.images.length > 0 ? (
              <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3">
                {project.images.map((src, i) => (
                  <img key={src} src={src} alt={`${project.name} screen ${i + 1}`} loading="lazy" className="h-[420px] w-auto shrink-0 snap-center rounded-2xl border border-white/10 md:h-[520px]" />
                ))}
              </div>
            ) : (
              <p className="mt-6 rounded-2xl border border-dashed border-white/15 p-6 text-sm text-muted">No screenshots for this one yet.</p>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
