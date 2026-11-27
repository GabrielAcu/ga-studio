import { Link } from 'react-router-dom';
import { Mail, Github, Linkedin, MessageCircle, MapPin } from 'lucide-react';
import { siteConfig } from '../config/site';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackWhatsAppClick } from '../utils/analytics';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#ffe0a4]/18 bg-[#09141d]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src={siteConfig.avatarUrl}
                alt={siteConfig.brandName}
                className="h-10 w-10 rounded-xl border border-violet-500/40 object-cover"
              />
              <div>
                <p className="font-bold text-white">{siteConfig.brandName}</p>
                <p className="text-xs text-slate-400">Desarrollo Web & Proyectos Digitales</p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Convertimos ideas en páginas web, catálogos para vender por WhatsApp, aplicaciones y
              proyectos educativos interactivos.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-violet-400" />
              {siteConfig.location}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
              Secciones
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/proyectos" className="transition-colors hover:text-white">
                  Proyectos reales y demos
                </Link>
              </li>
              <li>
                <Link to="/planes" className="transition-colors hover:text-white">
                  Planes y recomendador
                </Link>
              </li>
              <li>
                <Link to="/educativo" className="text-amber-300/90 transition-colors hover:text-amber-200">
                  Proyectos educativos interactivos
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="transition-colors hover:text-white">
                  Sobre mí, FAQs y Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
              Contacto directo
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <a
                  href={buildWhatsAppUrl(siteConfig.whatsappMessages.ctaFinal)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('footer')}
                  className="inline-flex items-center gap-2 text-emerald-400 transition-colors hover:text-emerald-300"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp: {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-violet-400" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3 pt-2">
                <a
                  href={siteConfig.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub de Gabriel Acuña"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Gabriel Acuña"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {year} {siteConfig.brandName}. Todos los derechos reservados.</p>
          <p>Hecho con enfoque en resultados reales.</p>
        </div>
      </div>
    </footer>
  );
}
