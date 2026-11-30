import { useState } from 'react';
import { ExternalLink, Eye, Lock } from 'lucide-react';
import { siteConfig } from '../config/site';
import { trackProjectDemoClick } from '../utils/analytics';
import WhatsAppButton from './WhatsAppButton';

export default function ProjectCard({ project, onSelect }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#60a5fa]/18 bg-[#0b1a4d]/90 transition-all duration-300 hover:-translate-y-1 hover:border-[#2ee8b7]/55 hover:shadow-2xl hover:shadow-black/40">
      {/* Real Screenshot Preview */}
      <button
        type="button"
        onClick={() => onSelect && onSelect(project)}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#04091e] text-left focus:outline-none"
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
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#102466] to-[#050c26]">
            <span className="text-lg font-bold text-[#ffffff]">{project.name}</span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1a4d] via-transparent to-black/30 opacity-85 transition-opacity group-hover:opacity-75" />

        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-[#60a5fa]/25 bg-[#050c26]/85 px-2.5 py-0.5 text-[11px] font-medium text-[#dbeafe] backdrop-blur-md">
            {project.categoryLabel}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#2ee8b7]/40 bg-[#050c26]/85 px-2.5 py-0.5 text-[11px] font-bold text-[#2ee8b7] backdrop-blur-md">
            {project.privateSystem && <Lock className="h-3 w-3" />}
            {project.badge}
          </span>
        </div>

        {onSelect && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2ee8b7]/40 bg-[#050c26]/92 px-4 py-2 text-xs font-bold text-[#ffffff] shadow-lg backdrop-blur-md">
              <Eye className="h-4 w-4 text-[#2ee8b7]" />
              Ver detalle y vista previa
            </span>
          </div>
        )}
      </button>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold text-[#ffffff]">{project.name}</h3>
          <span className="shrink-0 rounded-md border border-[#60a5fa]/15 bg-[#050c26]/80 px-2 py-0.5 text-[11px] text-[#bfdbfe]">
            {project.planMatch}
          </span>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#bfdbfe]">{project.summary}</p>

        {project.privateSystem && (
          <p className="mt-3 flex items-start gap-1.5 rounded-xl border border-amber-400/25 bg-amber-400/10 px-3 py-2 text-[11px] leading-snug text-amber-200">
            <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
            <span>Sistema privado con usuario y contraseña (el enlace público solo llega al login).</span>
          </p>
        )}

        {/* Actions */}
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackProjectDemoClick(project.name, project.liveUrl)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#60a5fa]/25 bg-[#050c26]/75 px-3.5 py-2.5 text-sm font-semibold text-[#ffffff] transition-colors hover:border-[#2ee8b7]/60 hover:bg-[#122870]"
          >
            <span>{project.privateSystem ? 'Ver login' : 'Abrir web'}</span>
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
