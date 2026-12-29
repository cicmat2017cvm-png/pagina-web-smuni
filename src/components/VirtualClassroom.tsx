import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Download,
  FileText,
  HelpCircle,
  LayoutDashboard,
  Lock,
  LogOut,
  PlayCircle,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import {
  ADVISORY_SESSIONS,
  CLASSROOM_COURSES,
  INSTITUTION,
  LIBRARY_RESOURCES,
  WEEKLY_SCHEDULE,
} from '../data/smuniData';
import type {
  AulaRoute,
  PreEnrollmentRecord,
  PreEnrollmentStatus,
  SimulacroAttempt,
} from '../types/smuni';
import { downloadLibraryResource } from '../utils/downloads';
import { CoordinatorPanel } from './CoordinatorPanel';
import { DecoExamRunner } from './DecoExamRunner';

interface VirtualClassroomProps {
  initialRoute: AulaRoute;
  onExitToPublic: () => void;
  preEnrollments: PreEnrollmentRecord[];
  onUpdatePreEnrollmentStatus: (id: string, status: PreEnrollmentStatus) => void;
  attempts: SimulacroAttempt[];
  onSaveAttempt: (attempt: SimulacroAttempt) => void;
}

const AULA_NAV: { id: AulaRoute; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'inicio', label: 'Inicio', icon: LayoutDashboard },
  { id: 'mis-cursos', label: 'Mis cursos', icon: BookOpen },
  { id: 'horario', label: 'Horario', icon: Calendar },
  { id: 'simulacros', label: 'Simulacros', icon: Target },
  { id: 'biblioteca', label: 'Biblioteca', icon: FileText },
  { id: 'asesorias', label: 'Asesorías', icon: Users },
  { id: 'resultados', label: 'Resultados', icon: ShieldCheck },
  { id: 'ayuda', label: 'Ayuda', icon: HelpCircle },
];

