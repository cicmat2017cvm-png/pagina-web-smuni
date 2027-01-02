import {
  ArrowRight,
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  GraduationCap,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import {
  buildWhatsAppUrl,
  HERO_IMAGE,
  INSTITUTION,
  PROGRAM_FAMILIES,
  STUDY_AREAS,
} from '../data/smuniData';
import type { PreEnrollmentRecord, ProgramFamily } from '../types/smuni';
import { downloadSampleSimulacro } from '../utils/downloads';
import { IngresantesSection } from './IngresantesSection';
import { PreEnrollmentSection } from './PreEnrollmentSection';
import { ProgramDetailDrawer } from './ProgramDetailDrawer';
import { PublicHeader } from './PublicHeader';
import { WhatsAppModal } from './WhatsAppModal';

interface PublicSiteProps {
  onEnterAula: (route?: 'acceso' | 'simulacros') => void;
  preEnrollments: PreEnrollmentRecord[];
  onAddPreEnrollment: (record: PreEnrollmentRecord) => void;
}

export function PublicSite({
  onEnterAula,
  preEnrollments,
  onAddPreEnrollment,
}: PublicSiteProps) {
  const [selectedProgram, setSelectedProgram] = useState<ProgramFamily | null>(null);
  const [activeAreaCode, setActiveAreaCode] = useState<string>('Área A');
  const [recordFilter, setRecordFilter] = useState<'Todos' | 'UNMSM' | 'UNI'>('Todos');
  const [preselectedCycle, setPreselectedCycle] = useState<string>('');
  const [waOpen, setWaOpen] = useState(false);
  const [waCycle, setWaCycle] = useState<string>('Ciclos Académicos 2027–2028');
  const [waIntent, setWaIntent] = useState<string>(
    'Solicitar temario, becas y vacantes vigentes'
  );
  const [downloadNotice, setDownloadNotice] = useState(false);

  const activeArea =
    STUDY_AREAS.find((a) => a.code === activeAreaCode) ?? STUDY_AREAS[0];

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openWhatsApp = (cycleName: string, intent: string) => {
    setWaCycle(cycleName);
    setWaIntent(intent);
    setWaOpen(true);
  };

  const startPreEnrollment = (cycleName?: string) => {
    if (cycleName) setPreselectedCycle(cycleName);
    scrollToSection('prematricula');
  };

  const handleDownloadSample = () => {
    downloadSampleSimulacro();
    setDownloadNotice(true);
    window.setTimeout(() => setDownloadNotice(false), 3500);
  };

  const colegioProgram = PROGRAM_FAMILIES.find((p) => p.id === 'colegio-academia')!;
  const veranoProgram = PROGRAM_FAMILIES.find((p) => p.id === 'verano')!;

  return (
    <div className="min-h-screen bg-white text-stone-900">
      <PublicHeader
        onEnterAula={() => onEnterAula('acceso')}
        onNavigateSection={scrollToSection}
      />

      <main id="inicio">
        {/* Hero Split */}
        <section className="mx-auto max-w-[1200px] px-4 pb-12 pt-10 sm:px-6 lg:pb-14 lg:pt-16">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-left text-[17px] font-bold text-[#640101]">
                {INSTITUTION.name} · {INSTITUTION.location}
              </p>
              <h1 className="mt-4 border-solid text-center font-display text-[36.2px] font-bold leading-[49.616px] tracking-tight text-[#640101] underline">
                ¡Supera tus miedos y únete a nuestro récord de ingresantes!
              </h1>
              <p className="mt-5 max-w-xl text-justify text-[18px] font-bold leading-[25.25px] text-stone-600">
                Preparación para UNMSM y UNI-IEN, Sistema Colegio-Academia y Verano con metodología ABPD, enfoque 100% DECO y modalidad semipresencial {INSTITUTION.modalitySplit}. Certificación MINEDU.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => startPreEnrollment()}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#640101] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#480101] whitespace-nowrap"
                >
                  <span className="text-[24px]">Inscríbete Ahora</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('ciclos')}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-lg border border-stone-300 bg-white px-6 text-[24px] font-bold text-stone-900 transition-colors hover:border-[#640101] hover:text-[#640101] whitespace-nowrap"
                >
                  Ver Ciclos 2027
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-stone-500">
                <button
                  type="button"
                  onClick={() =>
                    openWhatsApp(
                      'Ciclos Académicos 2027–2028',
                      'Asesoría directa para padres y postulantes'
                    )
                  }
                  className="cursor-pointer text-[18px] font-bold text-[#15803d] underline-offset-4 hover:underline"
                >
                  Asesoría por WhatsApp
                </button>
                <span aria-hidden="true">·</span>
                <span className="text-[18px] font-bold text-[#111110]">Turno mañana {INSTITUTION.morningSchedule}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[24px] font-bold text-[#640101]">{INSTITUTION.cyclesLabel}</span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-stone-100 lg:col-span-6">
              <img
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                referrerPolicy="no-referrer"
                className="aspect-[16/10] h-full w-full object-cover lg:aspect-auto"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 sm:p-6"
                aria-hidden="true"
              >
                <p className="text-xs font-medium text-amber-200">
                  Sede San Juan de Lurigancho · Lima
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-white">
                  {INSTITUTION.closingMotto}
                </p>
              </div>
            </div>
          </div>

          {/* 4-column institutional strip below hero split */}
          <div className="mt-12 grid grid-cols-2 divide-y divide-stone-200 border-y border-stone-200 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            <div className="py-5 pr-4 sm:px-5 sm:first:pl-0">
              <p className="font-mono text-2xl font-bold text-[#640101] tabular-nums">
                70%
              </p>
              <p className="mt-1 text-[18px] font-medium text-[#0e0d0d]">
                Presencial en sede SJL
              </p>
            </div>
            <div className="py-5 pl-4 sm:px-5">
              <p className="font-mono text-2xl font-bold text-[#640101] tabular-nums">
                30%
              </p>
              <p className="mt-1 text-[18px] font-medium text-[#0a0a09]">
                Aula Virtual y refuerzo
              </p>
            </div>
            <div className="py-5 pr-4 sm:px-5">
              <p className="font-mono text-lg font-bold text-stone-900 tabular-nums sm:text-xl">
                7:55 – 1:30
              </p>
              <p className="mt-1 text-[18px] font-medium text-[#0e0e0d]">
                Turno mañana (a.m. a p.m.)
              </p>
            </div>
            <div className="py-5 pl-4 sm:px-5 sm:last:pr-0">
              <p className="font-mono text-lg font-bold text-[#f51e0c] tabular-nums sm:text-xl">
                2027–2028
              </p>
              <p className="mt-1 text-[18px] font-medium text-[#100f0f]">
                Inicio: {INSTITUTION.startDate}
              </p>
            </div>
          </div>
        </section>

        {/* Vitrina de 4 Ciclos Académicos */}
        <section
          id="ciclos"
          className="border-t border-stone-200 bg-[#f8f7f6] py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-[24px] font-semibold text-[#640101]">
                  Nuestros Ciclos Académicos 2027–2028
                </p>
                <h2 className="mt-2 font-display text-[24px] font-bold tracking-tight text-stone-900">
                  Cuatro rutas formativas según tu meta académica
                </h2>
              </div>
              <p className="max-w-sm text-center text-[18px] font-bold leading-relaxed text-[#121211]">
                Selecciona un programa para ver su plan de estudios, horarios, beneficios y modalidades de inscripción.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {PROGRAM_FAMILIES.map((program, idx) => {
                const p1Styles = [
                  'text-[24px] font-bold text-[#640101]',
                  'text-[24px] font-bold text-[#640101]',
                  'text-[24px] font-bold text-[#069f06]',
                  'text-[24px] font-bold text-[#239a0f]',
                ][idx];
                const h3Color = idx === 1 ? 'text-[#0b0b0b]' : 'text-stone-900';
                const p2Styles = [
                  'text-[20px] font-bold text-[#b45309]',
                  'text-[19px] font-bold text-[#b45309]',
                  'text-[18px] font-bold text-[#b45309]',
                  'text-[19px] font-bold text-[#b45309]',
                ][idx];
                const p3Styles = [
                  'text-[18px] font-bold leading-relaxed text-stone-600',
                  'text-[18px] font-bold leading-relaxed text-stone-600',
                  'text-[18px] font-bold leading-[23.25px] text-stone-600',
                  'text-[18px] font-bold leading-[21.75px] text-stone-600',
                ][idx];
                const btn2Styles = [
                  'text-[24px] font-bold text-[#15803d]',
                  'text-[24px] font-semibold text-[#15803d]',
                  'text-[24px] font-bold text-[#15803d]',
                  'text-[24px] font-semibold text-[#15803d]',
                ][idx];

                return (
                  <article
                    key={program.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-colors hover:border-[#640101]/40"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-stone-100">
                      <img
                        src={program.image}
                        alt={program.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className={p1Styles}>
                        {program.orderLabel}. {program.audience}
                      </p>
                      <h3 className={`mt-1.5 font-display text-2xl font-semibold ${h3Color}`}>
                        {program.title}
                      </h3>
                      <p className={`mt-1 ${p2Styles}`}>
                        {program.subtitle}
                      </p>
                      <p className={`mt-3 flex-1 ${p3Styles}`}>
                        {program.shortDescription}
                      </p>
                      <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-stone-100 pt-4">
                        {program.pricingItems.map((price) => (
                          <div key={price.label}>
                            <dt className="text-xs font-medium text-stone-500">
                              {price.label}
                            </dt>
                            <dd className="mt-0.5 font-mono text-base font-bold text-[#640101] tabular-nums">
                              {price.amount}
                            </dd>
                            {price.detail && (
                              <span className="block text-[11px] leading-snug text-stone-500">
                                {price.detail}
                              </span>
                            )}
                          </div>
                        ))}
                      </dl>
                      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-stone-100 pt-4">
                        <button
                          type="button"
                          onClick={() => setSelectedProgram(program)}
                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg bg-[#640101] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#480101]"
                        >
                          <span className="text-[18px]">
                            {program.id === 'san-marcos'
                              ? 'Ver Repaso, Semestral y Anual'
                              : 'Ver detalle del ciclo'}
                          </span>
                          <ArrowRight className="h-4 w-4 shrink-0" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            openWhatsApp(
                              program.cycles[0].name,
                              program.whatsappLabel
                            )
                          }
                          className={`inline-flex min-h-[40px] cursor-pointer items-center underline-offset-4 hover:underline ${btn2Styles}`}
                        >
                          {program.whatsappLabel}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Colegio-Academia & Verano Family Focus */}
        <section
          id="colegio-academia"
          className="border-t border-stone-200 bg-white py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-[24px] font-bold text-[#640101]">
                  Formación escolar y acompañamiento familiar
                </p>
                <h2 className="mt-2 text-center font-display text-[36px] font-bold tracking-tight text-stone-900">
                  Sistema Colegio-Academia y Verano de Nivelación
                </h2>
                <p className="mt-4 text-justify text-[18px] font-bold leading-relaxed text-stone-600">
                  Orientamos a los padres de familia mediante doble formación: certificación escolar oficial respaldada por convenios MINEDU combinada con base preuniversitaria gradual, seguimiento tutorial permanente y evaluación continua.
                </p>

                <div className="mt-8 divide-y divide-stone-200 border-y border-stone-200">
                  <div className="py-5">
                    <h3 className="font-display text-[24px] font-bold text-stone-900">
                      Colegio-Academia (1.º a 5.º de Secundaria)
                    </h3>
                    <p className="mt-1.5 text-justify text-[18px] font-bold leading-relaxed text-stone-600">
                      Doble formación académica con hábitos de estudio, preparación progresiva y convalidación oficial respaldada por convenios MINEDU (entidad, alcance y vigencia por confirmar antes de publicar).
                    </p>
                    <p className="mt-2 font-mono text-sm font-bold text-[#640101] tabular-nums">
                      Matrícula S/ 300 · Mensualidad S/ 300
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedProgram(colegioProgram)}
                      className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-[18px] font-bold text-[#640101] hover:underline"
                    >
                      Explorar plan escolar
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="py-5">
                    <h3 className="font-display text-[24px] font-bold text-stone-900">
                      Vacaciones Útiles y Nivelación (Enero y Febrero)
                    </h3>
                    <p className="mt-1.5 text-justify text-[18px] font-bold leading-relaxed text-stone-600">
                      Reforzamiento focalizado en matemática y comunicación con evaluación continua y acompañamiento cercano para empezar el siguiente año escolar con solidez.
                    </p>
                    <p className="mt-2 font-mono text-sm font-bold text-[#640101] tabular-nums">
                      Primaria S/ 300 · Secundaria S/ 350 (pago único por ambos meses)
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedProgram(veranoProgram)}
                      className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-[18px] font-bold text-[#640101] hover:underline"
                    >
                      Explorar programa de verano
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      openWhatsApp(
                        'Sistema Colegio-Academia (1.º a 5.º Secundaria)',
                        'Agendar visita presencial o pedir informes escolares'
                      )
                    }
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#15803d] px-5 text-[18px] font-bold text-white transition-colors hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    Agendar visita o pedir informes escolares
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-stone-200 bg-stone-100">
                  <img
                    src={colegioProgram.image}
                    alt={colegioProgram.imageAlt}
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <p className="mt-3 text-[18px] font-bold text-stone-500">
                  El acceso del apoderado en el Aula Virtual requiere una relación autorizada con el estudiante por coordinación académica.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Metodología ABPD & Enfoque 100% DECO */}
        <section
          id="metodologia"
          className="border-t border-stone-200 bg-[#f8f7f6] py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-[24px] font-semibold text-[#640101]">
                Diferenciales académicos
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                Metodología ABPD y enfoque 100% DECO
              </h2>
              <p className="mt-3 text-justify text-[18px] font-bold leading-relaxed text-stone-600">
                Aprendizaje basado en problemas y destrezas orientado a comprender, razonar y resolver situaciones inéditas de examen en lugar de memorizar respuestas aisladas.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <div className="rounded-xl border border-stone-200 bg-white p-6">
                <BookOpen className="h-5 w-5 text-[15px] text-[#640101]" />
                <h3 className="mt-4 font-display text-[24px] font-bold text-stone-900">
                  01. Aprendizaje ABPD
                </h3>
                <p className="mt-2 text-center text-[18px] font-bold leading-relaxed text-stone-600">
                  Clases centradas en problemas y destrezas con teoría esquematizada, resolución guiada y práctica dirigida en cada sesión presencial y virtual.
                </p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-white p-6">
                <GraduationCap className="h-5 w-5 text-[23px] text-[#640101]" />
                <h3 className="mt-4 font-display text-[24px] font-bold text-stone-900">
                  02. Enfoque 100% DECO
                </h3>
                <p className="mt-2 text-center text-[18px] font-bold leading-relaxed text-stone-600">
                  Entrenamiento en lectura crítica, análisis de gráficos y descarte de distractores mediante simulacros semanales con cartilla óptica OMR.
                </p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-white p-6">
                <ShieldCheck className="h-5 w-5 text-[#640101]" />
                <h3 className="mt-4 font-display text-[24px] font-bold text-stone-900">
                  03. Respaldo MINEDU
                </h3>
                <p className="mt-2 text-center text-[18px] font-bold leading-relaxed text-stone-600">
                  Convenios y certificación escolar válida en Colegio-Academia. SMUNI publicará el sustento documental oficial (entidad, alcance y vigencia).
                </p>
              </div>
            </div>

            {/* Interactive Area Explorer */}
            <div className="mt-12 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
              <div className="flex flex-col gap-4 border-b border-stone-200 pb-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="font-display text-[24px] font-bold text-stone-900">
                    Explora la preparación por áreas académicas
                  </h3>
                  <p className="mt-1 text-[18px] font-bold text-stone-600">
                    Distribución referencial para UNMSM (Áreas A–E) y UNI-IEN.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1 rounded-lg bg-stone-100 p-1">
                  {STUDY_AREAS.map((area, idx) => {
                    const textColor =
                      idx === 0
                        ? activeAreaCode === area.code
                          ? 'text-[#640101]'
                          : 'text-stone-600 hover:text-stone-900'
                        : idx === 5
                        ? 'text-[#15a605]'
                        : 'text-[#640101]';

                    return (
                      <button
                        key={area.code}
                        type="button"
                        onClick={() => setActiveAreaCode(area.code)}
                        className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1.5 text-[18px] font-bold transition-colors whitespace-nowrap ${
                          activeAreaCode === area.code
                            ? `bg-white shadow-sm ${textColor}`
                            : textColor
                        }`}
                      >
                        {area.code}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 grid gap-8 md:grid-cols-12">
                <div className="md:col-span-5">
                  <p className="text-[24px] font-bold text-[#b45309]">
                    {activeArea.university} · {activeArea.code}
                  </p>
                  <h4 className="mt-1 font-display text-2xl font-bold text-stone-900">
                    {activeArea.name}
                  </h4>
                  <p className="mt-3 text-[18px] font-bold leading-relaxed text-stone-600">
                    <strong className="text-[18px] font-bold text-stone-900 underline">
                      Carreras de referencia:
                    </strong>{' '}
                    {activeArea.exampleCareers}
                  </p>
                </div>
                <div className="space-y-4 md:col-span-7">
                  <div>
                    <p className="text-[24px] font-bold text-stone-500">
                      Cursos prioritarios
                    </p>
                    <p className="mt-1.5 text-[17px] font-bold text-stone-900">
                      {activeArea.coreCourses.join(' · ')}
                    </p>
                  </div>
                  <div className="border-t border-stone-100 pt-4">
                    <p className="text-[24px] font-bold text-stone-500">
                      Dinámica ABPD / DECO aplicada
                    </p>
                    <p className="mt-1.5 text-[17px] font-bold leading-relaxed text-stone-700">
                      {activeArea.decoFocus}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Récord de Ingresantes (Honest Pending State per PDF page 3) */}
        <section className="border-t border-stone-200 bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-[24px] font-bold text-[#640101]">
                  Confianza y resultados
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                  Récord de ingresantes UNMSM y UNI
                </h2>
                <p className="mt-3 text-[18px] font-bold leading-relaxed text-stone-600">
                  Espacio reservado para la galería verificada de cachimbos, testimonios atribuibles y actas oficiales por universidad y promoción.
                </p>
              </div>
              <div className="flex w-fit items-center gap-1 rounded-lg bg-stone-100 p-1">
                {(['Todos', 'UNMSM', 'UNI'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setRecordFilter(tab)}
                    className={`min-h-[36px] cursor-pointer rounded-md px-3.5 text-[24px] font-bold transition-colors whitespace-nowrap ${
                      recordFilter === tab
                        ? 'bg-white text-[#640101] shadow-sm'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  uni: 'UNMSM' as const,
                  area: 'Ciencias de la Salud e Ingeniería',
                  title: 'Galería de cachimbos San Marcos',
                  detail:
                    'Fotografías, nombres verificados, carrera y promoción pendientes de carga oficial por coordinación SMUNI.',
                  h3Class: 'mt-2 text-center font-display text-[24px] font-bold text-stone-900',
                  btnClass: 'mt-6 inline-flex w-fit cursor-pointer items-center gap-1.5 text-[24px] font-semibold text-[#640101] hover:underline',
                },
                {
                  uni: 'UNI' as const,
                  area: 'Ciencias, Ingeniería y Arquitectura',
                  title: 'Galería de cachimbos UNI',
                  detail:
                    'Registros de ingresantes del ciclo UNI - IEN y testimonios de exalumnos pendientes de validación institucional.',
                  h3Class: 'mt-2 font-display text-[24px] font-bold text-stone-900',
                  btnClass: 'mt-6 inline-flex w-fit cursor-pointer items-center gap-1.5 text-[24px] font-bold text-[#640101] hover:underline',
                },
                {
                  uni: 'UNMSM' as const,
                  area: 'Humanidades, Gestión y Colegio-Academia',
                  title: 'Testimonios de alumnos y familias',
                  detail:
                    'Declaraciones reales autorizadas por postulantes y padres de familia por incorporar sin datos inventados.',
                  h3Class: 'mt-2 text-center font-display text-[24px] font-bold text-stone-900',
                  btnClass: 'mt-6 inline-flex w-fit cursor-pointer items-center gap-1.5 text-[24px] font-bold text-[#640101] hover:underline',
                },
              ]
                .filter((item) => recordFilter === 'Todos' || item.uni === recordFilter)
                .map((card) => (
                  <div
                    key={card.title}
                    className="flex flex-col justify-between rounded-2xl border border-dashed border-stone-300 bg-[#f8f7f6] p-6"
                  >
                    <div>
                      <p className="text-center text-[24px] font-bold text-[#b45309]">
                        {card.uni} · {card.area}
                      </p>
                      <h3 className={card.h3Class}>
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-center text-[18px] font-bold leading-relaxed text-stone-600">
                        {card.detail}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => scrollToSection('ciclos')}
                      className={card.btnClass}
                    >
                      Ver Ciclos 2027
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* Zona del Estudiante & Simulacros DECO (Public Preview) */}
        <section
          id="simulacros"
          className="border-t border-stone-200 bg-[#640101] py-20 text-white lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-[24px] font-bold tracking-wide text-amber-300">
                  Zona del Estudiante · {INSTITUTION.aulaDomainPlaceholder}
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Portal de Simulacros DECO y Aula Virtual
                </h2>
                <p className="mt-4 max-w-2xl text-center text-[18px] font-bold leading-relaxed text-stone-100">
                  Aquí explicamos qué recibe el alumno matriculado. Los exámenes activos, materiales restringidos, clases grabadas y notas se abren en el espacio privado del Aula Virtual tras validación administrativa.
                </p>

                <div className="mt-8 grid gap-6 border-t border-white/20 pt-6 sm:grid-cols-3">
                  <div>
                    <h3 className="text-center text-[24px] font-bold text-white">
                      Simulacros DECO
                    </h3>
                    <p className="mt-1.5 text-[18px] leading-relaxed text-stone-200">
                      Exámenes en línea, cartillas ópticas OMR, claves y solucionarios PDF publicados según fecha.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-center text-[24px] font-bold text-white">
                      Biblioteca Digital PDF
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-stone-200">
                      Guías teóricas esquematizadas, boletines y bancos de preguntas organizados por curso.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-center text-[24px] font-bold text-white">
                      Refuerzo y Asesorías
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-stone-200">
                      Respaldo real del 30% virtual con sesiones vespertinas, grabaciones y tutoría.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xs lg:col-span-5 sm:p-8">
                <h3 className="font-display text-xl font-semibold text-white">
                  Accede o prueba una muestra pública
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-100">
                  Descarga el cuadernillo DECO de muestra con cartilla OMR imprimible o ingresa al Aula Virtual para resolverlo en línea.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => onEnterAula('simulacros')}
                    className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#d97706] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#b45309]"
                  >
                    <span>Ingresar al Aula Virtual</span>
                    <ExternalLink className="h-4 w-4 shrink-0" />
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadSample}
                    className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <Download className="h-4 w-4 shrink-0" />
                    <span>Descargar Simulacro</span>
                  </button>
                </div>

                {downloadNotice && (
                  <p className="mt-3 text-xs font-medium text-amber-200">
                    Muestra descargada con cartilla OMR (sin claves expuestas).
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Pre-enrollment & Dual Conversion Funnel */}
        <PreEnrollmentSection
          preselectedCycle={preselectedCycle}
          onSubmitRecord={onAddPreEnrollment}
          onOpenWhatsApp={openWhatsApp}
          recentSubmissions={preEnrollments}
        />

        {/* Nuestros Ingresantes — Récord SMUNI */}
        <IngresantesSection />

        {/* Contacto & Ubicación */}
        <section
          id="contacto"
          className="border-t border-stone-200 bg-white py-16 lg:py-20"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="text-xs font-semibold text-[#640101]">
                  Sede y canales oficiales
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
                  Encuéntranos en San Juan de Lurigancho
                </h2>
                <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-stone-700">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#640101]" />
                    <span>{INSTITUTION.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#640101]" />
                    <a
                      href={INSTITUTION.phoneHref}
                      className="font-mono font-semibold text-stone-900 underline-offset-4 hover:text-[#640101] hover:underline tabular-nums"
                    >
                      {INSTITUTION.phoneDisplay}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Calendar className="h-4 w-4 shrink-0 text-[#640101]" />
                    <span>
                      Inicio de clases: <strong className="font-semibold text-stone-900">{INSTITUTION.startDate}</strong>
                    </span>
                  </p>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-3 md:col-span-7">
                <div>
                  <h3 className="text-sm font-semibold text-stone-900">
                    WhatsApp Business
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                    Canal principal de asesoría, brochure, becas y vacantes.
                  </p>
                  <p className="mt-1.5 font-mono text-xs font-semibold text-stone-900 tabular-nums">
                    {INSTITUTION.phoneDisplay}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        `Hola, Academia Preuniversitaria SMUNI. Deseo información sobre los Ciclos Académicos 2027–2028 (inicio ${INSTITUTION.startDate}) en la sede San Juan de Lurigancho.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-pointer text-xs font-semibold text-[#15803d] underline-offset-4 hover:underline"
                    >
                      Abrir WhatsApp
                    </a>
                    <span aria-hidden="true" className="text-stone-300">·</span>
                    <button
                      type="button"
                      onClick={() =>
                        openWhatsApp(
                          'Ciclos Académicos 2027–2028',
                          'Consulta desde la sección Contacto'
                        )
                      }
                      className="cursor-pointer text-xs font-medium text-stone-600 underline-offset-4 hover:text-[#640101] hover:underline"
                    >
                      Personalizar
                    </button>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-stone-900">
                    Facebook oficial
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                    Enlace verificado pendiente de suministrar por SMUNI.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-stone-900">
                    Instagram oficial
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                    Enlace verificado pendiente de suministrar por SMUNI.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="border-t border-stone-200 bg-[#f8f7f6] py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="font-display text-lg font-bold text-[#640101]">
                {INSTITUTION.name}
              </p>
              <p className="mt-1 text-sm text-stone-600">
                «{INSTITUTION.closingMotto}» · {INSTITUTION.address} · Tel.{' '}
                <a
                  href={INSTITUTION.phoneHref}
                  className="font-mono font-medium text-stone-800 hover:text-[#640101] tabular-nums"
                >
                  {INSTITUTION.phoneDisplay}
                </a>{' '}
                · Inicio: {INSTITUTION.startDate}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-sm text-stone-600">
              <button
                type="button"
                onClick={() => scrollToSection('ciclos')}
                className="cursor-pointer hover:text-[#640101]"
              >
                Ciclos
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('metodologia')}
                className="cursor-pointer hover:text-[#640101]"
              >
                Metodología
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('prematricula')}
                className="cursor-pointer hover:text-[#640101]"
              >
                Prematrícula
              </button>
              <button
                type="button"
                onClick={() => onEnterAula('acceso')}
                className="cursor-pointer font-semibold text-[#640101] hover:underline"
              >
                Ingresar al Aula Virtual
              </button>
            </div>
          </div>
          <p className="mt-8 border-t border-stone-200 pt-5 text-xs leading-relaxed text-stone-500">
            {INSTITUTION.pendingFieldsNotice}
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Button (direct link to official WhatsApp Business 51902372722) */}
      <a
        href={buildWhatsAppUrl(
          `Hola, Academia Preuniversitaria SMUNI. Deseo información sobre los Ciclos Académicos 2027–2028 (inicio ${INSTITUTION.startDate}).`
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir asesoría por WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#15803d] px-4 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803d] sm:bottom-6 sm:right-6"
      >
        <MessageCircle className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      <ProgramDetailDrawer
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onStartPreEnrollment={(cycle) => startPreEnrollment(cycle)}
        onOpenWhatsApp={openWhatsApp}
      />

      <WhatsAppModal
        isOpen={waOpen}
        onClose={() => setWaOpen(false)}
        initialCycle={waCycle}
        initialIntent={waIntent}
        onGoToPreEnrollment={(cycle) => startPreEnrollment(cycle)}
      />
    </div>
  );
}
