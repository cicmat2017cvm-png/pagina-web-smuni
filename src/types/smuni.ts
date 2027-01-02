export type AppSpace = 'public' | 'aula';

export type AulaRoute =
  | 'acceso'
  | 'inicio'
  | 'mis-cursos'
  | 'horario'
  | 'simulacros'
  | 'biblioteca'
  | 'asesorias'
  | 'resultados'
  | 'mi-cuenta'
  | 'ayuda';

export type ProgramFamilyId =
  | 'san-marcos'
  | 'uni'
  | 'colegio-academia'
  | 'verano';

export interface CycleVariant {
  id: string;
  name: string;
  term: string;
  target: string;
  summary: string;
  focusAreas: string[];
  schedule: string;
  modality: string;
  ctaLabel: string;
}

export interface PricingItem {
  label: string;
  amount: string;
  detail?: string;
}

export interface ProgramFamily {
  id: ProgramFamilyId;
  orderLabel: string;
  title: string;
  subtitle: string;
  audience: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  objective: string;
  benefits: string[];
  pricingItems: PricingItem[];
  pricingNote?: string;
  primaryCta: string;
  whatsappLabel: string;
  pendingNote?: string;
  cycles: CycleVariant[];
}

export interface StudyArea {
  code: string;
  name: string;
  university: 'UNMSM' | 'UNI';
  exampleCareers: string;
  coreCourses: string[];
  decoFocus: string;
}

export type PreEnrollmentStatus =
  | 'nueva'
  | 'en_atencion'
  | 'pendiente_pago'
  | 'matriculada'
  | 'cerrada';

export type PaymentStatus = 'pendiente' | 'revision' | 'aprobado' | 'rechazado';
export type AccessStatus = 'pendiente' | 'habilitado' | 'suspendido' | 'finalizado';

export interface PreEnrollmentRecord {
  id: string;
  createdAt: string;
  fullName: string;
  dni: string;
  gradeOrCareer: string;
  cycleName: string;
  phone: string;
  contactChannel: 'WhatsApp' | 'Llamada' | 'Visita presencial SJL';
  status: PreEnrollmentStatus;
  paymentStatus: PaymentStatus;
  accessStatus: AccessStatus;
  notes?: string;
}

export interface DecoOption {
  letter: 'A' | 'B' | 'C' | 'D' | 'E';
  text: string;
}

export interface DecoQuestion {
  id: number;
  subject: string;
  area: 'Habilidades' | 'Matemática' | 'Ciencias' | 'Humanidades';
  context?: string;
  prompt: string;
  options: DecoOption[];
  correctAnswer: 'A' | 'B' | 'C' | 'D' | 'E';
  explanation: string;
}

export interface SimulacroAttempt {
  id: string;
  date: string;
  examTitle: string;
  totalQuestions: number;
  correct: number;
  incorrect: number;
  blank: number;
  scorePoints: number;
  maxPoints: number;
  durationSeconds: number;
  answers: Record<number, 'A' | 'B' | 'C' | 'D' | 'E' | undefined>;
}

export interface CourseSession {
  id: string;
  week: number;
  title: string;
  purpose: string;
  modality: 'Presencial SJL' | 'Virtual';
  hasRecording: boolean;
  materialTitle: string;
}

export interface ClassroomCourse {
  id: string;
  name: string;
  area: string;
  unit: string;
  teacherLabel: string;
  summary: string;
  sessions: CourseSession[];
}

export interface LibraryResource {
  id: string;
  title: string;
  course: string;
  cycle: string;
  topic: string;
  resourceType: 'Guía teórica' | 'Boletín' | 'Banco de preguntas' | 'Solucionario PDF';
  version: string;
  updatedAt: string;
  summary: string;
  samplePoints: string[];
}

export interface ScheduleSlot {
  id: string;
  day: 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado';
  time: string;
  title: string;
  modality: 'Presencial SJL (70%)' | 'Virtual (30%)';
  detail: string;
}

export interface AdvisorySession {
  id: string;
  subject: string;
  dayTime: string;
  mode: string;
  topic: string;
  audience: string;
  status: string;
}

export interface IngresanteRecord {
  id: string;
  fullName: string;
  career: string;
  university: 'UNMSM' | 'UNI' | 'UNFV';
  achievement?: string;
  photo: string;
}
