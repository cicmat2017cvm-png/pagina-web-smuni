import { Check, Copy, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { INSTITUTION } from '../data/smuniData';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCycle?: string;
  initialIntent?: string;
  onGoToPreEnrollment?: (cycleName?: string) => void;
}

export function WhatsAppModal({
  isOpen,
  onClose,
  initialCycle = 'Ciclos Académicos 2027–2028',
  initialIntent = 'Solicitar temario, tarifas y becas vigentes',
  onGoToPreEnrollment,
}: WhatsAppModalProps) {
  const [selectedCycle, setSelectedCycle] = useState(initialCycle);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSelectedCycle(initialCycle);
  }, [initialCycle]);

  useEffect(() => {
    setMessage(
      `Hola, Academia Preuniversitaria SMUNI. Deseo información sobre ${selectedCycle}: ${initialIntent}. Mi consulta es para la sede San Juan de Lurigancho.`
    );
  }, [selectedCycle, initialIntent]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(message)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <p className="text-xs font-semibold text-[#15803d]">
              Camino A · Asesoría inmediata
            </p>
            <h2
              id="wa-modal-title"
              className="mt-1 font-display text-xl font-semibold text-stone-900"
            >
              WhatsApp Business SMUNI
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 hover:text-stone-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="wa-cycle-select"
              className="block text-sm font-medium text-stone-800"
            >
              Programa de interés
            </label>
            <select
              id="wa-cycle-select"
              value={selectedCycle}
              onChange={(e) => setSelectedCycle(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-[#640101] focus:outline-none"
            >
              <option value="Repaso San Marcos 2027-II">Repaso San Marcos 2027-II</option>
              <option value="Semestral San Marcos 2028-I">Semestral San Marcos 2028-I</option>
              <option value="Anual San Marcos 2028-I">Anual San Marcos 2028-I</option>
              <option value="Ciclo Anual UNI - IEN (Ciencias e Ingeniería)">
                Ciclo Anual UNI - IEN (Ciencias e Ingeniería)
              </option>
              <option value="Sistema Colegio-Academia (1.º a 5.º Secundaria)">
                Sistema Colegio-Academia (1.º a 5.º Secundaria)
              </option>
              <option value="Verano / Vacaciones Útiles y Nivelación">
                Verano / Vacaciones Útiles y Nivelación
              </option>
              <option value="Ciclos Académicos 2027–2028">Consulta general — Ciclos 2027–2028</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="wa-message-area"
              className="block text-sm font-medium text-stone-800"
            >
              Mensaje prellenado
            </label>
            <textarea
              id="wa-message-area"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1.5 w-full resize-none rounded-lg border border-stone-300 px-3 py-2.5 text-sm leading-relaxed text-stone-900 focus:border-[#640101] focus:outline-none"
            />
          </div>

          <p className="rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs leading-relaxed text-stone-600">
            El número oficial de WhatsApp Business de {INSTITUTION.name} no fue suministrado en el documento de referencia; puedes copiar el mensaje o registrar tu prematrícula en línea.
          </p>

          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-50"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#15803d]" />
                  Mensaje copiado
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copiar mensaje
                </>
              )}
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#15803d] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" />
              Abrir WhatsApp
            </a>
          </div>

          {onGoToPreEnrollment && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onGoToPreEnrollment(selectedCycle);
              }}
              className="w-full cursor-pointer pt-1 text-center text-sm font-medium text-[#640101] underline-offset-4 hover:underline"
            >
              Prefiero llenar la ficha de prematrícula en línea
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
