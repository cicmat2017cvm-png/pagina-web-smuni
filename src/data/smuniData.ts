import type {
  AdvisorySession,
  ClassroomCourse,
  DecoQuestion,
  IngresanteRecord,
  LibraryResource,
  ProgramFamily,
  ScheduleSlot,
  StudyArea,
} from '../types/smuni';

export const INSTITUTION = {
  name: 'Academia Preuniversitaria SMUNI',
  shortName: 'SMUNI',
  campaignMotto: '¡Supera tus miedos y únete a nuestro récord de ingresantes!',
  closingMotto: 'Formando futuros profesionales líderes del Perú',
  location: 'San Juan de Lurigancho, Lima',
  address: 'Mz. K14 Lt. 04, Jesús Alberto Páez, San Juan de Lurigancho',
  phoneDisplay: '902 372 722',
  phoneHref: 'tel:+51902372722',
  whatsappNumber: '51902372722',
  startDate: '04 de marzo del 2027',
  modalitySplit: '70% presencial en SJL / 30% virtual',
  morningSchedule: '7:55 a.m. a 1:30 p.m.',
  cyclesLabel: 'Ciclos Académicos 2027–2028',
  publicDomainPlaceholder: 'dominio.tld',
  aulaDomainPlaceholder: 'aula.dominio.tld',
  pendingFieldsNotice:
    'Horario de atención de informes, enlaces sociales, becas y sustentos MINEDU figuran como campos pendientes de confirmación oficial por SMUNI.',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${INSTITUTION.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_smuni_campus_1798488402176.jpg',
  alt: 'Estudiantes preuniversitarios estudiando en la sala académica iluminada de SMUNI',
};

export const PROGRAM_FAMILIES: ProgramFamily[] = [
  {
    id: 'san-marcos',
    orderLabel: '01',
    title: 'Preuniversitario San Marcos',
    subtitle: 'Repaso 2027-II · Semestral 2028-I · Anual 2028-I',
    audience: 'Postulantes UNMSM',
    shortDescription:
      'Preparación especializada por áreas académicas, enfoque 100% DECO y simulacros semanales tipo admisión San Marcos.',
    image: '/src/assets/images/prog_san_marcos_1798488401261.jpg',
    imageAlt: 'Estudiantes resolviendo guías de matemática para el examen de admisión San Marcos',
    objective:
      'Convertir postulantes detallando exigencia académica, dominio por áreas y práctica semanal con destrezas cognitivas (DECO).',
    benefits: [
      'Plan de estudios organizado por áreas UNMSM (A, B, C, D y E).',
      'Turno mañana de 7:55 a.m. a 1:30 p.m. en sede San Juan de Lurigancho.',
      'Asesorías vespertinas, clases grabadas y biblioteca PDF en el Aula Virtual (30%).',
      'Simulacros semanales tipo admisión con cartilla óptica OMR y solucionarios.',
      'Metodología ABPD orientada al análisis y resolución de problemas.',
    ],
    pricingItems: [
      { label: 'Matrícula', amount: 'GRATUITA (S/ 0)' },
      { label: 'Mensualidad', amount: 'S/ 300' },
    ],
    primaryCta: 'Preinscribirme en San Marcos',
    whatsappLabel: 'Solicitar temario y vacantes',
    cycles: [
      {
        id: 'sm-repaso-2027-2',
        name: 'Repaso San Marcos 2027-II',
        term: 'Ciclo 2027-II',
        target: 'Postulantes con base previa que buscan entrenamiento intensivo de admisión.',
        summary:
          'Refuerzo intensivo de preguntas tipo examen DECO, resolución cronometrada y retroalimentación inmediata en áreas clave.',
        focusAreas: ['Habilidad Verbal y Matemática', 'Ciencias y Letras por área', 'Simulacros semanales'],
        schedule: 'Turno mañana 7:55 a.m. – 1:30 p.m. · Asesorías vespertinas',
        modality: 'Semipresencial: 70% presencial SJL / 30% virtual',
        ctaLabel: 'Solicitar temario y vacantes',
      },
      {
        id: 'sm-semestral-2028-1',
        name: 'Semestral San Marcos 2028-I',
        term: 'Ciclo 2028-I',
        target: 'Estudiantes en preparación intermedia con ritmo progresivo hacia el examen.',
        summary:
          'Desarrollo sistemático de teoría esencial, talleres de problemas DECO y evaluación continua semanal con seguimiento en intranet.',
        focusAreas: ['Teoría esquematizada por área', 'Bancos de preguntas DECO', 'Refuerzo vespertino virtual'],
        schedule: 'Turno mañana 7:55 a.m. – 1:30 p.m. · Asesorías vespertinas',
        modality: 'Semipresencial: 70% presencial SJL / 30% virtual',
        ctaLabel: 'Solicitar temario y vacantes',
      },
      {
        id: 'sm-anual-2028-1',
        name: 'Anual San Marcos 2028-I',
        term: 'Ciclo 2028-I',
        target: 'Postulantes que inician formación integral desde fundamentos sólidos.',
        summary:
          'Construcción completa desde bases conceptuales hasta dominio avanzado de destrezas cognitivas, con acompañamiento durante todo el año académico.',
        focusAreas: ['Fundamentos completos por curso', 'Metodología ABPD progresiva', 'Seguimiento continuo'],
        schedule: 'Turno mañana 7:55 a.m. – 1:30 p.m. · Asesorías vespertinas',
        modality: 'Semipresencial: 70% presencial SJL / 30% virtual',
        ctaLabel: 'Solicitar temario y vacantes',
      },
    ],
  },
  {
    id: 'uni',
    orderLabel: '02',
    title: 'Preuniversitario UNI',
    subtitle: 'Ciclo Anual UNI - IEN (Ciencias e Ingeniería)',
    audience: 'Postulantes UNI',
    shortDescription:
      'Alta exigencia académica en matemática, física y química para futuros profesionales de ciencias e ingeniería.',
    image: '/src/assets/images/prog_uni_ingenieria_1798488402973.jpg',
    imageAlt: 'Estudiantes de ciencias e ingeniería trabajando con compás y fórmulas físicas',
    objective:
      'Preparar postulantes para carreras de ciencias e ingeniería combinando rigor conceptual, entrenamiento continuo y simulacros tipo admisión.',
    benefits: [
      'Enfoque riguroso en Aritmética, Álgebra, Geometría, Trigonometría, Física y Química.',
      'Turno mañana de 7:55 a.m. a 1:30 p.m. en sede San Juan de Lurigancho.',
      'Asesorías vespertinas para resolución de problemas complejos y dudas puntuales.',
      'Simulacros semanales tipo admisión y bancos de preguntas en el Aula Virtual.',
      'Metodología ABPD aplicada al análisis cuantitativo e ingenieril.',
    ],
    pricingItems: [
      { label: 'Matrícula', amount: 'GRATUITA (S/ 0)' },
      { label: 'Mensualidad', amount: 'S/ 300' },
    ],
    primaryCta: 'Preinscribirme en UNI - IEN',
    whatsappLabel: 'Solicitar temario y vacantes',
    pendingNote:
      'Nota institucional: la sigla IEN y la adaptación específica del enfoque DECO para el ciclo UNI se conservan según el documento original y están pendientes de detalle académico oficial.',
    cycles: [
      {
        id: 'uni-anual-ien',
        name: 'Ciclo Anual UNI - IEN (Ciencias e Ingeniería)',
        term: 'Ciclo 2027–2028',
        target: 'Postulantes a facultades de Ciencias, Arquitectura e Ingeniería en la UNI.',
        summary:
          'Plan de estudios de alta demanda analítica con clases presenciales en SJL, asesorías vespertinas, guías teóricas esquematizadas y simulacros periódicos.',
        focusAreas: ['Matemática avanzada', 'Física y Química', 'Aptitud Académica y Humanidades'],
        schedule: 'Turno mañana 7:55 a.m. – 1:30 p.m. · Asesorías vespertinas',
        modality: 'Semipresencial: 70% presencial SJL / 30% virtual',
        ctaLabel: 'Solicitar temario y vacantes',
      },
    ],
  },
  {
    id: 'colegio-academia',
    orderLabel: '03',
    title: 'Sistema Colegio-Academia',
    subtitle: '1.º a 5.º de Secundaria · Doble formación',
    audience: 'Padres y escolares de secundaria',
    shortDescription:
      'Doble formación escolar oficial y base preuniversitaria con convalidación respaldada por convenios MINEDU.',
    image: '/src/assets/images/prog_colegio_academia_1798488402769.jpg',
    imageAlt: 'Docente acompañando a estudiantes de secundaria en aula luminosa',
    objective:
      'Orientar a las familias mediante doble formación académica, seguimiento tutorial permanente y evaluación continua.',
    benefits: [
      'Formación escolar oficial de 1.º a 5.º de secundaria integrada con base preuniversitaria.',
      'Convalidación oficial respaldada por convenios MINEDU (según material institucional).',
      'Seguimiento tutorial permanente con observaciones académicas para padres.',
      'Evaluación continua y refuerzo a través del Aula Virtual.',
      'Turno mañana en sede SJL y acceso a asesorías vespertinas.',
    ],
    pricingItems: [
      { label: 'Matrícula', amount: 'S/ 300' },
      { label: 'Mensualidad', amount: 'S/ 300' },
    ],
    primaryCta: 'Preinscribir en Colegio-Academia',
    whatsappLabel: 'Agendar visita o pedir informes escolares',
    pendingNote:
      'Antes de la publicación definitiva, SMUNI precisará entidad, alcance y vigencia de los convenios MINEDU y las condiciones de acceso para apoderados.',
    cycles: [
      {
        id: 'col-acad-sec',
        name: 'Sistema Colegio-Academia (1.º a 5.º Secundaria)',
        term: 'Año escolar 2027–2028',
        target: 'Estudiantes de secundaria que desean adelantar base preuniversitaria sin descuidar la certificación escolar.',
        summary:
          'Doble malla curricular orientada a hábitos de estudio, dominio temprano de matemática y comunicación, y transición natural a ciclos preuniversitarios.',
        focusAreas: ['Curriculo escolar oficial', 'Base preuniversitaria gradual', 'Tutoría y evaluación continua'],
        schedule: 'Turno mañana 7:55 a.m. – 1:30 p.m. · Seguimiento tutorial',
        modality: 'Semipresencial: 70% presencial SJL / 30% virtual',
        ctaLabel: 'Agendar visita o pedir informes escolares',
      },
    ],
  },
  {
    id: 'verano',
    orderLabel: '04',
    title: 'Verano y Nivelación',
    subtitle: 'Vacaciones Útiles (Enero y Febrero) · Primaria y Secundaria',
    audience: 'Padres y estudiantes escolares',
    shortDescription:
      'Reforzamiento focalizado en matemática y comunicación para consolidar bases antes del siguiente año escolar.',
    image: '/src/assets/images/prog_verano_nivelacion_1798488403446.jpg',
    imageAlt: 'Estudiantes de primaria y secundaria practicando matemática con un tutor',
    objective:
      'Fortalecer comprensión lectora, razonamiento y operaciones matemáticas con evaluación continua y acompañamiento cercano.',
    benefits: [
      'Reforzamiento en matemática y comunicación para primaria y secundaria.',
      'Seguimiento tutorial permanente y evaluación continua de avances.',
      'Acceso a guías prácticas y refuerzo mediante recursos del Aula Virtual.',
      'Ambiente formativo que promueve confianza y autonomía en el estudio.',
    ],
    pricingItems: [
      {
        label: 'Nivel Primaria',
        amount: 'S/ 300',
        detail: 'Pago único por ambos meses (enero y febrero)',
      },
      {
        label: 'Nivel Secundaria',
        amount: 'S/ 350',
        detail: 'Pago único por ambos meses (enero y febrero)',
      },
    ],
    primaryCta: 'Preinscribir en Verano y Nivelación',
    whatsappLabel: 'Agendar visita o pedir informes escolares',
    cycles: [
      {
        id: 'verano-nivelacion',
        name: 'Verano / Vacaciones Útiles y Nivelación',
        term: 'Enero y Febrero',
        target: 'Estudiantes de primaria y secundaria que desean nivelar o potenciar matemática y comunicación.',
        summary:
          'Talleres dinámicos y práctica guiada por niveles para iniciar el año escolar con seguridad académica.',
        focusAreas: ['Matemática práctica', 'Comunicación y comprensión lectora', 'Evaluación continua'],
        schedule: 'Turno mañana en sede SJL · Horario específico por confirmar',
        modality: 'Presencial en SJL con apoyo digital',
        ctaLabel: 'Agendar visita o pedir informes escolares',
      },
    ],
  },
];

export const STUDY_AREAS: StudyArea[] = [
  {
    code: 'Área A',
    name: 'Ciencias de la Salud',
    university: 'UNMSM',
    exampleCareers: 'Medicina, Farmacia, Obstetricia, Psicología, Enfermería',
    coreCourses: ['Biología', 'Química', 'Anatomía aplicada', 'Razonamiento Verbal y Matemático'],
    decoFocus: 'Lectura de casos clínicos breves, gráficas fisiológicas y análisis deductivo.',
  },
  {
    code: 'Área B',
    name: 'Ciencias Básicas',
    university: 'UNMSM',
    exampleCareers: 'Matemática, Física, Química, Ciencias Biológicas, Estadística',
    coreCourses: ['Álgebra', 'Física', 'Química', 'Geometría y Trigonometría'],
    decoFocus: 'Modelación cuantitativa, interpretación experimental y argumentación lógica.',
  },
  {
    code: 'Área C',
    name: 'Ingeniería',
    university: 'UNMSM',
    exampleCareers: 'Ingeniería Civil, Sistemas, Industrial, Electrónica, Ambiental',
    coreCourses: ['Física', 'Trigonometría', 'Álgebra', 'Geometría', 'Química'],
    decoFocus: 'Problemas contextualizados con magnitudes, gráficos y optimización paso a paso.',
  },
  {
    code: 'Área D',
    name: 'Ciencias Económicas y de la Gestión',
    university: 'UNMSM',
    exampleCareers: 'Administración, Contabilidad, Economía, Negocios Internacionales',
    coreCourses: ['Aritmética', 'Economía', 'Razonamiento Matemático', 'Lenguaje'],
    decoFocus: 'Interpretación de tablas estadísticas, toma de decisiones y lectura crítica.',
  },
  {
    code: 'Área E',
    name: 'Humanidades y Ciencias Jurídicas',
    university: 'UNMSM',
    exampleCareers: 'Derecho, Comunicación Social, Literatura, Historia, Educación',
    coreCourses: ['Lenguaje', 'Literatura', 'Historia del Perú y Universal', 'Filosofía y Cívica'],
    decoFocus: 'Comprensión de textos argumentativos, fuentes históricas e inferencia textual.',
  },
  {
    code: 'UNI-IEN',
    name: 'Ciencias e Ingeniería',
    university: 'UNI',
    exampleCareers: 'Ingeniería Civil, Mecánica, Eléctrica, Sistemas, Arquitectura, Ciencias',
    coreCourses: ['Álgebra', 'Geometría', 'Trigonometría', 'Física', 'Química', 'Aptitud'],
    decoFocus: 'Rigor analítico, demostración matemática y precisión en resolución cuantitativa.',
  },
];

export const ENROLLMENT_WORKFLOW = [
  { step: '01', title: 'Solicitud recibida', detail: 'Registro inicial desde prematrícula o asesoría por WhatsApp.' },
  { step: '02', title: 'Revisión de datos', detail: 'Validación de DNI, grado o carrera y ciclo solicitado.' },
  { step: '03', title: 'Disponibilidad y reserva', detail: 'Confirmación de vacante según la política vigente de SMUNI.' },
  { step: '04', title: 'Instrucciones de pago', detail: 'Envío de medios de pago verificados por coordinación.' },
  { step: '05', title: 'Validación administrativa', detail: 'Aprobación registrada con responsable y fecha.' },
  { step: '06', title: 'Matrícula confirmada', detail: 'Entrega de Ficha Oficial, credenciales del Aula Virtual (30%) y bienvenida SJL (70%).' },
];

export const SAMPLE_DECO_QUESTIONS: DecoQuestion[] = [
  {
    id: 1,
    subject: 'Habilidad Verbal',
    area: 'Habilidades',
    context:
      'Una preparación preuniversitaria sólida no consiste en memorizar fórmulas aisladas, sino en reconocer qué principio permite resolver una situación nueva. Por ello, los exámenes de destrezas cognitivas (DECO) evalúan la capacidad de inferir, comparar datos y descartar distractores plausibles.',
    prompt: 'Según el texto, el rasgo central del enfoque DECO radica en:',
    options: [
      { letter: 'A', text: 'La repetición mecánica de cuestionarios resueltos en clase.' },
      { letter: 'B', text: 'La aplicación comprensiva de principios ante situaciones nuevas.' },
      { letter: 'C', text: 'La eliminación total del estudio teórico en las áreas de letras.' },
      { letter: 'D', text: 'La memorización cronológica sin vínculo con problemas reales.' },
      { letter: 'E', text: 'La evaluación exclusiva de operaciones aritméticas básicas.' },
    ],
    correctAnswer: 'B',
    explanation:
      'El texto contrasta la memorización aislada frente a la capacidad de reconocer qué principio resuelve un problema inédito. Esa transferencia corresponde exactamente a la alternativa B.',
  },
  {
    id: 2,
    subject: 'Habilidad Lógico-Matemática',
    area: 'Habilidades',
    prompt:
      'En una academia, la asistencia semanal se organiza con 70% presencial y 30% virtual. Si un ciclo programa 40 horas académicas por semana en total, ¿cuántas horas corresponden al componente virtual?',
    options: [
      { letter: 'A', text: '10 horas' },
      { letter: 'B', text: '12 horas' },
      { letter: 'C', text: '14 horas' },
      { letter: 'D', text: '16 horas' },
      { letter: 'E', text: '28 horas' },
    ],
    correctAnswer: 'B',
    explanation:
      'El 30% de 40 horas se obtiene calculando 0,30 × 40 = 12 horas virtuales (y las 28 restantes son presenciales).',
  },
  {
    id: 3,
    subject: 'Aritmética',
    area: 'Matemática',
    prompt:
      'Tres postulantes reparten un banco de 180 problemas en forma directamente proporcional a 2, 3 y 4. ¿Cuántos problemas debe resolver quien recibe la mayor cantidad?',
    options: [
      { letter: 'A', text: '40 problemas' },
      { letter: 'B', text: '60 problemas' },
      { letter: 'C', text: '72 problemas' },
      { letter: 'D', text: '80 problemas' },
      { letter: 'E', text: '90 problemas' },
    ],
    correctAnswer: 'D',
    explanation:
      'La suma de partes es 2 + 3 + 4 = 9. Cada parte equivale a 180 / 9 = 20 problemas. Al mayor (4 partes) le corresponden 4 × 20 = 80 problemas.',
  },
  {
    id: 4,
    subject: 'Álgebra',
    area: 'Matemática',
    prompt: 'Si x + y = 11 y x − y = 3, halle el valor de x² − y².',
    options: [
      { letter: 'A', text: '14' },
      { letter: 'B', text: '22' },
      { letter: 'C', text: '33' },
      { letter: 'D', text: '44' },
      { letter: 'E', text: '55' },
    ],
    correctAnswer: 'C',
    explanation:
      'Por diferencia de cuadrados: x² − y² = (x + y)(x − y) = 11 × 3 = 33.',
  },
  {
    id: 5,
    subject: 'Geometría',
    area: 'Matemática',
    prompt:
      'En un triángulo rectángulo, los catetos miden 6 cm y 8 cm. Determine el perímetro de dicho triángulo.',
    options: [
      { letter: 'A', text: '18 cm' },
      { letter: 'B', text: '20 cm' },
      { letter: 'C', text: '22 cm' },
      { letter: 'D', text: '24 cm' },
      { letter: 'E', text: '28 cm' },
    ],
    correctAnswer: 'D',
    explanation:
      'Por teorema de Pitágoras, la hipotenusa es √(6² + 8²) = √(36 + 64) = 10 cm. El perímetro es 6 + 8 + 10 = 24 cm.',
  },
  {
    id: 6,
    subject: 'Física',
    area: 'Ciencias',
    prompt:
      'Un estudiante se desplaza con rapidez constante de 1,5 m/s durante 40 segundos en línea recta. ¿Qué distancia recorre en ese intervalo?',
    options: [
      { letter: 'A', text: '45 m' },
      { letter: 'B', text: '50 m' },
      { letter: 'C', text: '60 m' },
      { letter: 'D', text: '75 m' },
      { letter: 'E', text: '80 m' },
    ],
    correctAnswer: 'C',
    explanation:
      'En movimiento rectilíneo uniforme (MRU), d = v × t = 1,5 × 40 = 60 m.',
  },
  {
    id: 7,
    subject: 'Química',
    area: 'Ciencias',
    prompt:
      'Respecto al átomo neutro, indique la proposición correcta sobre sus partículas fundamentales:',
    options: [
      { letter: 'A', text: 'El número de protones es mayor que el de electrones.' },
      { letter: 'B', text: 'Los neutrones poseen carga eléctrica negativa.' },
      { letter: 'C', text: 'El número de protones es igual al número de electrones.' },
      { letter: 'D', text: 'Todos los electrones se ubican dentro del núcleo atómico.' },
      { letter: 'E', text: 'El número atómico depende únicamente de los neutrones.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Un átomo eléctricamente neutro mantiene igual cantidad de cargas positivas (protones) y cargas negativas (electrones).',
  },
  {
    id: 8,
    subject: 'Biología',
    area: 'Ciencias',
    prompt:
      '¿Qué organela celular participa principalmente en la síntesis de ATP mediante la respiración celular aeróbica?',
    options: [
      { letter: 'A', text: 'Lisosoma' },
      { letter: 'B', text: 'Mitocondria' },
      { letter: 'C', text: 'Aparato de Golgi' },
      { letter: 'D', text: 'Ribosoma' },
      { letter: 'E', text: 'Vacuola central' },
    ],
    correctAnswer: 'B',
    explanation:
      'La mitocondria es la organela especializada en la fosforilación oxidativa y la mayor producción de ATP en células eucariotas.',
  },
  {
    id: 9,
    subject: 'Historia del Perú',
    area: 'Humanidades',
    prompt:
      'En la organización social y económica del Tahuantinsuyo, el trabajo recíproco y voluntario realizado entre miembros del ayllu en beneficio familiar se denominaba:',
    options: [
      { letter: 'A', text: 'Mita' },
      { letter: 'B', text: 'Minka' },
      { letter: 'C', text: 'Ayni' },
      { letter: 'D', text: 'Yanaconaje' },
      { letter: 'E', text: 'Encomienda' },
    ],
    correctAnswer: 'C',
    explanation:
      'El ayni consistía en la ayuda mutua interfamiliar basada en el principio «hoy por ti, mañana por mí», diferenciándose de la minka (obra comunal) y la mita (tributo laboral al Estado).',
  },
  {
    id: 10,
    subject: 'Lenguaje',
    area: 'Humanidades',
    prompt:
      'Identifique la alternativa que presenta uso correcto de la acentuación gráfica según las normas vigentes de la RAE:',
    options: [
      { letter: 'A', text: 'Examen de admision en Lima.' },
      { letter: 'B', text: 'La preparacion constante logra metas.' },
      { letter: 'C', text: 'El método científico exige análisis riguroso.' },
      { letter: 'D', text: 'Los jovenes estudiaron física y quimica.' },
      { letter: 'E', text: 'Resolvio cada practica con atencion.' },
    ],
    correctAnswer: 'C',
    explanation:
      'En la alternativa C todas las palabras esdrújulas y agudas llevan tilde correctamente: método, científico y análisis.',
  },
];

export const CLASSROOM_COURSES: ClassroomCourse[] = [
  {
    id: 'curso-rm',
    name: 'Habilidad Lógico-Matemática',
    area: 'Habilidades · Común a todas las áreas',
    unit: 'Unidad 01 · Razonamiento inductivo y porcentajes',
    teacherLabel: 'Docente asignado por coordinación',
    summary: 'Desarrollo de agilidad lógica, modelación de problemas tipo admisión y estrategias para optimizar tiempo.',
    sessions: [
      {
        id: 'rm-s1',
        week: 1,
        title: 'Planteo de ecuaciones en contextos DECO',
        purpose: 'Traducir enunciados extensos en relaciones algebraicas claras.',
        modality: 'Presencial SJL',
        hasRecording: true,
        materialTitle: 'Guía teórica — Planteo de ecuaciones (v1.0)',
      },
      {
        id: 'rm-s2',
        week: 2,
        title: 'Porcentajes, mezclas y modalidades semipresenciales',
        purpose: 'Resolver problemas de variación porcentual y lectura rápida de cuadros.',
        modality: 'Virtual',
        hasRecording: true,
        materialTitle: 'Boletín de práctica N.º 02 + banco de preguntas',
      },
    ],
  },
  {
    id: 'curso-rv',
    name: 'Habilidad Verbal',
    area: 'Habilidades · Común a todas las áreas',
    unit: 'Unidad 01 · Comprensión e inferencia textual',
    teacherLabel: 'Docente asignado por coordinación',
    summary: 'Estrategias de lectura crítica, jerarquía textual y descarte razonado de distractores.',
    sessions: [
      {
        id: 'rv-s1',
        week: 1,
        title: 'Idea principal, intención del autor y extrapolación',
        purpose: 'Reconocer la tesis central en textos argumentativos y científicos.',
        modality: 'Presencial SJL',
        hasRecording: true,
        materialTitle: 'Guía esquematizada — Lectura DECO',
      },
      {
        id: 'rv-s2',
        week: 2,
        title: 'Asesoría de textos continuos y discontinuos',
        purpose: 'Interpretar infografías combinadas con párrafos breves.',
        modality: 'Virtual',
        hasRecording: true,
        materialTitle: 'Banco de textos tipo admisión',
      },
    ],
  },
  {
    id: 'curso-algebra',
    name: 'Álgebra',
    area: 'Matemática · UNMSM y UNI-IEN',
    unit: 'Unidad 01 · Productos notables y polinomios',
    teacherLabel: 'Docente asignado por coordinación',
    summary: 'Manejo estructurado de identidades algebraicas, ecuaciones e inecuaciones aplicadas.',
    sessions: [
      {
        id: 'alg-s1',
        week: 1,
        title: 'Identidades notables y diferencia de cuadrados',
        purpose: 'Simplificar expresiones algebraicas con rapidez y rigor.',
        modality: 'Presencial SJL',
        hasRecording: false,
        materialTitle: 'Boletín de Álgebra — Semana 01',
      },
      {
        id: 'alg-s2',
        week: 2,
        title: 'Taller vespertino de problemas de examen',
        purpose: 'Resolver reactivos de nivel intermedio y avanzado paso a paso.',
        modality: 'Virtual',
        hasRecording: true,
        materialTitle: 'Solucionario comentado — Taller 01',
      },
    ],
  },
  {
    id: 'curso-fisica',
    name: 'Física',
    area: 'Ciencias · Áreas A, B, C y UNI-IEN',
    unit: 'Unidad 01 · Cinemática y leyes del movimiento',
    teacherLabel: 'Docente asignado por coordinación',
    summary: 'Análisis vectorial, gráficas de movimiento y principios de conservación en problemas reales.',
    sessions: [
      {
        id: 'fis-s1',
        week: 1,
        title: 'MRU y lectura de gráficas posición-tiempo',
        purpose: 'Vincular ecuaciones cinemáticas con interpretación geométrica.',
        modality: 'Presencial SJL',
        hasRecording: true,
        materialTitle: 'Guía visual de Cinemática',
      },
      {
        id: 'fis-s2',
        week: 2,
        title: 'Repaso guiado y resolución de dudas',
        purpose: 'Consolidar unidades SI y despeje algebraico en problemas tipo UNI/UNMSM.',
        modality: 'Virtual',
        hasRecording: true,
        materialTitle: 'Banco dirigido de Física — Unidad 01',
      },
    ],
  },
];

export const LIBRARY_RESOURCES: LibraryResource[] = [
  {
    id: 'lib-01',
    title: 'Guía Teórica Esquematizada: Habilidad Verbal DECO',
    course: 'Habilidad Verbal',
    cycle: 'San Marcos 2027–2028',
    topic: 'Comprensión lectora e inferencia',
    resourceType: 'Guía teórica',
    version: 'v1.0',
    updatedAt: 'Por confirmar fecha oficial',
    summary: 'Resumen visual de tipos de preguntas, jerarquía textual y errores frecuentes al descartar alternativas.',
    samplePoints: [
      'Identificación del tema central y la idea principal en párrafos expositivos.',
      'Diferencia entre deducción válida, paráfrasis y extrapolación.',
      'Lectura estratégica de gráficos y textos discontinuos en formato DECO.',
    ],
  },
  {
    id: 'lib-02',
    title: 'Boletín de Práctica: Álgebra y Productos Notables',
    course: 'Álgebra',
    cycle: 'UNMSM / UNI-IEN',
    topic: 'Identidades algebraicas',
    resourceType: 'Boletín',
    version: 'v1.0',
    updatedAt: 'Por confirmar fecha oficial',
    summary: 'Ejercicios escalonados de nivel básico, intermedio y tipo admisión con clave de verificación.',
    samplePoints: [
      'Binomio al cuadrado, diferencia de cuadrados y trinomio cuadrado perfecto.',
      'Identidades de Legendre y aplicaciones numéricas rápidas.',
      '15 reactivos de práctica con dificultad progresiva.',
    ],
  },
  {
    id: 'lib-03',
    title: 'Banco de Preguntas: Física — Cinemática Básica',
    course: 'Física',
    cycle: 'UNI-IEN / Áreas A-B-C',
    topic: 'MRU y gráficas de movimiento',
    resourceType: 'Banco de preguntas',
    version: 'v1.0',
    updatedAt: 'Por confirmar fecha oficial',
    summary: 'Selección de problemas contextualizados con gráficas posición-tiempo y conversión de unidades.',
    samplePoints: [
      'Cálculo de rapidez media, distancia recorrida y desplazamiento.',
      'Interpretación de pendientes en diagramas x–t.',
      'Ejercicios tipo encuentro y alcance entre móviles.',
    ],
  },
  {
    id: 'lib-04',
    title: 'Solucionario de Referencia: Simulacro DECO de Muestra',
    course: 'Simulacros DECO',
    cycle: 'Todos los ciclos',
    topic: 'Resolución comentada (10 reactivos)',
    resourceType: 'Solucionario PDF',
    version: 'v1.0',
    updatedAt: 'Muestra pública',
    summary: 'Explicación paso a paso de las preguntas de la muestra del portal (disponible tras enviar un intento en el aula).',
    samplePoints: [
      'Claves verificadas de Habilidades, Matemática, Ciencias y Humanidades.',
      'Justificación de cada alternativa correcta para refuerzo dirigido.',
      'Cartilla óptica OMR imprimible de referencia.',
    ],
  },
];

export const WEEKLY_SCHEDULE: ScheduleSlot[] = [
  {
    id: 'sch-1',
    day: 'Lunes',
    time: '7:55 a.m. – 1:30 p.m.',
    title: 'Turno mañana · Matemática y Habilidades',
    modality: 'Presencial SJL (70%)',
    detail: 'Sesiones teóricas y práctica dirigida en sede San Juan de Lurigancho.',
  },
  {
    id: 'sch-2',
    day: 'Lunes',
    time: 'Turno vespertino (por confirmar)',
    title: 'Refuerzo vespertino y consultas',
    modality: 'Virtual (30%)',
    detail: 'Resolución de dudas del boletín semanal y acceso a grabación.',
  },
  {
    id: 'sch-3',
    day: 'Martes',
    time: '7:55 a.m. – 1:30 p.m.',
    title: 'Turno mañana · Ciencias (Física / Química / Biología)',
    modality: 'Presencial SJL (70%)',
    detail: 'Desarrollo por áreas académicas según ciclo matriculado.',
  },
  {
    id: 'sch-4',
    day: 'Miércoles',
    time: '7:55 a.m. – 1:30 p.m.',
    title: 'Turno mañana · Letras y Humanidades',
    modality: 'Presencial SJL (70%)',
    detail: 'Lectura crítica, Historia, Lenguaje y práctica DECO.',
  },
  {
    id: 'sch-5',
    day: 'Miércoles',
    time: 'Turno vespertino (por confirmar)',
    title: 'Asesoría de Física y Álgebra',
    modality: 'Virtual (30%)',
    detail: 'Acompañamiento guiado para consolidar ejercicios de mayor dificultad.',
  },
  {
    id: 'sch-6',
    day: 'Jueves',
    time: '7:55 a.m. – 1:30 p.m.',
    title: 'Turno mañana · Talleres ABPD por área',
    modality: 'Presencial SJL (70%)',
    detail: 'Aprendizaje basado en problemas y destrezas con monitoreo docente.',
  },
  {
    id: 'sch-7',
    day: 'Viernes',
    time: '7:55 a.m. – 1:30 p.m.',
    title: 'Turno mañana · Práctica integrada y repaso',
    modality: 'Presencial SJL (70%)',
    detail: 'Cierre semanal de contenidos y revisión de temas pendientes.',
  },
  {
    id: 'sch-8',
    day: 'Sábado',
    time: 'Por confirmar por coordinación',
    title: 'Simulacro semanal tipo admisión DECO',
    modality: 'Presencial SJL (70%)',
    detail: 'Evaluación cronometrada con cartilla óptica OMR y publicación de resultados en el aula.',
  },
];

export const ADVISORY_SESSIONS: AdvisorySession[] = [
  {
    id: 'adv-1',
    subject: 'Álgebra y Aritmética',
    dayTime: 'Lunes · Horario vespertino por confirmar',
    mode: 'Virtual (Aula Virtual)',
    topic: 'Despeje de dudas del boletín semanal y planteo de problemas.',
    audience: 'UNMSM y UNI-IEN',
    status: 'Programación sujeta a confirmación',
  },
  {
    id: 'adv-2',
    subject: 'Física y Química',
    dayTime: 'Miércoles · Horario vespertino por confirmar',
    mode: 'Virtual (Aula Virtual)',
    topic: 'Gráficas de movimiento, unidades y ejercicios tipo admisión.',
    audience: 'Áreas A, B, C y UNI-IEN',
    status: 'Programación sujeta a confirmación',
  },
  {
    id: 'adv-3',
    subject: 'Habilidad Verbal y Letras',
    dayTime: 'Viernes · Horario vespertino por confirmar',
    mode: 'Virtual (Aula Virtual)',
    topic: 'Análisis de textos extensos, inferencias y técnicas de descarte.',
    audience: 'Todas las áreas',
    status: 'Programación sujeta a confirmación',
  },
  {
    id: 'adv-4',
    subject: 'Tutoría escolar y evaluación continua',
    dayTime: 'Agenda definida por coordinación',
    mode: 'Presencial / Virtual según cita',
    topic: 'Observaciones académicas, hábitos de estudio y seguimiento con apoderado autorizado.',
    audience: 'Sistema Colegio-Academia y Verano',
    status: 'Requiere vínculo autorizado',
  },
];

export const STATUS_LABELS = {
  nueva: 'Solicitud recibida',
  en_atencion: 'En atención',
  pendiente_pago: 'Pendiente de pago',
  matriculada: 'Matriculada',
  cerrada: 'Cerrada',
} as const;

export const INGRESANTES_MUESTRA: IngresanteRecord[] = [
  {
    id: 'ing-1',
    fullName: 'Gomez Camarena Abigail',
    career: 'Ingresante Cachimbo • Admisión 2027',
    university: 'UNMSM',
    achievement: 'San Marcos · Admisión 2027',
    photo: '/assets/ingresantes/ingresante1.jpg',
  },
  {
    id: 'ing-2',
    fullName: 'Mego Parra Astrid',
    career: 'Ingresante Cachimbo • Admisión 2027-I',
    university: 'UNMSM',
    achievement: 'San Marcos · Admisión 2027-I',
    photo: '/assets/ingresantes/ingresante2.jpg',
  },
  {
    id: 'ing-3',
    fullName: 'Janampa Fonseca Edu',
    career: 'Ingresante Cachimbo • Admisión 2025',
    university: 'UNFV',
    achievement: 'Villarreal · Admisión 2025',
    photo: '/assets/ingresantes/ingresante3.jpg',
  },
  {
    id: 'ing-4',
    fullName: 'Gómez Camarena Jhonatan',
    career: 'Microbiología y Parasitología',
    university: 'UNMSM',
    achievement: 'San Marcos · Admisión 2026-II',
    photo: '/assets/ingresantes/ingresante4.jpg',
  },
  {
    id: 'ing-5',
    fullName: 'Flores Ascéncios Kévin',
    career: 'Ingresante Cachimbo • Admisión 2026-II',
    university: 'UNMSM',
    achievement: 'San Marcos · Admisión 2026-II',
    photo: '/assets/ingresantes/ingresante5.jpg',
  },
  {
    id: 'ing-6',
    fullName: 'Chávez Ravichagua Merilyn',
    career: 'Ingresante Cachimbo • Admisión 2025-I',
    university: 'UNMSM',
    achievement: 'San Marcos · Admisión 2025-I',
    photo: '/assets/ingresantes/ingresante6.jpg',
  },
];
