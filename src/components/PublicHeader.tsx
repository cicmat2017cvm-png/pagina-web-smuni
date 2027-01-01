import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { INSTITUTION } from '../data/smuniData';

interface PublicHeaderProps {
  onEnterAula: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'ciclos', label: 'Ciclos' },
  { id: 'colegio-academia', label: 'Colegio-Academia' },
  { id: 'metodologia', label: 'Metodología' },
  { id: 'simulacros', label: 'Simulacros' },
  { id: 'contacto', label: 'Contacto' },
];

export function PublicHeader({ onEnterAula, onNavigateSection }: PublicHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => handleNav('inicio')}
          className="font-display cursor-pointer text-[60px] font-bold tracking-tight text-[#640101] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#640101]"
        >
          {INSTITUTION.shortName}
        </button>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((link, index) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNav(link.id)}
              className={`cursor-pointer border-b border-transparent pb-0.5 text-[30px] font-bold transition-colors hover:border-[#640101] hover:text-[#640101] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#640101] ${
                index === 0 ? 'text-[#4a4242]' : 'text-stone-700'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="https://academia-preuniversitaria-smuni.aulapre.pe"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden cursor-pointer rounded-lg bg-[#640101] px-4 py-2 text-[30px] font-bold text-white transition-colors hover:bg-[#4a0101] md:inline-flex"
          >
            Aula Virtual
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-stone-200 text-stone-800 transition-colors hover:bg-stone-50 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Menú móvil">
            <button
              type="button"
              onClick={() => handleNav('inicio')}
              className="min-h-[44px] cursor-pointer rounded-lg px-3 text-left text-sm font-medium text-stone-800 hover:bg-stone-50"
            >
              Inicio
            </button>
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className="min-h-[44px] cursor-pointer rounded-lg px-3 text-left text-sm font-medium text-stone-800 hover:bg-stone-50"
              >
                {link.label}
              </button>
            ))}
            <a
            href="https://academia-preuniversitaria-smuni.aulapre.pe"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#640101] px-4 text-center text-sm font-semibold text-white transition-colors hover:bg-[#4a0101]"
          >
            Ingresar al Aula Virtual
          </a>
          </nav>
        </div>
      )}
    </header>
  );
}
