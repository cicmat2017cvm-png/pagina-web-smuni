import { Award, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import { INGRESANTES_MUESTRA } from '../data/smuniData';
import type { IngresanteRecord } from '../types/smuni';

function IngresanteCard({ student }: { student: IngresanteRecord }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-colors hover:border-[#640101]/40">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone-100">
        {imgFailed ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#f8f2f2] to-stone-100 p-6 text-center">
            <GraduationCap className="h-10 w-10 text-[#640101]/70" />
            <p className="mt-3 text-xs font-semibold text-[#640101]">
              Espacio para fotografía
            </p>
            <p className="mt-1 font-mono text-[11px] text-stone-500">
              {student.photo}
            </p>
          </div>
        ) : (
          <img
            src={student.photo}
            alt={`Fotografía de ${student.fullName}, ingresante a ${student.university}`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-bold tracking-wide ${
              student.university === 'UNMSM'
                ? 'bg-[#640101] text-white'
                : student.university === 'UNFV'
                ? 'bg-[#1e3a5f] text-white'
                : 'bg-[#b45309] text-white'
            }`}
          >
            <GraduationCap className="h-3.5 w-3.5 shrink-0" />
            {student.university}
          </span>
        </div>

        <h3 className="mt-3.5 font-display text-lg font-bold leading-snug text-stone-900">
          {student.fullName}
        </h3>
        <p className="mt-1 text-sm font-medium text-stone-600">
          {student.career}
        </p>

        {student.achievement && (
          <p className="mt-auto pt-4 flex items-center gap-1.5 border-t border-stone-100 text-xs font-semibold text-[#b45309] tabular-nums">
            <Award className="h-3.5 w-3.5 shrink-0" />
            <span>{student.achievement}</span>
          </p>
        )}
      </div>
    </article>
  );
}

export function IngresantesSection() {
  const [filter, setFilter] = useState<'Todos' | 'UNMSM' | 'UNI' | 'UNFV'>('Todos');

  const visibleStudents = INGRESANTES_MUESTRA.filter(
    (s) => filter === 'Todos' || s.university === filter
  );

  return (
    <section
      id="ingresantes"
      className="border-t border-stone-200 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#b45309]">
              Orgullo SMUNI · UNMSM, UNI y UNFV
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#640101] sm:text-4xl">
              Nuestros Ingresantes — Récord SMUNI
            </h2>
            <p className="mt-3 text-base leading-relaxed text-stone-600">
              Celebramos el esfuerzo y la constancia de nuestros estudiantes que alcanzan su vacante en las universidades más exigentes del país.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar ingresantes por universidad"
            className="flex w-fit items-center gap-1 rounded-lg bg-stone-100 p-1"
          >
            {(['Todos', 'UNMSM', 'UNI', 'UNFV'] as const).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`min-h-[38px] cursor-pointer rounded-md px-4 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#640101] shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {visibleStudents.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-stone-300 bg-[#f8f7f6] p-10 text-center">
            <p className="text-sm font-semibold text-stone-800">
              Próximamente publicaremos más registros de ingresantes {filter}.
            </p>
            <button
              type="button"
              onClick={() => setFilter('Todos')}
              className="mt-4 cursor-pointer text-xs font-semibold text-[#640101] underline-offset-4 hover:underline"
            >
              Ver todos los ingresantes
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleStudents.map((student) => (
              <IngresanteCard key={student.id} student={student} />
            ))}
          </div>
        )}

        <p className="mt-8 text-xs leading-relaxed text-stone-500">
          Para reemplazar las fotografías de nuestros cachimbos, coloca los archivos en{' '}
          <span className="font-mono text-stone-700">
            public/assets/ingresantes/
          </span>{' '}
          (<span className="font-mono">ingresante1.jpg</span> a{' '}
          <span className="font-mono">ingresante6.jpg</span>).
        </p>
      </div>
    </section>
  );
}
