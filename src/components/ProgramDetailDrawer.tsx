import { ArrowRight, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { INSTITUTION } from '../data/smuniData';
import type { ProgramFamily } from '../types/smuni';

interface ProgramDetailDrawerProps {
  program: ProgramFamily | null;
  onClose: () => void;
  onStartPreEnrollment: (cycleName: string) => void;
  onOpenWhatsApp: (cycleName: string, intent: string) => void;
}

export function ProgramDetailDrawer({
  program,
  onClose,
  onStartPreEnrollment,
  onOpenWhatsApp,
}: ProgramDetailDrawerProps) {
  const [selectedCycleId, setSelectedCycleId] = useState<string>('');

  useEffect(() => {
    if (program && program.cycles.length > 0) {
      setSelectedCycleId(program.cycles[0].id);
    }
  }, [program]);

  if (!program) return null;

  const activeCycle =
    program.cycles.find((c) => c.id === selectedCycleId) ?? program.cycles[0];

  const isSchool = program.id === 'colegio-academia' || program.id === 'verano';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-drawer-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-stone-200 bg-white px-6 py-4">
          <div>
            <p className="text-xs font-medium text-stone-500">
              {program.orderLabel}. {program.audience}
            </p>
            <h2
              id="program-drawer-title"
              className="mt-0.5 font-display text-2xl font-bold text-stone-900"
            >
              {program.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle de programa"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 hover:text-stone-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-8 p-6">
          <div className="overflow-hidden rounded-xl bg-stone-100">
            <img
              src={program.image}
              alt={program.imageAlt}
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          {program.cycles.length > 1 && (
            <div>
              <p className="text-sm font-semibold text-stone-900">
                Selecciona el ciclo académico
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2 rounded-lg bg-stone-100 p-1">
                {program.cycles.map((cycle) => {
                  const isActive = cycle.id === activeCycle.id;
                  return (
                    <button
                      key={cycle.id}
                      type="button"
                      onClick={() => setSelectedCycleId(cycle.id)}
                      className={`min-h-[40px] flex-1 cursor-pointer rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:text-sm ${
                        isActive
                          ? 'bg-white text-[#640101] shadow-sm'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {cycle.name.replace(' San Marcos', '')}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="space-y-3 border-b border-stone-200 pb-6">
            <p className="text-xs font-medium text-[#b45309]">
              {activeCycle.term} · {activeCycle.modality}
            </p>
            <h3 className="font-display text-xl font-semibold text-stone-900">
              {activeCycle.name}
            </h3>
            <p className="text-sm leading-relaxed text-stone-700">
              {activeCycle.summary}
            </p>
            <p className="text-sm text-stone-600">
              <strong className="font-semibold text-stone-900">Dirigido a:</strong>{' '}
              {activeCycle.target}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="text-sm font-semibold text-stone-900">
                Horario y modalidad
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                {activeCycle.schedule}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-stone-500">
                {INSTITUTION.address}. Inicio de clases: {INSTITUTION.startDate}. Vacantes sujetas a disponibilidad en admisión.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-stone-900">
                Ejes del plan de estudios
              </h4>
              <ul className="mt-2 space-y-1.5 text-sm text-stone-700">
                {activeCycle.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#640101]" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-stone-900">
              Inversión oficial
            </h4>
            <dl className="mt-3 grid gap-3 sm:grid-cols-2">
              {program.pricingItems.map((price) => (
                <div
                  key={price.label}
                  className="rounded-xl border border-stone-200 bg-[#f8f7f6] px-4 py-3.5"
                >
                  <dt className="text-xs font-medium text-stone-600">
                    {price.label}
                  </dt>
                  <dd className="mt-1 font-mono text-lg font-bold text-[#640101] tabular-nums">
                    {price.amount}
                  </dd>
                  {price.detail && (
                    <p className="mt-0.5 text-xs text-stone-500">
                      {price.detail}
                    </p>
                  )}
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-stone-900">
              Beneficios y acompañamiento
            </h4>
            <ul className="mt-3 divide-y divide-stone-100 border-y border-stone-200">
              {program.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="py-3 text-sm leading-relaxed text-stone-700"
                >
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          {program.pendingNote && (
            <p className="rounded-lg border border-stone-200 bg-[#fdf8ee] px-4 py-3 text-xs leading-relaxed text-stone-700">
              {program.pendingNote}
            </p>
          )}
        </div>

        <div className="sticky bottom-0 flex flex-col gap-3 border-t border-stone-200 bg-white px-6 py-4 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenWhatsApp(
                activeCycle.name,
                isSchool
                  ? 'Agendar visita presencial en SJL o recibir informes escolares'
                  : 'Solicitar temario por áreas y vacantes disponibles'
              );
            }}
            className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#15803d] bg-white px-4 text-sm font-semibold text-[#15803d] transition-colors hover:bg-green-50"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span className="truncate">{activeCycle.ctaLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartPreEnrollment(activeCycle.name);
            }}
            className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#640101] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#480101]"
          >
            <span>Preinscribirme ahora</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