export function VirtualClassroom({
  initialRoute,
  onExitToPublic,
  preEnrollments,
  onUpdatePreEnrollmentStatus,
  attempts,
  onSaveAttempt,
}: VirtualClassroomProps) {
  const [route, setRoute] = useState<AulaRoute>(initialRoute);
  const [isPreviewEntered, setIsPreviewEntered] = useState(
    initialRoute !== 'acceso'
  );
  const [gateTab, setGateTab] = useState<'alumno' | 'coordinacion'>('alumno');
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    CLASSROOM_COURSES[0].id
  );
  const [libraryFilter, setLibraryFilter] = useState<string>('Todos');
  const [loginMessage, setLoginMessage] = useState('');

  const selectedCourse =
    CLASSROOM_COURSES.find((c) => c.id === selectedCourseId) ??
    CLASSROOM_COURSES[0];

  const filteredResources = LIBRARY_RESOURCES.filter(
    (r) => libraryFilter === 'Todos' || r.resourceType === libraryFilter
  );

  const navigateAula = (next: AulaRoute) => {
    setRoute(next);
    if (next !== 'acceso') {
      setIsPreviewEntered(true);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (route === 'acceso' || !isPreviewEntered) {
    return (
      <div className="min-h-screen bg-[#f8f7f6] text-stone-900">
        <header className="border-b border-stone-200 bg-white">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="font-display text-xl font-bold text-[#640101] whitespace-nowrap">
                {INSTITUTION.shortName}
              </span>
              <span className="text-xs font-medium text-stone-500">
                Aula Virtual
              </span>
            </div>
            <button
              type="button"
              onClick={onExitToPublic}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-stone-700 hover:text-[#640101] whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver al sitio institucional
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#640101]">
                {INSTITUTION.aulaDomainPlaceholder} · Acceso separado
              </p>
              <h1 className="mt-1 font-display text-3xl font-bold text-stone-900">
                Zona del Estudiante
              </h1>
            </div>

            <div className="flex items-center gap-1 rounded-lg bg-stone-200/70 p-1">
              <button
                type="button"
                onClick={() => setGateTab('alumno')}
                className={`min-h-[38px] cursor-pointer rounded-md px-4 text-xs font-semibold transition-colors whitespace-nowrap ${
                  gateTab === 'alumno'
                    ? 'bg-white text-[#640101] shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Acceso alumno
              </button>
              <button
                type="button"
                onClick={() => setGateTab('coordinacion')}
                className={`min-h-[38px] cursor-pointer rounded-md px-4 text-xs font-semibold transition-colors whitespace-nowrap ${
                  gateTab === 'coordinacion'
                    ? 'bg-white text-[#640101] shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Coordinación ({preEnrollments.length})
              </button>
            </div>
          </div>

          {gateTab === 'alumno' ? (
            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="rounded-2xl border border-stone-200 bg-white p-6 lg:col-span-5 sm:p-8">
                <div className="flex items-center gap-2 text-[#640101]">
                  <Lock className="h-5 w-5" />
                  <h2 className="font-display text-xl font-semibold text-stone-900">
                    Inicio de sesión
                  </h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Las credenciales individuales se entregan junto con la Ficha Oficial tras la matrícula confirmada. Esta pantalla no expone notas, DNI ni materiales restringidos.
                </p>

                <form
                  className="mt-6 space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setLoginMessage(
                      'La autenticación real requiere conexión al servidor de usuarios de SMUNI. Puedes usar el botón inferior para explorar la vista previa académica.'
                    );
                  }}
                >
                  <div>
                    <label
                      htmlFor="aula-user"
                      className="block text-sm font-medium text-stone-800"
                    >
                      Correo o código de alumno
                    </label>
                    <input
                      id="aula-user"
                      type="text"
                      placeholder="Entregado al confirmar matrícula"
                      className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm focus:border-[#640101] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="aula-pass"
                      className="block text-sm font-medium text-stone-800"
                    >
                      Contraseña
                    </label>
                    <input
                      id="aula-pass"
                      type="password"
                      placeholder="••••••••"
                      className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm focus:border-[#640101] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="min-h-[44px] w-full cursor-pointer rounded-lg border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-800 hover:bg-stone-50"
                  >
                    Validar acceso
                  </button>
                </form>

                {loginMessage && (
                  <p className="mt-4 rounded-lg bg-stone-50 p-3 text-xs leading-relaxed text-stone-700">
                    {loginMessage}
                  </p>
                )}

                <div className="mt-6 border-t border-stone-200 pt-5">
                  <button
                    type="button"
                    onClick={() => navigateAula('inicio')}
                    className="min-h-[46px] w-full cursor-pointer rounded-lg bg-[#640101] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#480101]"
                  >
                    Explorar vista previa del Aula Virtual
                  </button>
                  <p className="mt-2 text-center text-xs text-stone-500">
                    Recorrido de muestra: cursos, horario, simulacro DECO y biblioteca.
                  </p>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-7">
                <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-semibold text-stone-900">
                    Qué encontrarás dentro del Aula Virtual
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    Espacio diseñado para respaldar el 30% virtual de la modalidad semipresencial y centralizar la práctica DECO del ciclo matriculado.
                  </p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    {[
                      {
                        title: 'Mis cursos y grabaciones',
                        desc: 'Estructura ciclo > área > unidad > sesión > recursos con acceso según matrícula.',
                      },
                      {
                        title: 'Portal de simulacros DECO',
                        desc: 'Exámenes en línea, cartilla óptica OMR, claves protegidas y solucionarios.',
                      },
                      {
                        title: 'Biblioteca Digital PDF',
                        desc: 'Guías teóricas esquematizadas, boletines y bancos de preguntas con versión y fecha.',
                      },
                      {
                        title: 'Refuerzo, asesorías y tutoría',
                        desc: 'Agenda vespertina, seguimiento tutorial permanente y resultados publicados por docentes.',
                      },
                    ].map((feature) => (
                      <div
                        key={feature.title}
                        className="border-t border-stone-200 pt-4"
                      >
                        <h3 className="text-sm font-semibold text-stone-900">
                          {feature.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-stone-600">
                          {feature.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
              <CoordinatorPanel
                records={preEnrollments}
                onUpdateStatus={onUpdatePreEnrollmentStatus}
              />
            </div>
          )}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f7f6] text-stone-900">
      {/* Dedicated Student Portal Navigation */}
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateAula('inicio')}
              className="font-display cursor-pointer text-lg font-bold text-[#640101] whitespace-nowrap"
            >
              {INSTITUTION.shortName}
            </button>
            <span className="hidden text-xs text-stone-400 sm:inline">·</span>
            <span className="hidden text-xs font-medium text-stone-600 sm:inline whitespace-nowrap">
              Aula Virtual (Vista previa)
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onExitToPublic}
              className="cursor-pointer text-xs font-medium text-stone-600 hover:text-[#640101] whitespace-nowrap sm:text-sm"
            >
              Sitio institucional
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPreviewEntered(false);
                setRoute('acceso');
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50 whitespace-nowrap"
            >
              <LogOut className="h-3.5 w-3.5" />
              Salir
            </button>
          </div>
        </div>

        <nav
          aria-label="Navegación del Aula Virtual"
          className="border-t border-stone-100 bg-white"
        >
          <div className="mx-auto flex max-w-[1280px] gap-1 overflow-x-auto px-4 py-2 sm:px-6">
            {AULA_NAV.map((item) => {
              const Icon = item.icon;
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateAula(item.id)}
                  className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                    active
                      ? 'bg-[#640101] text-white'
                      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:py-10">
        {route === 'inicio' && (
          <div className="space-y-8">
            <div className="rounded-2xl bg-[#640101] p-6 text-white sm:p-8">
              <p className="text-xs font-medium text-amber-200">
                Modo vista previa · Ciclo de referencia 2027–2028
              </p>
              <h1 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                Panel del estudiante SMUNI
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-100">
                Revisa avisos y horario, abre tus cursos asignados, resuelve el simulacro DECO con cartilla óptica OMR o descarga guías de la Biblioteca Digital.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigateAula('simulacros')}
                  className="min-h-[42px] cursor-pointer rounded-lg bg-[#d97706] px-5 text-sm font-semibold text-white hover:bg-[#b45309]"
                >
                  Abrir Simulacro DECO
                </button>
                <button
                  type="button"
                  onClick={() => navigateAula('mis-cursos')}
                  className="min-h-[42px] cursor-pointer rounded-lg border border-white/35 bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white/20"
                >
                  Ir a Mis cursos
                </button>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-xl border border-stone-200 bg-white p-6">
                <p className="text-xs font-medium text-stone-500">
                  Cursos activos de muestra
                </p>
                <p className="mt-2 font-mono text-3xl font-semibold text-[#640101] tabular-nums">
                  {CLASSROOM_COURSES.length}
                </p>
                <button
                  type="button"
                  onClick={() => navigateAula('mis-cursos')}
                  className="mt-3 cursor-pointer text-xs font-semibold text-[#640101] hover:underline"
                >
                  Ver cursos y grabaciones
                </button>
              </div>

              <div className="rounded-xl border border-stone-200 bg-white p-6">
                <p className="text-xs font-medium text-stone-500">
                  Intentos DECO registrados
                </p>
                <p className="mt-2 font-mono text-3xl font-semibold text-stone-900 tabular-nums">
                  {attempts.length}
                </p>
                <button
                  type="button"
                  onClick={() => navigateAula('resultados')}
                  className="mt-3 cursor-pointer text-xs font-semibold text-[#640101] hover:underline"
                >
                  Consultar resultados
                </button>
              </div>

              <div className="rounded-xl border border-stone-200 bg-white p-6">
                <p className="text-xs font-medium text-stone-500">
                  Modalidad del ciclo
                </p>
                <p className="mt-2 font-mono text-xl font-semibold text-stone-900 tabular-nums">
                  70% SJL / 30% Virtual
                </p>
                <button
                  type="button"
                  onClick={() => navigateAula('horario')}
                  className="mt-3 cursor-pointer text-xs font-semibold text-[#640101] hover:underline"
                >
                  Ver horario semanal
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-6">
              <h2 className="font-display text-xl font-semibold text-stone-900">
                Uso diario del alumno
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Ingresar → revisar avisos y horario → abrir curso → consultar material o grabación → realizar práctica o simulacro DECO → revisar resultados y asesoría indicada.
              </p>
            </div>
          </div>
        )}

        {route === 'mis-cursos' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <p className="text-xs font-semibold text-[#640101]">
                Ciclo → Área → Unidad → Sesión
              </p>
              <h1 className="font-display text-2xl font-bold text-stone-900">
                Mis cursos
              </h1>
              <div className="mt-4 space-y-2">
                {CLASSROOM_COURSES.map((course) => {
                  const active = course.id === selectedCourse.id;
                  return (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => setSelectedCourseId(course.id)}
                      className={`w-full cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                        active
                          ? 'border-[#640101] bg-white shadow-sm'
                          : 'border-stone-200 bg-white/70 hover:bg-white'
                      }`}
                    >
                      <p className="text-sm font-semibold text-stone-900">
                        {course.name}
                      </p>
                      <p className="mt-0.5 text-xs text-stone-500">
                        {course.area}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-6 lg:col-span-8 sm:p-8">
              <p className="text-xs font-medium text-[#b45309]">
                {selectedCourse.area} · {selectedCourse.unit}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-stone-900">
                {selectedCourse.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {selectedCourse.summary}
              </p>
              <p className="mt-1 text-xs text-stone-500">
                Docente: {selectedCourse.teacherLabel}
              </p>

              <div className="mt-8 space-y-4">
                <h3 className="text-sm font-semibold text-stone-900">
                  Sesiones y recursos asignados
                </h3>
                {selectedCourse.sessions.map((session) => (
                  <div
                    key={session.id}
                    className="rounded-xl border border-stone-200 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#640101]">
                        Semana {String(session.week).padStart(2, '0')} · {session.modality}
                      </p>
                      {session.hasRecording && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-stone-600">
                          <PlayCircle className="h-3.5 w-3.5 text-[#640101]" />
                          Grabación prevista
                        </span>
                      )}
                    </div>
                    <h4 className="mt-1.5 text-base font-semibold text-stone-900">
                      {session.title}
                    </h4>
                    <p className="mt-1 text-sm text-stone-600">
                      {session.purpose}
                    </p>
                    <p className="mt-3 text-xs text-stone-500">
                      Material: <strong className="font-medium text-stone-800">{session.materialTitle}</strong>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {route === 'horario' && (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#640101]">
                Distribución referencial del ciclo
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
                Horario presencial y virtual
              </h1>
              <p className="mt-1.5 text-sm text-stone-600">
                Turno mañana confirmado de 7:55 a.m. a 1:30 p.m. en sede SJL. Los bloques vespertinos virtuales serán precisados por coordinación.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-50 text-xs font-semibold text-stone-600">
                    <th className="px-5 py-3.5">Día</th>
                    <th className="px-5 py-3.5">Horario</th>
                    <th className="px-5 py-3.5">Actividad</th>
                    <th className="px-5 py-3.5">Modalidad</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {WEEKLY_SCHEDULE.map((slot) => (
                    <tr key={slot.id} className="hover:bg-stone-50/60">
                      <td className="px-5 py-4 font-semibold text-stone-900 whitespace-nowrap">
                        {slot.day}
                      </td>
                      <td className="px-5 py-4 font-mono text-xs text-stone-700 tabular-nums whitespace-nowrap">
                        {slot.time}
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-stone-900">{slot.title}</p>
                        <p className="mt-0.5 text-xs text-stone-500">{slot.detail}</p>
                      </td>
                      <td className="px-5 py-4 text-xs font-semibold whitespace-nowrap">
                        <span
                          className={
                            slot.modality.includes('Virtual')
                              ? 'text-[#b45309]'
                              : 'text-[#640101]'
                          }
                        >
                          {slot.modality}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {route === 'simulacros' && (
          <DecoExamRunner attempts={attempts} onSaveAttempt={onSaveAttempt} />
        )}

        {route === 'biblioteca' && (
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold text-[#640101]">
                  Recursos de estudio · Versión y fecha visibles
                </p>
                <h1 className="mt-1 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
                  Biblioteca Digital PDF
                </h1>
              </div>

              <div className="flex flex-wrap gap-1 rounded-lg bg-stone-200/70 p-1">
                {['Todos', 'Guía teórica', 'Boletín', 'Banco de preguntas', 'Solucionario PDF'].map(
                  (type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setLibraryFilter(type)}
                      className={`min-h-[34px] cursor-pointer rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                        libraryFilter === type
                          ? 'bg-white text-[#640101] shadow-sm'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {type}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {filteredResources.map((res) => (
                <article
                  key={res.id}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6"
                >
                  <div>
                    <p className="text-xs font-medium text-[#b45309]">
                      {res.resourceType} · {res.course} · {res.version}
                    </p>
                    <h2 className="mt-1.5 font-display text-xl font-semibold text-stone-900">
                      {res.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">
                      {res.summary}
                    </p>
                    <p className="mt-3 text-xs text-stone-500">
                      {res.cycle} · Actualización: {res.updatedAt}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-stone-100 pt-4">
                    <button
                      type="button"
                      onClick={() => downloadLibraryResource(res)}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 text-xs font-semibold text-stone-900 hover:border-[#640101] hover:text-[#640101]"
                    >
                      <Download className="h-4 w-4" />
                      Descargar ficha imprimible
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {route === 'asesorias' && (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#640101]">
                Refuerzo vespertino y tutoría
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
                Agenda de asesorías
              </h1>
              <p className="mt-1.5 text-sm text-stone-600">
                Los horarios exactos de conexión y enlaces de sesión son habilitados por coordinación según tu matrícula activa.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {ADVISORY_SESSIONS.map((adv) => (
                <div
                  key={adv.id}
                  className="rounded-2xl border border-stone-200 bg-white p-6"
                >
                  <p className="text-xs font-medium text-[#b45309]">
                    {adv.mode} · {adv.audience}
                  </p>
                  <h2 className="mt-1.5 font-display text-xl font-semibold text-stone-900">
                    {adv.subject}
                  </h2>
                  <p className="mt-2 text-sm text-stone-600">{adv.topic}</p>
                  <p className="mt-4 border-t border-stone-100 pt-3 text-xs text-stone-500">
                    {adv.dayTime} · {adv.status}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {route === 'resultados' && (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#640101]">
                Seguimiento académico
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
                Resultados de simulacros
              </h1>
              <p className="mt-1.5 text-sm text-stone-600">
                Registro de tus intentos completados en el Portal de Simulacros DECO.
              </p>
            </div>

            {attempts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
                <p className="text-sm font-medium text-stone-800">
                  Aún no hay evaluaciones calificadas.
                </p>
                <p className="mt-1 text-xs text-stone-500">
                  Completa el Simulacro DECO de Muestra para visualizar tus puntajes y solucionarios aquí.
                </p>
                <button
                  type="button"
                  onClick={() => navigateAula('simulacros')}
                  className="mt-5 min-h-[42px] cursor-pointer rounded-lg bg-[#640101] px-5 text-sm font-semibold text-white hover:bg-[#480101]"
                >
                  Ir a Simulacros
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-stone-200 bg-stone-50 text-xs font-semibold text-stone-600">
                      <th className="px-5 py-3.5">Intento</th>
                      <th className="px-5 py-3.5">Fecha</th>
                      <th className="px-5 py-3.5">Evaluación</th>
                      <th className="px-5 py-3.5">Aciertos</th>
                      <th className="px-5 py-3.5">Errores</th>
                      <th className="px-5 py-3.5">Blanco</th>
                      <th className="px-5 py-3.5">Puntaje</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {attempts.map((a) => (
                      <tr key={a.id}>
                        <td className="px-5 py-4 font-mono text-xs font-semibold text-stone-900 tabular-nums">
                          {a.id}
                        </td>
                        <td className="px-5 py-4 text-xs text-stone-600 whitespace-nowrap">
                          {a.date}
                        </td>
                        <td className="px-5 py-4 text-sm text-stone-900">
                          {a.examTitle}
                        </td>
                        <td className="px-5 py-4 font-mono text-xs font-semibold text-[#15803d] tabular-nums">
                          {a.correct}
                        </td>
                        <td className="px-5 py-4 font-mono text-xs font-semibold text-red-700 tabular-nums">
                          {a.incorrect}
                        </td>
                        <td className="px-5 py-4 font-mono text-xs text-stone-600 tabular-nums">
                          {a.blank}
                        </td>
                        <td className="px-5 py-4 font-mono text-sm font-semibold text-[#640101] tabular-nums whitespace-nowrap">
                          {a.scorePoints} / {a.maxPoints}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {route === 'ayuda' && (
          <div className="space-y-6">
            <h1 className="font-display text-2xl font-bold text-stone-900 sm:text-3xl">
              Ayuda, soporte y acceso
            </h1>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-stone-200 bg-white p-6">
                <h2 className="font-display text-lg font-semibold text-stone-900">
                  Soporte de acceso al Aula Virtual
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Las cuentas individuales y la recuperación de acceso son administradas por coordinación SMUNI. No compartas contraseñas ni datos personales en canales públicos.
                </p>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-white p-6">
                <h2 className="font-display text-lg font-semibold text-stone-900">
                  Asistencia durante simulacros
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Durante un examen en línea, las consultas técnicas se atienden fuera del área de respuestas sin exponer preguntas ni claves del simulacro.
                </p>
                <button
                  type="button"
                  onClick={onExitToPublic}
                  className="mt-4 cursor-pointer text-sm font-semibold text-[#640101] hover:underline"
                >
                  Volver al sitio institucional
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
