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
                alt="Foto de Gabriel Acuña — GA Studio"
                className="h-10 w-10 rounded-xl border border-[#ffd36d]/50 object-cover"
              />
              <div>
                <p className="font-extrabold text-[#fffaf0]">{siteConfig.brandName}</p>
                <p className="text-xs text-[#b9ccd9]">Desarrollo Web & Proyectos Digitales</p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#b9ccd9]">
              Convertimos ideas en páginas web, catálogos con pedidos por WhatsApp, aplicaciones y
              proyectos educativos interactivos. Trato directo con Gabriel.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#c7d7e2]">
              <MapPin className="h-3.5 w-3.5 text-[#ffd36d]" />
              {siteConfig.location}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#fffaf0]">
              Secciones
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#b9ccd9]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#ffd36d]">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/proyectos" className="transition-colors hover:text-[#ffd36d]">
                  Proyectos reales
                </Link>
              </li>
              <li>
                <Link to="/planes" className="transition-colors hover:text-[#ffd36d]">
                  Planes y precios
                </Link>
              </li>
              <li>
                <Link to="/educativo" className="text-[#ffd36d] transition-colors hover:text-[#fff0cf]">
                  Proyectos educativos interactivos
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="transition-colors hover:text-[#ffd36d]">
                  Sobre mí, FAQs y Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#fffaf0]">
              Contacto directo
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#d9e4ec]">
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
                  className="inline-flex items-center gap-2 text-[#d9e4ec] transition-colors hover:text-[#ffd36d]"
                >
                  <Mail className="h-4 w-4 text-[#ffd36d]" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3 pt-2">
                <a
                  href={siteConfig.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub de Gabriel Acuña"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#ffe0a4]/20 bg-[#132635] text-[#d9e4ec] transition-colors hover:border-[#ffd36d] hover:text-[#ffd36d]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Gabriel Acuña"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#ffe0a4]/20 bg-[#132635] text-[#d9e4ec] transition-colors hover:border-[#ffd36d] hover:text-[#ffd36d]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#ffe0a4]/12 pt-6 text-xs text-[#9cb4c5] sm:flex-row">
          <p>© {year} {siteConfig.brandName} · Gabriel Acuña. Todos los derechos reservados.</p>
          <p>Hecho en Argentina con enfoque en resultados reales.</p>
        </div>
      </div>
    </footer>
  );
}
