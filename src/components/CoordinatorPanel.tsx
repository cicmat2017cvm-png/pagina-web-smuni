import { STATUS_LABELS } from '../data/smuniData';
import type { PreEnrollmentRecord, PreEnrollmentStatus } from '../types/smuni';

interface CoordinatorPanelProps {
  records: PreEnrollmentRecord[];
  onUpdateStatus: (id: string, status: PreEnrollmentStatus) => void;
}

export function CoordinatorPanel({
  records,
  onUpdateStatus,
}: CoordinatorPanelProps) {
  return (
    <div className="space-y-6">
      <div className="border-b border-stone-200 pb-4">
        <p className="text-xs font-semibold text-[#640101]">
          Integración de admisiones y alta en Aula Virtual
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-stone-900">
          Panel de coordinación de prematrículas
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Vista operativa de las solicitudes enviadas desde el sitio web público en este dispositivo. Solo al pasar a «Matriculada» se habilita el acceso al Aula Virtual.
        </p>
      </div>

      {records.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50 p-8 text-center">
          <p className="text-sm font-medium text-stone-700">
            No hay solicitudes de prematrícula registradas aún.
          </p>
          <p className="mt-1 text-xs text-stone-500">
            Envía una solicitud desde «Inscríbete Ahora» en el sitio público para probar el flujo completo de revisión y alta.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50 text-xs font-semibold text-stone-600">
                <th className="px-4 py-3">Código</th>
                <th className="px-4 py-3">Postulante / Alumno</th>
                <th className="px-4 py-3">Ciclo solicitado</th>
                <th className="px-4 py-3">Contacto</th>
                <th className="px-4 py-3">Pago</th>
                <th className="px-4 py-3">Acceso Aula</th>
                <th className="px-4 py-3">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {records.map((rec) => (
                <tr key={rec.id} className="align-middle hover:bg-stone-50/60">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-stone-900 tabular-nums whitespace-nowrap">
                    {rec.id}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-stone-900">{rec.fullName}</p>
                    <p className="font-mono text-xs text-stone-500 tabular-nums">
                      DNI {rec.dni} · {rec.gradeOrCareer}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-xs text-stone-700">
                    {rec.cycleName}
                  </td>
                  <td className="px-4 py-3 text-xs text-stone-700 whitespace-nowrap">
                    <span className="font-mono tabular-nums">{rec.phone}</span> ·{' '}
                    {rec.contactChannel}
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-stone-700 whitespace-nowrap">
                    {rec.paymentStatus === 'aprobado'
                      ? 'Aprobado'
                      : rec.paymentStatus === 'revision'
                      ? 'En revisión'
                      : 'Pendiente'}
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold whitespace-nowrap">
                    <span
                      className={
                        rec.accessStatus === 'habilitado'
                          ? 'text-[#15803d]'
                          : 'text-[#b45309]'
                      }
                    >
                      {rec.accessStatus === 'habilitado'
                        ? 'Habilitado'
                        : 'Pendiente'}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <select
                      aria-label={`Cambiar estado de ${rec.fullName}`}
                      value={rec.status}
                      onChange={(e) =>
                        onUpdateStatus(
                          rec.id,
                          e.target.value as PreEnrollmentStatus
                        )
                      }
                      className="rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-800 focus:border-[#640101] focus:outline-none"
                    >
                      {(
                        Object.entries(STATUS_LABELS) as [
                          PreEnrollmentStatus,
                          string,
                        ][]
                      ).map(([key, label]) => (
                        <option key={key} value={key}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
