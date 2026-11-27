import { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap } from 'lucide-react';
import { siteConfig } from '../config/site';
import WhatsAppButton from './WhatsAppButton';

const navLinks = [
  { label: 'Inicio', to: '/', end: true },
  { label: 'Proyectos', to: '/proyectos' },
  { label: 'Planes', to: '/planes' },
  { label: 'Sobre mí y Contacto', to: '/contacto' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isEduPage = location.pathname === '/educativo';

  return (
    <header className="sticky top-0 z-50 border-b border-rose-500/15 bg-[#09090d]/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <img
            src={siteConfig.avatarUrl}
            alt={siteConfig.brandName}
            className="h-10 w-10 rounded-xl border border-rose-500/50 object-cover transition-transform duration-200 group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block text-base font-bold text-white">
              {siteConfig.brandName}
            </span>
            <span className="block text-[11px] text-slate-400">
              Páginas Web & Proyectos Digitales
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-rose-600/20 text-white border border-rose-500/35'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <NavLink
            to="/educativo"
            className={({ isActive }) =>
              `ml-1 inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'border border-amber-400/40 bg-amber-400/15 text-amber-200'
                  : 'text-amber-300/90 hover:bg-amber-400/10 hover:text-amber-200'
              }`
            }
          >
            <GraduationCap className="h-4 w-4" />
            Educativo
          </NavLink>
        </nav>

        <div className="hidden md:block">
          <WhatsAppButton
            message={
              isEduPage
                ? siteConfig.whatsappMessages.educational
                : siteConfig.whatsappMessages.hero
            }
            source="navbar"
            size="sm"
          >
            Hablemos
          </WhatsAppButton>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 text-slate-200 hover:bg-white/10 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="border-t border-rose-500/15 bg-[#0e0a0f] px-4 py-5 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Navegación móvil">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2.5 text-base font-medium ${
                    isActive
                      ? 'bg-rose-600/20 text-white'
                      : 'text-slate-300 hover:bg-white/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/educativo"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `inline-flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-base font-medium ${
                  isActive
                    ? 'bg-amber-400/20 text-amber-200'
                    : 'bg-amber-400/10 text-amber-300'
                }`
              }
            >
              <GraduationCap className="h-4 w-4" />
              Proyectos Educativos
            </NavLink>
            <div className="pt-3">
              <WhatsAppButton
                message={siteConfig.whatsappMessages.hero}
                source="navbar_mobile"
                className="w-full"
              >
                Consultar por WhatsApp
              </WhatsAppButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
