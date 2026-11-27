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
    <header className="sticky top-0 z-50 border-b border-[#ffe0a4]/18 bg-[#0d1b26]/92 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <img
            src={siteConfig.avatarUrl}
            alt={siteConfig.brandName}
            className="h-10 w-10 rounded-xl border-2 border-[#ffd36d]/60 object-cover transition-transform duration-200 group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block text-base font-extrabold text-[#fffaf0]">
              {siteConfig.brandName}
            </span>
            <span className="block text-[11px] text-[#b9ccd9]">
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
                    ? 'border border-[#ffd36d]/40 bg-[#ffd36d]/15 text-[#fffaf0]'
                    : 'text-[#d1dfe9] hover:bg-white/5 hover:text-[#fffaf0]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <NavLink
            to="/educativo"
            className={({ isActive }) =>
              `ml-1 inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                isActive
                  ? 'border border-[#ffd36d]/50 bg-[#ffd36d]/20 text-[#ffd36d]'
                  : 'text-[#ffd36d] hover:bg-[#ffd36d]/10'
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
          className="inline-flex items-center justify-center rounded-xl border border-[#ffe0a4]/25 bg-[#132635] p-2 text-[#fffaf0] hover:bg-[#1b364b] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="border-t border-[#ffe0a4]/18 bg-[#0f202d] px-4 py-5 md:hidden">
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
                      ? 'bg-[#ffd36d]/15 text-[#ffd36d]'
                      : 'text-[#d9e4ec] hover:bg-white/5'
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
                `inline-flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-base font-semibold ${
                  isActive
                    ? 'bg-[#ffd36d]/25 text-[#ffd36d]'
                    : 'bg-[#ffd36d]/10 text-[#ffd36d]'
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
