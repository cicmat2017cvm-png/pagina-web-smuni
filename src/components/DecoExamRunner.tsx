import { CheckCircle2, Clock, Download, RotateCcw, Send, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SAMPLE_DECO_QUESTIONS } from '../data/smuniData';
import type { SimulacroAttempt } from '../types/smuni';
import { downloadSampleSimulacro } from '../utils/downloads';

interface DecoExamRunnerProps {
  attempts: SimulacroAttempt[];
  onSaveAttempt: (attempt: SimulacroAttempt) => void;
}

const EXAM_DURATION_SECONDS = 20 * 60;

export function DecoExamRunner({ attempts, onSaveAttempt }: DecoExamRunnerProps) {
  const [phase, setPhase] = useState<'intro' | 'running' | 'review'>('intro');
  const [answers, setAnswers] = useState<
    Record<number, 'A' | 'B' | 'C' | 'D' | 'E' | undefined>
  >({});
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATION_SECONDS);
  const [currentAttempt, setCurrentAttempt] = useState<SimulacroAttempt | null>(null);

  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  const startExam = () => {
    setAnswers({});
    setSecondsLeft(EXAM_DURATION_SECONDS);
    setCurrentAttempt(null);
    setPhase('running');
  };

  const selectOption = (
    questionId: number,
    letter: 'A' | 'B' | 'C' | 'D' | 'E'
  ) => {
    if (phase !== 'running') return;
    setAnswers((prev) => ({
      ...prev,
      [questionId]: prev[questionId] === letter ? undefined : letter,
    }));
  };

  const submitExam = () => {
    let correct = 0;
    let incorrect = 0;
    let blank = 0;

    SAMPLE_DECO_QUESTIONS.forEach((q) => {
      const picked = answers[q.id];
      if (!picked) {
        blank += 1;
      } else if (picked === q.correctAnswer) {
        correct += 1;
      } else {
        incorrect += 1;
      }
    });

    const maxPoints = SAMPLE_DECO_QUESTIONS.length * 20;
    const scorePoints = correct * 20;

    const attempt: SimulacroAttempt = {
      id: `INT-${Date.now().toString().slice(-5)}`,
      date: new Date().toLocaleDateString('es-PE', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      examTitle: 'Simulacro DECO de Muestra (10 reactivos)',
      totalQuestions: SAMPLE_DECO_QUESTIONS.length,
      correct,
      incorrect,
      blank,
      scorePoints,
      maxPoints,
      durationSeconds: EXAM_DURATION_SECONDS - secondsLeft,
      answers: { ...answers },
    };

    onSaveAttempt(attempt);
    setCurrentAttempt(attempt);
    setPhase('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const answeredCount = Object.values(answers).filter(Boolean).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold text-[#640101]">
            Portal de Simulacros DECO
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
            Evaluación en línea y cartilla óptica OMR
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-stone-600">
            Las claves y el solucionario permanecen bloqueados mientras el examen esté abierto y se liberan únicamente al registrar tu entrega.
          </p>
        </div>

        <button
          type="button"
          onClick={downloadSampleSimulacro}
          className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-800 hover:bg-stone-50 whitespace-nowrap"
        >
          <Download className="h-4 w-4" />
          Descargar Simulacro
        </button>
      </div>

      {phase === 'intro' && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 lg:col-span-7 sm:p-8">
            <p className="text-xs font-medium text-[#b45309]">
              Muestra práctica · Habilidades, Matemática, Ciencias y Humanidades
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-stone-900">
              Simulacro DECO de Muestra
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              Resuelve 10 preguntas tipo admisión usando la cartilla óptica OMR interactiva. Al finalizar, el sistema califica tu intento, registra el historial y desbloquea la explicación de cada pregunta.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 border-y border-stone-200 py-4 text-center">
              <div>
                <p className="font-mono text-xl font-semibold text-[#640101] tabular-nums">
                  10
                </p>
                <p className="text-xs text-stone-500">Reactivos DECO</p>
              </div>
              <div>
                <p className="font-mono text-xl font-semibold text-stone-900 tabular-nums">
                  20 min
                </p>
                <p className="text-xs text-stone-500">Tiempo sugerido</p>
              </div>
              <div>
                <p className="font-mono text-xl font-semibold text-stone-900 tabular-nums">
                  200 pts
                </p>
                <p className="text-xs text-stone-500">Puntaje muestra</p>
              </div>
            </div>

            <button
              type="button"
              onClick={startExam}
              className="mt-6 inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-lg bg-[#640101] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#480101]"
            >
              Iniciar simulacro en línea
            </button>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6 lg:col-span-5">
            <h3 className="text-sm font-semibold text-stone-900">
              Historial de intentos ({attempts.length})
            </h3>
            {attempts.length === 0 ? (
              <p className="mt-3 text-sm leading-relaxed text-stone-500">
                Aún no registras intentos en este dispositivo. Inicia el simulacro para generar tu primer reporte.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-stone-100">
                {attempts.slice(0, 5).map((item) => (
                  <li key={item.id} className="flex items-center justify-between py-3 text-sm">
                    <div>
                      <p className="font-medium text-stone-900">{item.id}</p>
                      <p className="text-xs text-stone-500">{item.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-semibold text-[#640101] tabular-nums">
                        {item.scorePoints} / {item.maxPoints}
                      </p>
                      <p className="text-xs text-stone-500 tabular-nums">
                        {item.correct} bien · {item.incorrect} mal · {item.blank} blanco
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {phase === 'running' && (
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {SAMPLE_DECO_QUESTIONS.map((q) => (
              <article
                key={q.id}
                id={`q-${q.id}`}
                className="rounded-2xl border border-stone-200 bg-white p-6"
              >
                <p className="text-xs font-medium text-[#640101]">
                  Pregunta {String(q.id).padStart(2, '0')} · {q.subject} · {q.area}
                </p>
                {q.context && (
                  <p className="mt-3 rounded-lg bg-stone-50 p-4 text-sm leading-relaxed text-stone-700">
                    {q.context}
                  </p>
                )}
                <p className="mt-3 text-base font-medium leading-relaxed text-stone-900">
                  {q.prompt}
                </p>
                <div className="mt-4 space-y-2">
                  {q.options.map((opt) => {
                    const selected = answers[q.id] === opt.letter;
                    return (
                      <button
                        key={opt.letter}
                        type="button"
                        onClick={() => selectOption(q.id, opt.letter)}
                        className={`flex min-h-[44px] w-full cursor-pointer items-center gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors ${
                          selected
                            ? 'border-[#640101] bg-[#f8f2f2] font-semibold text-[#640101]'
                            : 'border-stone-200 bg-white text-stone-800 hover:bg-stone-50'
                        }`}
                      >
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold ${
                            selected
                              ? 'border-[#640101] bg-[#640101] text-white'
                              : 'border-stone-300 text-stone-600'
                          }`}
                        >
                          {opt.letter}
                        </span>
                        <span>{opt.text}</span>
                      </button>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>

          {/* Interactive OMR Optical Answer Sheet */}
          <aside className="sticky top-24 rounded-2xl border border-stone-200 bg-white p-5 lg:col-span-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-stone-900">
                  Cartilla óptica OMR
                </h2>
                <p className="text-xs text-stone-500 tabular-nums">
                  Marcadas: {answeredCount} / {SAMPLE_DECO_QUESTIONS.length}
                </p>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-sm font-semibold text-[#640101] tabular-nums">
                <Clock className="h-4 w-4" />
                {formatTime(secondsLeft)}
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {SAMPLE_DECO_QUESTIONS.map((q) => (
                <div
                  key={q.id}
                  className="flex items-center justify-between gap-2 py-1"
                >
                  <a
                    href={`#q-${q.id}`}
                    className="w-7 font-mono text-xs font-semibold text-stone-600 hover:text-[#640101] tabular-nums"
                  >
                    {String(q.id).padStart(2, '0')}
                  </a>
                  <div className="flex items-center gap-2">
                    {(['A', 'B', 'C', 'D', 'E'] as const).map((letter) => {
                      const active = answers[q.id] === letter;
                      return (
                        <button
                          key={letter}
                          type="button"
                          onClick={() => selectOption(q.id, letter)}
                          aria-label={`Pregunta ${q.id}, alternativa ${letter}`}
                          className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border font-mono text-xs font-semibold transition-colors ${
                            active
                              ? 'border-[#640101] bg-[#640101] text-white'
                              : 'border-stone-300 bg-white text-stone-600 hover:border-[#640101]'
                          }`}
                        >
                          {letter}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={submitExam}
              className="mt-6 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#640101] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#480101]"
            >
              <Send className="h-4 w-4" />
              Finalizar y ver claves
            </button>

            <p className="mt-3 text-center text-xs text-stone-500">
              Las claves se revelan al enviar la entrega.
            </p>
          </aside>
        </div>
      )}

      {phase === 'review' && currentAttempt && (
        <div className="space-y-8">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold text-[#15803d]">
                  Entrega registrada · {currentAttempt.id}
                </p>
                <h2 className="mt-1 font-display text-3xl font-bold text-stone-900 tabular-nums">
                  {currentAttempt.scorePoints} / {currentAttempt.maxPoints} puntos
                </h2>
                <p className="mt-1 text-sm text-stone-600 tabular-nums">
                  Correctas: {currentAttempt.correct} · Incorrectas: {currentAttempt.incorrect} · En blanco: {currentAttempt.blank} · Tiempo: {formatTime(currentAttempt.durationSeconds)}
                </p>
              </div>
              <button
                type="button"
                onClick={startExam}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-800 hover:bg-stone-50 whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" />
                Nuevo intento
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-xl font-semibold text-stone-900">
              Claves y solucionario comentado
            </h3>
            {SAMPLE_DECO_QUESTIONS.map((q) => {
              const userPick = currentAttempt.answers[q.id];
              const isCorrect = userPick === q.correctAnswer;
              return (
                <article
                  key={q.id}
                  className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-medium text-stone-500">
                      Pregunta {String(q.id).padStart(2, '0')} · {q.subject}
                    </p>
                    <p
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isCorrect
                          ? 'text-[#15803d]'
                          : !userPick
                          ? 'text-stone-600'
                          : 'text-red-700'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          Correcta ({q.correctAnswer})
                        </>
                      ) : !userPick ? (
                        <>En blanco · Clave: {q.correctAnswer}</>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" />
                          Marcaste {userPick} · Clave: {q.correctAnswer}
                        </>
                      )}
                    </p>
                  </div>
                  <p className="mt-2 text-sm font-medium text-stone-900">{q.prompt}</p>
                  <p className="mt-3 rounded-lg bg-stone-50 p-3.5 text-sm leading-relaxed text-stone-700">
                    <strong className="font-semibold text-stone-900">
                      Solucionario:
                    </strong>{' '}
                    {q.explanation}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
