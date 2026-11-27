import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects, projectCategories } from '../data/projects';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [query, setQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    document.title = 'Proyectos Reales | GA Studio';
  }, []);

  const filtered = projects.filter((p) => {
    const matchesCat = activeCategory === 'todos' || p.category === activeCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <main className="min-h-[80vh] bg-[#0d1b26]">
      <section className="relative overflow-hidden border-b border-[#ffe0a4]/15 py-14 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src="/images/hero-bg.jpg"
            alt=""
            className="h-full w-full object-cover object-center brightness-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d1b26]/70 via-[#0d1b26]/82 to-[#0d1b26]" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Portafolio en vivo"
            title="Proyectos reales que podés probar ahora"
            subtitle="Solo mostramos trabajos 100% online y operativos. Filtrá por categoría o hacé clic en cualquiera para probar la web interactiva aquí mismo."
          />

          <div className="mt-10 flex flex-col items-center justify-between gap-4 md:flex-row">
            <div
              className="flex flex-wrap items-center justify-center gap-2"
              role="tablist"
              aria-label="Filtrar proyectos por categoría"
            >
              {projectCategories.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-full px-4 py-2 text-sm font-bold transition-all ${
                      active
                        ? 'bg-gradient-to-r from-[#f5b942] to-[#ffd36d] text-[#132635] shadow-lg shadow-amber-500/20'
                        : 'border border-[#ffe0a4]/20 bg-[#132635]/80 text-[#d9e4ec] backdrop-blur-md hover:border-[#ffd36d]/50 hover:text-[#fffaf0]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#b9ccd9]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar proyecto..."
                aria-label="Buscar proyecto"
                className="w-full rounded-xl border border-[#ffe0a4]/20 bg-[#132635]/90 py-2.5 pl-10 pr-4 text-sm text-[#fffaf0] placeholder:text-[#9cb4c5] backdrop-blur-md focus:border-[#ffd36d] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-crimson-mesh py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key={`${activeCategory}-${query}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24 }}
                className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                {filtered.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={setSelectedProject}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-[#ffe0a4]/20 bg-[#132635] p-10 text-center"
              >
                <p className="text-sm text-[#d9e4ec]">
                  No encontramos proyectos con ese filtro. Probá eligiendo{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('todos');
                      setQuery('');
                    }}
                    className="font-bold text-[#ffd36d] underline"
                  >
                    Todos
                  </button>
                  .
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  );
}
