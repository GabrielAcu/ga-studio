import { useState } from 'react';
import { ExternalLink, Eye } from 'lucide-react';
import { siteConfig } from '../config/site';
import { trackProjectDemoClick } from '../utils/analytics';
import WhatsAppButton from './WhatsAppButton';

export default function ProjectCard({ project, onSelect }) {
  const [imgFailed, setImgFailed] = useState(false);

  const badgeStyle =
    project.badge === 'Demo interactiva'
      ? 'border-rose-400/40 bg-[#0a0a0f]/80 text-rose-200'
      : project.badge === 'App funcional'
        ? 'border-emerald-400/40 bg-[#0a0a0f]/80 text-emerald-200'
        : 'border-violet-400/40 bg-[#0a0a0f]/80 text-violet-200';

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#ffe0a4]/18 bg-[#132635]/90 transition-all duration-300 hover:-translate-y-1 hover:border-[#ffd36d]/55 hover:shadow-2xl hover:shadow-black/40">
      {/* Real Screenshot Preview */}
      <button
        type="button"
        onClick={() => onSelect && onSelect(project)}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c0c12] text-left focus:outline-none"
      >
        {!imgFailed && project.image ? (
          <img
            src={project.image}
            alt={`Captura del proyecto ${project.name}`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${project.gradient}`}>
            <span className="text-lg font-bold text-white">{project.name}</span>
          </div>
        )}

        {/* Overlay gradient & hover prompt */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#13131a] via-transparent to-black/30 opacity-85 transition-opacity group-hover:opacity-75" />

        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-[#0a0a0f]/80 px-2.5 py-0.5 text-[11px] font-medium text-slate-200 backdrop-blur-md">
            {project.categoryLabel}
          </span>
          <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-md ${badgeStyle}`}>
            {project.badge}
          </span>
        </div>

        {onSelect && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0a0a0f]/90 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md">
              <Eye className="h-4 w-4 text-violet-300" />
              Ver detalle y vista previa
            </span>
          </div>
        )}
      </button>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold text-white">{project.name}</h3>
          <span className="shrink-0 rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-slate-400">
            {project.planMatch}
          </span>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">{project.summary}</p>

        {/* Actions */}
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackProjectDemoClick(project.name, project.liveUrl)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <span>Abrir web</span>
            <ExternalLink className="h-4 w-4" />
          </a>

          <WhatsAppButton
            message={siteConfig.whatsappMessages.project(project.name)}
            source="project_card"
            detail={project.name}
            variant="primary"
            size="sm"
            className="flex-1 py-2.5"
          >
            Quiero algo así
          </WhatsAppButton>
        </div>
      </div>
    </article>
  );
}
