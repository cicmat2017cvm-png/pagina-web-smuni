import { CheckCircle2, MessageCircle } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { ENROLLMENT_WORKFLOW } from '../data/smuniData';
import type { PreEnrollmentRecord } from '../types/smuni';

interface PreEnrollmentSectionProps {
  preselectedCycle: string;
  onSubmitRecord: (record: PreEnrollmentRecord) => void;
  onOpenWhatsApp: (cycleName: string, intent: string) => void;
  recentSubmissions: PreEnrollmentRecord[];
}

const CYCLE_OPTIONS = [
  'Repaso San Marcos 2027-II',
  'Semestral San Marcos 2028-I',
  'Anual San Marcos 2028-I',
  'Ciclo Anual UNI - IEN (Ciencias e Ingeniería)',
  'Sistema Colegio-Academia (1.º a 5.º Secundaria)',
  'Verano / Vacaciones Útiles y Nivelación',
];

export function PreEnrollmentSection({
  preselectedCycle,
  onSubmitRecord,
  onOpenWhatsApp,
  recentSubmissions,
}: PreEnrollmentSectionProps) {
  const [fullName, setFullName] = useState('');
  const [dni, setDni] = useState('');
  const [gradeOrCareer, setGradeOrCareer] = useState('');
  const [cycleName, setCycleName] = useState(CYCLE_OPTIONS[0]);
  const [phone, setPhone] = useState('');
  const [contactChannel, setContactChannel] = useState<
    'WhatsApp' | 'Llamada' | 'Visita presencial SJL'
  >('WhatsApp');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<PreEnrollmentRecord | null>(null);

  useEffect(() => {
    if (preselectedCycle && CYCLE_OPTIONS.includes(preselectedCycle)) {
      setCycleName(preselectedCycle);
    }
  }, [preselectedCycle]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 4) {
      setError('Ingresa el nombre y apellidos completos del estudiante.');
      return;
    }
    if (!/^\d{8}$/.test(dni.trim())) {
      setError('El DNI debe contener exactamente 8 dígitos numéricos.');
      return;
    }
    if (gradeOrCareer.trim().length < 2) {
      setError('Indica el grado escolar actual o la carrera a la que postula.');
      return;
    }
    if (!/^\d{9}$/.test(phone.replace(/\s+/g, ''))) {
      setError('Ingresa un número de teléfono o WhatsApp válido de 9 dígitos.');
      return;
    }

    const record: PreEnrollmentRecord = {
      id: `PRE-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toLocaleDateString('es-PE', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      fullName: fullName.trim(),
      dni: dni.trim(),
      gradeOrCareer: gradeOrCareer.trim(),
      cycleName,
      phone: phone.replace(/\s+/g, ''),
      contactChannel,
      status: 'nueva',
      paymentStatus: 'pendiente',
      accessStatus: 'pendiente',
    };

    onSubmitRecord(record);
    setSubmitted(record);
    setFullName('');
    setDni('');
    setGradeOrCareer('');
    setPhone('');
  };

  return (
    <section
      id="prematricula"
      className="border-t border-stone-200 bg-[#f8f7f6] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#640101]">
            Proceso de matrícula · Regla de los 3 clics
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Inscríbete ahora o solicita asesoría inmediata
          </h2>
          <p className="mt-3 text-base leading-relaxed text-stone-600">
            Elige el canal más cómodo para reservar tu evaluación o recibir temario, tarifas y becas vigentes en nuestra sede San Juan de Lurigancho.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-8">
            <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#15803d]">
                Camino A · Asesoría inmediata
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-stone-900">
                Conversa con un asesor por WhatsApp
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Canal principal para resolver dudas de padres y postulantes: envío de brochure, horarios exactos, tarifas y becas disponibles.
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenWhatsApp(
                    cycleName,
                    'Envío de brochure, tarifas, becas y disponibilidad de vacantes'
                  )
                }
                className="mt-5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#15803d] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Abrir asesoría en WhatsApp</span>
              </button>
            </div> <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
  <p className="text-xs font-semibold text-[#7a1622]">
    Camino B · Inscripción directa
  </p>
  <h3 className="mt-2 font-display text-xl font-semibold text-stone-900">
    Matrícula en línea oficial (AulaPre)
  </h3>
  <p className="mt-2 text-sm leading-relaxed text-stone-600">
    Elige tu ciclo, registra los datos del alumno y apoderado, y sube tu voucher de pago directamente en nuestra plataforma académica.
  </p>
  <a
    href="https://academia-preuniversitaria-smuni.aulapre.pe/matricula"
    target="_blank"
    rel="noopener noreferrer"
    className="mt-5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#7a1622] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#5e1019]"
  >
    <CheckCircle2 className="h-4 w-4 shrink-0" />
    <span>Ir a Matrícula en Línea</span>
  </a>
</div>


            <div>
              <h3 className="text-sm font-semibold text-stone-900">
                Orden correcto de confirmación
              </h3>
              <ol className="mt-4 divide-y divide-stone-200 border-y border-stone-200">
                {ENROLLMENT_WORKFLOW.map((item) => (
                  <li key={item.step} className="flex gap-4 py-3.5">
                    <span className="font-mono text-xs font-semibold text-[#640101] tabular-nums">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-stone-900">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-stone-600">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-xs leading-relaxed text-stone-500">
                Una consulta o prematrícula pendiente no habilita recursos privados del Aula Virtual hasta la validación administrativa.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#640101]">
                Camino B · Prematrícula en línea
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-stone-900">
                Ficha rápida de preinscripción
              </h3>
              <p className="mt-1.5 text-sm text-stone-600">
                Completa tus datos para registrar la solicitud de vacante y continuar la coordinación por el medio elegido.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-stone-900">
                        Solicitud registrada correctamente · Código{' '}
                        <span className="font-mono tabular-nums">{submitted.id}</span>
                      </p>
                      <p className="text-sm leading-relaxed text-stone-700">
                        Estado actual: <strong>Solicitud recibida</strong> (pago pendiente · acceso al Aula Virtual pendiente de validación administrativa).
                      </p>
                      <p className="text-xs text-stone-600">
                        Alumno: {submitted.fullName} · Ciclo: {submitted.cycleName} · Contacto preferido: {submitted.contactChannel}.
                      </p>
                      <div className="flex flex-wrap gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenWhatsApp(
                              submitted.cycleName,
                              `Continuar validación de mi prematrícula ${submitted.id}`
                            )
                          }
                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg bg-[#15803d] px-4 text-xs font-semibold text-white hover:bg-[#166534]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          Coordinar por WhatsApp
                        </button>
                        <button
                          type="button"
                          onClick={() => setSubmitted(null)}
                          className="inline-flex min-h-[40px] cursor-pointer items-center rounded-lg border border-stone-300 bg-white px-4 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                        >
                          Registrar otra solicitud
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="pre-name"
                        className="block text-sm font-medium text-stone-800"
                      >
                        Nombre completo del estudiante
                      </label>
                      <input
                        id="pre-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ej. Apellidos y nombres"
                        className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#640101] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pre-dni"
                        className="block text-sm font-medium text-stone-800"
                      >
                        DNI (8 dígitos)
                      </label>
                      <input
                        id="pre-dni"
                        type="text"
                        inputMode="numeric"
                        maxLength={8}
                        required
                        value={dni}
                        onChange={(e) => setDni(e.target.value.replace(/\D/g, ''))}
                        placeholder="00000000"
                        className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 font-mono text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#640101] focus:outline-none tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pre-phone"
                        className="block text-sm font-medium text-stone-800"
                      >
                        Teléfono / WhatsApp
                      </label>
                      <input
                        id="pre-phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={9}
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                        placeholder="9 dígitos"
                        className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 font-mono text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#640101] focus:outline-none tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pre-grade"
                        className="block text-sm font-medium text-stone-800"
                      >
                        Grado o carrera de interés
                      </label>
                      <input
                        id="pre-grade"
                        type="text"
                        required
                        value={gradeOrCareer}
                        onChange={(e) => setGradeOrCareer(e.target.value)}
                        placeholder="Ej. Medicina, Ing. Civil, 4.º Sec."
                        className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#640101] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pre-channel"
                        className="block text-sm font-medium text-stone-800"
                      >
                        Medio de contacto preferido
                      </label>
                      <select
                        id="pre-channel"
                        value={contactChannel}
                        onChange={(e) =>
                          setContactChannel(
                            e.target.value as
                              | 'WhatsApp'
                              | 'Llamada'
                              | 'Visita presencial SJL'
                          )
                        }
                        className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#640101] focus:outline-none"
                      >
                        <option value="WhatsApp">WhatsApp</option>
                        <option value="Llamada">Llamada telefónica</option>
                        <option value="Visita presencial SJL">Visita presencial en SJL</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="pre-cycle"
                        className="block text-sm font-medium text-stone-800"
                      >
                        Ciclo académico solicitado
                      </label>
                      <select
                        id="pre-cycle"
                        value={cycleName}
                        onChange={(e) => setCycleName(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#640101] focus:outline-none"
                      >
                        {CYCLE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="min-h-[46px] w-full cursor-pointer rounded-lg bg-[#640101] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#480101]"
                  >
                    Enviar solicitud de prematrícula
                  </button>

                  <p className="text-xs leading-relaxed text-stone-500">
                    Al enviar este formulario, los datos se guardan localmente en esta vista para que puedas probar el flujo completo (incluida su revisión en el Panel de Coordinación del Aula Virtual).
                  </p>
                </form>
              )}

              {recentSubmissions.length > 0 && (
                <div className="mt-8 border-t border-stone-200 pt-5">
                  <p className="text-xs font-semibold text-stone-700">
                    Tus solicitudes registradas en este dispositivo ({recentSubmissions.length})
                  </p>
                  <ul className="mt-2.5 space-y-2 text-xs text-stone-600">
                    {recentSubmissions.slice(0, 3).map((item) => (
                      <li
                        key={item.id}
                        className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-2"
                      >
                        <span>
                          <span className="font-mono font-semibold text-stone-900 tabular-nums">
                            {item.id}
                          </span>{' '}
                          · {item.cycleName}
                        </span>
                        <span className="font-medium text-[#b45309]">
                          {item.status === 'nueva'
                            ? 'Solicitud recibida'
                            : item.status === 'en_atencion'
                            ? 'En atención'
                            : item.status === 'pendiente_pago'
                            ? 'Pendiente de pago'
                            : item.status === 'matriculada'
                            ? 'Matriculada'
                            : 'Cerrada'}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
