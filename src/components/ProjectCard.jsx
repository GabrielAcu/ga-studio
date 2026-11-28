import { useState } from 'react';
import { ExternalLink, Eye } from 'lucide-react';
import { siteConfig } from '../config/site';
import { trackProjectDemoClick } from '../utils/analytics';
import WhatsAppButton from './WhatsAppButton';

export default function ProjectCard({ project, onSelect }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#ffe0a4]/18 bg-[#132635]/90 transition-all duration-300 hover:-translate-y-1 hover:border-[#ffd36d]/55 hover:shadow-2xl hover:shadow-black/40">
      {/* Real Screenshot Preview */}
      <button
        type="button"
        onClick={() => onSelect && onSelect(project)}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b1721] text-left focus:outline-none"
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
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#193347] to-[#0d1b26]">
            <span className="text-lg font-bold text-[#fffaf0]">{project.name}</span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#132635] via-transparent to-black/30 opacity-85 transition-opacity group-hover:opacity-75" />

        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-[#ffe0a4]/25 bg-[#0d1b26]/85 px-2.5 py-0.5 text-[11px] font-medium text-[#fff0cf] backdrop-blur-md">
            {project.categoryLabel}
          </span>
          <span className="rounded-full border border-[#ffd36d]/40 bg-[#0d1b26]/85 px-2.5 py-0.5 text-[11px] font-bold text-[#ffd36d] backdrop-blur-md">
            {project.badge}
          </span>
        </div>

        {onSelect && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ffd36d]/40 bg-[#0d1b26]/92 px-4 py-2 text-xs font-bold text-[#fffaf0] shadow-lg backdrop-blur-md">
              <Eye className="h-4 w-4 text-[#ffd36d]" />
              Ver detalle y vista previa
            </span>
          </div>
        )}
      </button>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold text-[#fffaf0]">{project.name}</h3>
          <span className="shrink-0 rounded-md border border-[#ffe0a4]/15 bg-[#0d1b26]/80 px-2 py-0.5 text-[11px] text-[#c7d7e2]">
            {project.planMatch}
          </span>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#d1dfe9]">{project.summary}</p>

        {/* Actions */}
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackProjectDemoClick(project.name, project.liveUrl)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#ffe0a4]/25 bg-[#0d1b26]/75 px-3.5 py-2.5 text-sm font-semibold text-[#fffaf0] transition-colors hover:border-[#ffd36d]/60 hover:bg-[#1b364b]"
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
