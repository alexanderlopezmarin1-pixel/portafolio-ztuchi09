export type ProjectCategory = 'all' | 'exterior' | 'branding' | 'audiovisual' | 'ui' | 'flyers';
export type PaymentFilter = 'all' | 'ves' | 'usd';

export interface AcademicRecord {
  id: string;
  institution: string;
  degree: string;
  period: string;
  accent: 'blue' | 'purple' | 'red';
}

export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  period: string;
  highlights: string[];
  accent: 'blue' | 'purple' | 'red';
}

export interface SkillSpecialty {
  id: string;
  title: string;
  discipline: string;
  description: string;
  proficiency: number;
  accent: 'blue' | 'purple' | 'red';
}

export interface SoftwareTool {
  id: string;
  name: string;
  role: string;
  level: string;
  accent: 'blue' | 'purple' | 'red';
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  turnaround: string;
  formOption: string;
  accent: 'blue' | 'purple' | 'red';
}

export interface ProjectItem {
  id: number;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  title: string;
  summary: string;
  tools: string;
  badge: string;
  fullDescription: string;
  specs: string;
  year: string;
  accent: 'blue' | 'purple' | 'red';
  gallery?: { src: string; alt: string; caption: string }[];
  video?: { src: string; caption: string };
  externalUrl?: string;
  embedUrl?: string;
}

export interface PaymentMethod {
  id: string;
  type: Exclude<PaymentFilter, 'all'>;
  currencyLabel: string;
  title: string;
  subtitle: string;
  fields: { label: string; value: string }[];
  copyText: string;
  qrDetail: string;
  accent: 'blue' | 'purple' | 'red';
}

export const HERO_METRICS = [
  { value: '10+', label: 'Herramientas de diseño', detail: 'Adobe Suite · Figma · CapCut' },
  { value: '4', label: 'Experiencias clave', detail: '2022 – 2026 en producción' },
  { value: '100%', label: 'Plotter & Gran Formato', detail: 'Rótulos · Vinilos · Sublimación' },
  { value: '60 FPS', label: 'Motion & Video', detail: 'After Effects · Premiere' },
];

export const SOFT_SKILLS = [
  'Buena comunicación',
  'Pensamiento creativo',
  'Resolución de problemas',
  'Adaptabilidad',
  'Espíritu comercial',
  'Agilidad con los resultados',
];

export const LANGUAGES = [
  { language: 'Castellano', level: 'Nativo' },
  { language: 'Inglés', level: 'Nivel básico' },
];

export const ACADEMIC_HISTORY: AcademicRecord[] = [
  {
    id: 'unir',
    institution: 'U.N.I.R',
    degree: 'TSU Diseño Gráfico',
    period: '2024 – 2026',
    accent: 'blue',
  },
  {
    id: 'caracciolo',
    institution: 'U.E. "Caracciolo Parra León"',
    degree: 'Bachiller en Ciencias',
    period: '2018 – 2023',
    accent: 'purple',
  },
  {
    id: 'juan-bautista',
    institution: 'U.E. "Juan Bautista"',
    degree: 'Formación Básica',
    period: '2013 – 2018',
    accent: 'red',
  },
];

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    id: 'masterprints',
    role: '(Prácticas) Diseñador Gráfico',
    company: 'MasterPrints',
    period: 'Febrero – Abril 2026',
    highlights: [
      'Elaboración de diseños para rótulos, stickers y gigantografía.',
      'Manejo de plotter de corte e impresión.',
      'Elaboración de identidades visuales.',
    ],
    accent: 'purple',
  },
  {
    id: 'ept',
    role: 'Diseñador Gráfico',
    company: 'EPT Ciudad Ojeda',
    period: 'Agosto 2025',
    highlights: [
      'Elaboración de diseños para sublimación de franelas.',
      'Elaboración de diseños para pendones, vinilos y stickers.',
      'Manejo de plotter de impresión.',
    ],
    accent: 'blue',
  },
  {
    id: 'uniojeda-2023',
    role: 'Diseñador Gráfico',
    company: 'Universidad Alonso de Ojeda',
    period: 'Septiembre 2023',
    highlights: [
      'Elaboración de invitaciones digitales, banners, flyers y logos.',
      'Diseño y contenido visual para Instagram.',
      'Exhibiciones comerciales.',
    ],
    accent: 'red',
  },
  {
    id: 'uniojeda-2022',
    role: 'Diseñador Gráfico',
    company: 'Universidad Alonso de Ojeda',
    period: 'Noviembre 2022',
    highlights: [
      'Creación y diseño de invitaciones, banners, flyers y logos.',
      'Exhibiciones comerciales.',
    ],
    accent: 'blue',
  },
];

export const SKILL_SPECIALTIES: SkillSpecialty[] = [
  {
    id: 'graphic-design',
    title: 'Diseño Gráfico & Identidades',
    discipline: 'Illustrator · Photoshop · InDesign',
    description:
      'Creación de logotipos, identidades visuales, flyers, banners, invitaciones digitales y piezas para exhibiciones comerciales.',
    proficiency: 95,
    accent: 'blue',
  },
  {
    id: 'motion-video',
    title: 'Motion Graphics & Edición',
    discipline: 'After Effects · Premiere · CapCut',
    description:
      'Animación de piezas gráficas, edición audiovisual fluida, ritmo dinámico y contenido visual optimizado para redes.',
    proficiency: 90,
    accent: 'purple',
  },
  {
    id: 'plotter-format',
    title: 'Gran Formato & Plotter',
    discipline: 'Rótulos · Vinilos · Sublimación',
    description:
      'Diseño y salida técnica para gigantografía, pendones, stickers, sublimación de franelas y operación de plotter de corte e impresión.',
    proficiency: 94,
    accent: 'blue',
  },
  {
    id: 'drawing-ui',
    title: 'Dibujo, Vectorización & UI',
    discipline: 'Mano Alzada · Digital · Figma',
    description:
      'Bocetado a mano alzada, dibujo digital, vectorización precisa, retoque en Lightroom y prototipado de interfaces en Figma.',
    proficiency: 88,
    accent: 'red',
  },
];

export const SOFTWARE_TOOLS: SoftwareTool[] = [
  { id: 'photoshop', name: 'Adobe Photoshop', role: 'Composición, fotomontaje y retoque', level: 'Avanzado', accent: 'blue' },
  { id: 'illustrator', name: 'Adobe Illustrator', role: 'Identidades visuales y vectorización', level: 'Avanzado', accent: 'purple' },
  { id: 'indesign', name: 'Adobe InDesign', role: 'Maquetación editorial y flyers', level: 'Intermedio-Alto', accent: 'red' },
  { id: 'after-effects', name: 'Adobe After Effects', role: 'Motion graphics y tipografía cinética', level: 'Intermedio-Alto', accent: 'purple' },
  { id: 'premiere', name: 'Adobe Premiere', role: 'Edición audiovisual y montaje', level: 'Intermedio-Alto', accent: 'blue' },
  { id: 'lightroom', name: 'Adobe Lightroom', role: 'Gradación y tratamiento fotográfico', level: 'Intermedio', accent: 'blue' },
  { id: 'figma', name: 'Figma', role: 'Diseño de interfaces y prototipos', level: 'Intermedio-Alto', accent: 'purple' },
  { id: 'capcut', name: 'CapCut', role: 'Reels dinámicos y formato vertical', level: 'Avanzado', accent: 'blue' },
  { id: 'drawing', name: 'Dibujo a Mano Alzada & Digital', role: 'Bocetado artístico y vectorización', level: 'Avanzado', accent: 'red' },
  { id: 'office', name: 'Paquete Office', role: 'Documentación y presentaciones', level: 'Funcional', accent: 'blue' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'branding',
    index: '01',
    title: 'Identidad Visual & Branding',
    subtitle: 'Logotipos, ilustración y vectorización',
    description:
      'Construcción de identidades visuales memorables desde el boceto a mano alzada hasta la vectorización final, adaptadas a exhibiciones comerciales y medios digitales.',
    deliverables: ['Logotipo vectorial maestro (.AI / .SVG / .PNG)', 'Paleta cromática y sistema tipográfico', 'Manual de aplicación comercial'],
    turnaround: '4 a 7 días hábiles',
    formOption: 'Identidad Visual & Branding',
    accent: 'blue',
  },
  {
    id: 'gran-formato',
    index: '02',
    title: 'Gran Formato, Rótulos & Sublimación',
    subtitle: 'Listo para plotter de corte e impresión',
    description:
      'Diseño técnico para gigantografía, pendones, rótulos, vinilos, stickers troquelados y franelas por sublimación con preparación exacta para taller.',
    deliverables: ['Artes finales para plotter de corte e impresión', 'Trazados de corte para stickers y vinilos', 'Separación de color para sublimación textil'],
    turnaround: '2 a 5 días hábiles',
    formOption: 'Gran Formato, Rótulos & Sublimación',
    accent: 'purple',
  },
  {
    id: 'motion',
    index: '03',
    title: 'Motion Graphics & Edición Audiovisual',
    subtitle: 'After Effects · Premiere · CapCut',
    description:
      'Animación de identidad en movimiento, videos promocionales, edición dinámica de reels y piezas comerciales con transiciones de alto impacto.',
    deliverables: ['Piezas en 1080×1920 (Reels) y 1920×1080', 'Motion graphics en After Effects', 'Corrección de color y ritmo audiovisual'],
    turnaround: '3 a 5 días hábiles',
    formOption: 'Motion Graphics & Edición Audiovisual',
    accent: 'red',
  },
  {
    id: 'social-ui',
    index: '04',
    title: 'Social Media, Editorial & UI en Figma',
    subtitle: 'Instagram, flyers, invitaciones y web',
    description:
      'Contenido visual estratégico para Instagram, banners, flyers, invitaciones digitales, piezas editoriales en InDesign y prototipos web en Figma.',
    deliverables: ['Grillas y carruseles para Instagram', 'Flyers, banners e invitaciones digitales', 'Wireframes y prototipos en Figma'],
    turnaround: '2 a 6 días hábiles',
    formOption: 'Social Media, Editorial & UI en Figma',
    accent: 'blue',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 0,
    category: 'exterior',
    categoryLabel: 'Gran Formato & Plotter',
    title: 'Rótulos, Stickers & Gigantografía — MasterPrints',
    summary:
      'Elaboración de diseños para vallas publicitarias, fachadas, moppis, gallardetes en poste, rótulos luminosos y gigantografía con operación de plotter.',
    tools: 'Illustrator · Photoshop · Plotter',
    badge: 'Gran Formato & Gigantografía · MasterPrints',
    fullDescription:
      'Desarrollo de piezas de gran formato, vallas viales y rotulación comercial durante prácticas en MasterPrints: valla publicitaria en vía Intercomunal, fachada corporativa completa, moppi exterior y serie de gallardetes en poste para MasterPrints, además de menú luminoso (Broaster Express Isabella), rótulo circular y fachada (Smart Soluciones), y directorio en acrílico y caja de luz (Especialidades Médicas Divino Niño).',
    specs: '11 Piezas · Valla Vial, Fachada, Moppi, Gallardetes, Rótulos Luminosos, Acrílico & Gigantografía',
    year: '2026',
    accent: 'purple',
    gallery: [
      {
        src: './assets/aistudio/valla_publicitaria_intercomunal____iklhkui_51cd0018.png',
        alt: 'Valla publicitaria de gran formato MasterPrints en vía Intercomunal',
        caption: 'Valla Publicitaria Vial · MasterPrints (Intercomunal)',
      },
      {
        src: './assets/aistudio/MOPPI_EN_FACHADA_5a99042d.png',
        alt: 'Diseño integral de fachada y moppi exterior para MasterPrints',
        caption: 'Fachada Corporativa & Moppi · MasterPrints',
      },
      {
        src: './assets/aistudio/MockUp_moppi_5ac47861.png',
        alt: 'Mockup de moppi publicitario exterior para MasterPrints',
        caption: 'Moppi Publicitario Exterior · MasterPrints',
      },
      {
        src: './assets/aistudio/gallaldete_do_d34bded0.png',
        alt: 'Gallardete publicitario en poste para MasterPrints - Estás cerca',
        caption: 'Gallardete en Poste ("Estás cerca") · MasterPrints',
      },
      {
        src: './assets/aistudio/gallardete3_1518b62a.png',
        alt: 'Gallardete publicitario en poste para MasterPrints - Tu futuro empieza aquí',
        caption: 'Gallardete en Poste ("Tu futuro empieza aquí") · MasterPrints',
      },
      {
        src: './assets/aistudio/gallardetes_18ae34e5.png',
        alt: 'Gallardete publicitario de servicios en poste para MasterPrints',
        caption: 'Gallardete en Poste (Servicios) · MasterPrints',
      },
      {
        src: './assets/aistudio/photo_2026-04-28_20-51-56_fdb80025.jpg',
        alt: 'Rótulo circular luminoso Smart Soluciones Celulares a Crédito en taller',
        caption: 'Rótulo Circular Luminoso · Smart Soluciones',
      },
      {
        src: './assets/aistudio/photo_2026-04-04_22-30-54_715ce0b7.jpg',
        alt: 'Fachada comercial instalada con rótulos y vinilos para Smart Soluciones',
        caption: 'Fachada & Rotulación Exterior · Smart Soluciones',
      },
      {
        src: './assets/aistudio/photo_2026-04-28_20-51-57_a5222818.jpg',
        alt: 'Menú y pendón de gran formato Broaster Express Isabella en taller de impresión',
        caption: 'Menú & Gigantografía · Broaster Express Isabella',
      },
      {
        src: './assets/aistudio/photo_2026-08-09_16-33-05_72d3a839.jpg',
        alt: 'Directorio médico en acrílico y vinilo para Especialidades Médicas Divino Niño',
        caption: 'Directorio en Acrílico · Especialidades Médicas Divino Niño',
      },
      {
        src: './assets/aistudio/photo_2026-08-09_16-33-07_01cf1fad.jpg',
        alt: 'Rótulo exterior tipo caja de luz en poste para Especialidades Médicas Divino Niño',
        caption: 'Rótulo Exterior en Poste · Especialidades Médicas Divino Niño',
      },
    ],
  },
  {
    id: 1,
    category: 'exterior',
    categoryLabel: 'Sublimación & Vinilos',
    title: 'Sublimación Textil, Pendones & Vinilos — EPT Ciudad Ojeda',
    summary:
      'Diseños para sublimación de franelas, pendones publicitarios, vinilos y stickers producidos mediante plotter de impresión.',
    tools: 'Illustrator · Photoshop · Sublimación',
    badge: 'Producción Comercial · EPT Ciudad Ojeda',
    fullDescription:
      'Creación de gráficas textiles para sublimación de franelas junto con piezas publicitarias en pendones, vinilos adhesivos y stickers, gestionando el flujo completo de diseño y salida en plotter de impresión.',
    specs: 'Soporte: Franelas sublimadas, Pendones, Vinilos & Stickers · Salida: Plotter de impresión',
    year: '2025',
    accent: 'blue',
  },
  {
    id: 2,
    category: 'branding',
    categoryLabel: 'Social Media & Branding',
    title: 'Contenido para Redes Sociales — Posts & Stories',
    summary:
      'Diseño estratégico de posts de feed, grillas y stories verticales para Instagram enfocados en identidad de marca y conversión comercial.',
    tools: 'Photoshop · Illustrator · Instagram',
    badge: 'Social Media · Banhada, Letizia & Dugle Brows',
    fullDescription:
      'Desarrollo de piezas visuales para Instagram orientadas al sector belleza y academias: diseño de posts promocionales para feed (Banhada Beauty Utah, Letizia Beauty School), composición de grilla y secuencias de Instagram Stories (Dugle Brows) con estética cohesiva orientada a reservas e inscripciones.',
    specs: 'Entregables: Posts de Feed (4:5 / 1:1), Stories (9:16), Campañas de Reservas & Grillas para Instagram',
    year: '2026',
    accent: 'red',
    gallery: [
      {
        src: './assets/aistudio/Neutral_Minimalista_Spa_Belleza_Post_de_Instagram__1__567a4488.png',
        alt: 'Post de Instagram Reserva Hoy para Banhada Beauty Utah',
        caption: 'Banhada Beauty Utah · Post de Instagram (Reservas)',
      },
      {
        src: './assets/aistudio/Post_de_Instagram_Turnos_Disponibles_Minimalista_Marr_n_Beige__1__8220bdec.png',
        alt: 'Post de Instagram Inscripciones Abiertas para Letizia Beauty School',
        caption: 'Letizia Beauty School · Post de Instagram (Inscripciones)',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_37_f063900a.png',
        alt: 'Presentación de posts de Instagram para Dugle Brows',
        caption: 'Dugle Brows · Posts de Instagram',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_39_304612b5.png',
        alt: 'Presentación de stories de Instagram para Dugle Brows',
        caption: 'Dugle Brows · Stories de Instagram',
      },
    ],
  },
  {
    id: 3,
    category: 'audiovisual',
    categoryLabel: 'Motion Graphics & Video',
    title: 'Motion Graphics, Reels & Invitaciones Animadas',
    summary:
      'Composición animada de identidades, invitaciones digitales en video vertical (15 años), tipografía cinética y montaje rítmico para campañas.',
    tools: 'After Effects · Premiere · CapCut',
    badge: 'Motion Graphics & Video · Invitación 15 Años',
    fullDescription:
      'Desarrollo de piezas audiovisuales con animación en Adobe After Effects, montaje narrativo en Premiere y edición dinámica para dispositivos móviles en CapCut, incluyendo invitaciones digitales animadas para eventos (15 Años — Mariangelys Toro) y contenido comercial vertical.',
    specs: 'Formato: 1080×1920 (9:16) & 1920×1080 (16:9) · 60 FPS · Video Invitation & Motion Graphics',
    year: '2026',
    accent: 'purple',
    video: {
      src: './assets/aistudio/Rosa_y_Blanco_Floral_Elegante_Invitaci_n_de_15_a_os_Video_para_Dispositivos_M_viles_661c6e76.mp4',
      caption: 'Invitación Animada 15 Años · Mariangelys Toro (Formato Móvil 9:16)',
    },
  },
  {
    id: 4,
    category: 'ui',
    categoryLabel: 'Ilustración & Dibujo a Mano Alzada',
    title: 'Dibujo a Mano Alzada, Encargos & Vectorización',
    summary:
      'Obras por encargo en grafito, carboncillo, marcadores y acrílico, integrando el trazo artístico tradicional con la ilustración digital y vectorización.',
    tools: 'Mano Alzada · Grafito & Acrílico · Illustrator',
    badge: 'Dibujo a Mano Alzada · Obras por Encargo',
    fullDescription:
      'Colección de dibujos a mano alzada realizados por encargo con técnicas tradicionales (grafito, carboncillo realista, marcadores profesionales y pintura acrílica), combinada con procesos de ilustración digital y vectorización precisa.',
    specs: 'Técnicas: Grafito y Carboncillo sobre papel · Marcadores & Acrílico · Encargos personalizados & Vectorización',
    year: '2026',
    accent: 'blue',
    gallery: [
      {
        src: './assets/aistudio/photo_9_2026-11-29_03-20-17_34981bc5.jpg',
        alt: 'Dibujo a mano alzada por encargo a grafito y carboncillo — Estudio realista del David',
        caption: 'Dibujo por Encargo · Grafito y Carboncillo (Estudio Realista)',
      },
      {
        src: './assets/aistudio/photo_6_2026-11-29_03-20-17_c41c413f.jpg',
        alt: 'Ilustración a mano alzada por encargo con marcadores y pintura acrílica',
        caption: 'Dibujo por Encargo · Marcadores y Acrílico (Ilustración Anime)',
      },
    ],
  },
  {
    id: 5,
    category: 'branding',
    categoryLabel: 'Social Media & Branding',
    title: 'Identidad Visual & Manual de Marca — Dugle Brows',
    summary:
      'Construcción de identidad visual, imagotipo, pilares estratégicos y paleta cromática para marca personal de belleza.',
    tools: 'Illustrator · InDesign · Branding',
    badge: 'Manual de Identidad · Dugle Brows',
    fullDescription:
      'Manual corporativo completo de 44 láminas para Dugle Brows, marca personal de belleza fundada por Dugleidys Montenegro. Abarca identidad conceptual (índice, introducción, historia, visión, misión, valores, personalidad, promesa y objetivos), construcción del imagotipo DB (estructura, planimetría, área de reserva, tamaños mínimos, variaciones, tipografías Bricktown & Lemon Milk y paleta cromática), normas de uso correcto e incorrecto y aplicaciones corporativas (papelería, sellos, firma digital, presentaciones, redes sociales, material POP, uniformes, flota y señalética).',
    specs: 'Manual completo ordenado: 44 láminas · Identidad Conceptual, Sistema Gráfico, Normativa de Uso & Aplicaciones Corporativas',
    year: '2026',
    accent: 'purple',
    gallery: [
      {
        src: './assets/aistudio/Mesa_de_trabajo_1_988c38ed.png',
        alt: 'Portada del Manual Corporativo de Dugle Brows',
        caption: 'Portada · Manual Corporativo Dugle Brows',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_2_1a2a825d.png',
        alt: 'Índice del Manual Corporativo Dugle Brows',
        caption: 'Índice General del Manual',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_3_175166e7.png',
        alt: 'Introducción del Manual Corporativo Dugle Brows',
        caption: 'Introducción · Visión de Marca',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_4_a9ca5c4b.png',
        alt: 'Portadilla Sección 1: La Empresa',
        caption: 'Sección 01 · La Empresa',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_5_909ff071.png',
        alt: 'Pág. 01: ¿Quiénes Somos? — Dugle Brows',
        caption: 'Pág. 01 · ¿Quiénes Somos?',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_6_362ad283.png',
        alt: 'Pág. 02: Visión y Misión — Dugle Brows',
        caption: 'Pág. 02 · Visión y Misión',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_7_36233ebe.png',
        alt: 'Pág. 03: Valores de la Marca — Honestidad, Resiliencia y Amor Propio',
        caption: 'Pág. 03 · Valores de la Marca',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_8_8ef41174.png',
        alt: 'Pág. 04: Personalidad de la Marca',
        caption: 'Pág. 04 · Personalidad de la Marca',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_9_59d7ad91.png',
        alt: 'Pág. 05: Promesa de la Marca — Dugle Brows',
        caption: 'Pág. 05 · Promesa de la Marca',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_10_24624b90.png',
        alt: 'Pág. 06: Objetivos de la Empresa — Corto y Largo Plazo',
        caption: 'Pág. 06 · Objetivos de la Empresa',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_11_a65e3220.png',
        alt: 'Portadilla Sección 2: El Imagotipo',
        caption: 'Sección 02 · El Imagotipo',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_12_00660d34.png',
        alt: 'Pág. 08: Estructura del Imagotipo Dugle Brows',
        caption: 'Pág. 08 · El Imagotipo',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_13_5cf36b45.png',
        alt: 'Pág. 09: Construcción del Logo e Iniciales DB',
        caption: 'Pág. 09 · Construcción del Logo',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_14_f76ab5ea.png',
        alt: 'Pág. 10: Planimetría del Imagotipo Dugle Brows',
        caption: 'Pág. 10 · Planimetría',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_15_0b26cc57.png',
        alt: 'Pág. 11: Área de Reserva del Imagotipo',
        caption: 'Pág. 11 · Área de Reserva',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_16_58bf864e.png',
        alt: 'Pág. 12: Tamaños Mínimos de Reducción',
        caption: 'Pág. 12 · Tamaños Mínimos de Reducción',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_17_932c1313.png',
        alt: 'Pág. 13: Variaciones de la Marca',
        caption: 'Pág. 13 · Variaciones de la Marca',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_18_717033c7.png',
        alt: 'Pág. 14: Tipografía Corporativa Bricktown y Lemon Milk',
        caption: 'Pág. 14 · Tipografía Corporativa',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_19_53811228.png',
        alt: 'Pág. 15: Paleta de Colores Corporativos',
        caption: 'Pág. 15 · Paleta de Colores',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_20_fd810222.png',
        alt: 'Pág. 16: Versiones en Blanco y Negro',
        caption: 'Pág. 16 · Blanco y Negro',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_21_254d087c.png',
        alt: 'Portadilla Sección 3: Usos Correctos',
        caption: 'Sección 03 · Usos Correctos',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_22_c67284a2.png',
        alt: 'Pág. 17: Variación de Tonalidad y Degradados',
        caption: 'Pág. 17 · Variación de Tonalidad y Degradados',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_23_ae4ec313.png',
        alt: 'Pág. 18: Escala de Grises y Alto Contraste',
        caption: 'Pág. 18 · Escala de Grises y Alto Contraste',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_24_57bc1194.png',
        alt: 'Pág. 19: Contraste de Colores Corporativos',
        caption: 'Pág. 19 · Contraste de Colores Corporativos',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_25_31b20c44.png',
        alt: 'Pág. 20: Comportamientos del Logotipo',
        caption: 'Pág. 20 · Comportamientos de Logo',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_26_99efea70.png',
        alt: 'Pág. 21: Aplicación del Logotipo sobre Fondos Fotográficos',
        caption: 'Pág. 21 · Aplicación sobre Fondos',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_27_362edf8a.png',
        alt: 'Pág. 22: Patrón de Marca Corporativo',
        caption: 'Pág. 22 · Patrón de Marca',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_28_004e6752.png',
        alt: 'Portadilla Sección 4: Usos Incorrectos',
        caption: 'Sección 04 · Usos Incorrectos',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_29_3336758a.png',
        alt: 'Pág. 23: Aplicación del Logotipo de Forma Incorrecta',
        caption: 'Pág. 23 · Usos Incorrectos del Logo',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_30_19d52f98.png',
        alt: 'Pág. 24: Aplicación Incorrecta sobre Fotografías',
        caption: 'Pág. 24 · Uso Incorrecto sobre Fondos (Foto)',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_31_e8a0b8e4.png',
        alt: 'Pág. 25: Aplicación Incorrecta sobre Fondos de Color',
        caption: 'Pág. 25 · Uso Incorrecto sobre Fondos (Color)',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_32_6844d2b1.png',
        alt: 'Portadilla Sección 5: Aplicaciones Corporativas',
        caption: 'Sección 05 · Aplicaciones Corporativas',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_33_fd01fc33.png',
        alt: 'Pág. 26: Papelería Corporativa Dugle Brows',
        caption: 'Pág. 26 · Papelería Corporativa',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_34_f1599d1e.png',
        alt: 'Pág. 27: Sello Corporativo sobre Papel',
        caption: 'Pág. 27 · Sello Corporativo',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_35_0c737da4.png',
        alt: 'Pág. 28: Firma de Correo Electrónico',
        caption: 'Pág. 28 · Firma de Correo Electrónico',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_36_5d430201.png',
        alt: 'Pág. 29: Plantilla de Presentación Corporativa',
        caption: 'Pág. 29 · Plantilla de Presentación',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_37_f063900a.png',
        alt: 'Pág. 30: Post de Instagram — Dugle Brows',
        caption: 'Pág. 30 · Post de Instagram',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_38_a7f771d2.png',
        alt: 'Pág. 31: Destacadas de Instagram — Dugle Brows',
        caption: 'Pág. 31 · Destacadas de Instagram',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_39_304612b5.png',
        alt: 'Pág. 32: Stories de Instagram — Dugle Brows',
        caption: 'Pág. 32 · Stories de Instagram',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_40_d2d1c443.png',
        alt: 'Pág. 33: Material POP — Dugle Brows',
        caption: 'Pág. 33 · Material POP',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_41_9d078834.png',
        alt: 'Pág. 34: Uniforme Corporativo',
        caption: 'Pág. 34 · Uniforme',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_42_4f682c9b.png',
        alt: 'Pág. 35: Flota Vehicular Dugle Brows',
        caption: 'Pág. 35 · Flota Vehicular',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_43_394f0aad.png',
        alt: 'Pág. 36: Señalética de Baño',
        caption: 'Pág. 36 · Señalética de Baño',
      },
      {
        src: './assets/aistudio/Mesa_de_trabajo_44_0141b3ec.png',
        alt: 'Pág. 37: Señalética de Bienvenida',
        caption: 'Pág. 37 · Señalética de Bienvenida',
      },
    ],
  },
  {
    id: 6,
    category: 'branding',
    categoryLabel: 'Branding & Exhibición',
    title: 'Expo Marketing XXXIX & XL — Uniojeda',
    summary:
      'Diseño de invitaciones digitales, flyers, credenciales y piezas promocionales para las ediciones XXXIX y XL de Expo Marketing en Uniojeda.',
    tools: 'Illustrator · Photoshop · InDesign',
    badge: 'Exhibiciones Comerciales · Uniojeda',
    fullDescription:
      'Desarrollo de línea gráfica e invitaciones digitales para las ediciones XXXIX ("La Copa de los Sueños", noviembre 2022) y XL ("Marketing Experiencial", julio 2023) de Expo Marketing en la Universidad Alonso de Ojeda, incluyendo flyers promocionales, credenciales personalizadas e invitaciones oficiales.',
    specs: 'Ediciones: Expomarketing XXXIX (2022) & XL (2023) · Invitaciones Digitales, Flyers, Credenciales & Exhibición',
    year: '2022 – 2023',
    accent: 'blue',
    gallery: [
      {
        src: './assets/aistudio/invitacion_a_la_expo_40_orii__Recovered__-_copia__2_-03__2__ee369289.png',
        alt: 'Invitación oficial XL Expomarketing — Marketing Experiencial en Uniojeda',
        caption: 'XL Expomarketing (2023) · Invitación General',
      },
      {
        src: './assets/aistudio/Abg._Hitalo_Jimenez_Gil-01_c7a3e7db.png',
        alt: 'Invitación personalizada XL Expomarketing para Abg. Hitalo Jiménez Gil',
        caption: 'XL Expomarketing (2023) · Invitación Personalizada',
      },
      {
        src: './assets/aistudio/20231016_221855_7b4e6d37.jpg',
        alt: 'Flyer Antesala a la Expomarketing XXXIX — Grupo F',
        caption: 'Expomarketing XXXIX (2022) · Flyer Antesala Grupo F',
      },
      {
        src: './assets/aistudio/20231016_221921_26a45c60.jpg',
        alt: 'Credencial Expomarketing XXXIX — La Copa de los Sueños (Oriana López)',
        caption: 'Expomarketing XXXIX (2022) · Credencial Grupo F',
      },
      {
        src: './assets/aistudio/20231016_221929_ccd1df0a.jpg',
        alt: 'Pieza gráfica El Octágono del Éxito se Acerca — Expomarketing XXXIX',
        caption: 'Expomarketing XXXIX (2022) · Pieza Temática',
      },
    ],
  },
  {
    id: 7,
    category: 'branding',
    categoryLabel: 'Social Media & Branding',
    title: 'Manual Básico de Identidad Corporativa — NOTA',
    summary:
      'Diseño de marca y manual básico de identidad corporativa para NOTA, taller artesanal de instrumentos musicales para artistas exigentes.',
    tools: 'Illustrator · InDesign · Branding',
    badge: 'Manual de Marca · NOTA Instrumentos',
    fullDescription:
      'Desarrollo integral del Manual Básico de Identidad Corporativa para NOTA, marca dedicada a la fabricación artesanal de instrumentos musicales. Incluye historia y posicionamiento de marca, versiones del imagotipo (estándar, negativo, blanco y negro), construcción tipográfica con Lemon Milk, proporciones mínimas y máximas, área de reserva, paleta cromática oficial (Pantone 484 C, 171 C y 532 C), variantes y mockups de aplicación en papelería, empaques y vestimenta.',
    specs: 'Manual completo: 19 láminas · Logotipo Musical, Sistema Tipográfico Lemon Milk, Retícula 3X, Paleta Pantone & Mockups',
    year: '2024',
    accent: 'red',
    gallery: [
      {
        src: './assets/aistudio/nota/page_01.png',
        alt: 'Portada del Manual Básico de Identidad Corporativa NOTA',
        caption: 'Pág. 01 · Portada Manual de Identidad NOTA',
      },
      {
        src: './assets/aistudio/nota/page_02.png',
        alt: 'Portadilla corporativa del imagotipo NOTA sobre fondo carmesí',
        caption: 'Pág. 02 · Portadilla de Marca',
      },
      {
        src: './assets/aistudio/nota/page_03.png',
        alt: 'Índice general del Manual Básico de Identidad Corporativa NOTA',
        caption: 'Pág. 03 · Índice General',
      },
      {
        src: './assets/aistudio/nota/page_04.png',
        alt: 'Sección 1: Acerca de NOTA — Fabricación artesanal de instrumentos',
        caption: 'Pág. 04 · Acerca de la Marca',
      },
      {
        src: './assets/aistudio/nota/page_05.png',
        alt: 'Sección 2: Versión Estándar del logotipo NOTA sobre fondo blanco',
        caption: 'Pág. 05 · Versión Estándar del Logotipo',
      },
      {
        src: './assets/aistudio/nota/page_06.png',
        alt: 'Sección 3: Versión Negativo del logotipo sobre fondo gris oscuro',
        caption: 'Pág. 06 · Versión Negativo',
      },
      {
        src: './assets/aistudio/nota/page_07.png',
        alt: 'Sección 4: Versión en Blanco y Negro sobre fondo blanco',
        caption: 'Pág. 07 · Versión B/N',
      },
      {
        src: './assets/aistudio/nota/page_08.png',
        alt: 'Sección 5: Versión en Blanco y Negro Negativo sobre fondo oscuro',
        caption: 'Pág. 08 · Versión B/N Negativo',
      },
      {
        src: './assets/aistudio/nota/page_09.png',
        alt: 'Sección 6: Construcción tipográfica con Lemon Milk Bold',
        caption: 'Pág. 09 · Construcción Tipográfica',
      },
      {
        src: './assets/aistudio/nota/page_10.png',
        alt: 'Sección 7: Tipografía complementaria Lemon Milk Light, Regular e Italic',
        caption: 'Pág. 10 · Tipografía Complementaria',
      },
      {
        src: './assets/aistudio/nota/page_11.png',
        alt: 'Sección 8: Familia tipográfica Lemon Milk Medium y Bold',
        caption: 'Pág. 11 · Familia Tipográfica',
      },
      {
        src: './assets/aistudio/nota/page_12.png',
        alt: 'Sección 9: Proporciones — Tamaño mínimo y tamaño máximo',
        caption: 'Pág. 12 · Proporciones (Mínimo y Máximo)',
      },
      {
        src: './assets/aistudio/nota/page_13.png',
        alt: 'Sección 10: Área de reserva en retícula 3X',
        caption: 'Pág. 13 · Área de Reserva (3X)',
      },
      {
        src: './assets/aistudio/nota/page_14.png',
        alt: 'Sección 11: Paleta de colores oficiales Pantone 484 C, 171 C y 532 C',
        caption: 'Pág. 14 · Paleta de Colores (RGB, CMYK & Pantone)',
      },
      {
        src: './assets/aistudio/nota/page_15.png',
        alt: 'Sección 12: Variantes cromáticas del logotipo NOTA',
        caption: 'Pág. 15 · Variantes Cromáticas',
      },
      {
        src: './assets/aistudio/nota/page_16.png',
        alt: 'Sección 13: Mockup de tarjetas de presentación corporativas NOTA',
        caption: 'Pág. 16 · Mockup Tarjetas Corporativas',
      },
      {
        src: './assets/aistudio/nota/page_17.png',
        alt: 'Sección 14: Mockup de caja y cinta de embalaje NOTA',
        caption: 'Pág. 17 · Mockup Packaging & Embalaje',
      },
      {
        src: './assets/aistudio/nota/page_18.png',
        alt: 'Sección 15: Mockup de franela corporativa NOTA',
        caption: 'Pág. 18 · Mockup Vestimenta Corporativa',
      },
      {
        src: './assets/aistudio/nota/page_19.png',
        alt: 'Contraportada del Manual Básico de Identidad Corporativa NOTA',
        caption: 'Pág. 19 · Cierre Corporativo NOTA',
      },
    ],
  },
  {
    id: 8,
    category: 'branding',
    categoryLabel: 'Social Media & Branding',
    title: 'Manual de Identidad Corporativa — Escuela de Diseño Gráfico UNIR',
    summary:
      'Construcción de identidad visual institucional, sistema tipográfico Open Sans, normativa cromática en azules y aplicaciones corporativas para UNIR.',
    tools: 'Illustrator · InDesign · Branding',
    badge: 'Manual de Marca · Escuela de Diseño UNIR',
    fullDescription:
      'Manual básico de identidad corporativa desarrollado para la Escuela de Diseño Gráfico de UNIR. Reúne la conceptualización institucional, versiones oficiales del logotipo (fondo azul marino, blanco, azul celeste, B/N y negativo), construcción con Open Sans, proporciones mínimas y estándar, área de reserva, paleta cromática oficial (Pantone 661 C, 273 C y 660 C), variantes y mockups en papelería, stickers y pendones exteriores.',
    specs: 'Manual completo: 21 láminas · Isotipo Plumilla, Familia Open Sans, Retícula 2x×3x, Paleta Pantone Azules & Mockups',
    year: '2024',
    accent: 'blue',
    gallery: [
      {
        src: './assets/aistudio/escuela-dg/page_01.png',
        alt: 'Portada del Manual Básico de Identidad Corporativa — Escuela de Diseño Gráfico UNIR',
        caption: 'Pág. 01 · Portada Manual de Identidad',
      },
      {
        src: './assets/aistudio/escuela-dg/page_02.png',
        alt: 'Portadilla institucional sobre fondo azul marino — Escuela de Diseño Gráfico',
        caption: 'Pág. 02 · Portadilla Institucional',
      },
      {
        src: './assets/aistudio/escuela-dg/page_03.png',
        alt: 'Acerca de la Escuela de Diseño Gráfico de UNIR',
        caption: 'Pág. 03 · Acerca de la Escuela de Diseño',
      },
      {
        src: './assets/aistudio/escuela-dg/page_04.png',
        alt: 'Índice general del Manual Básico de Identidad Corporativa',
        caption: 'Pág. 04 · Índice General',
      },
      {
        src: './assets/aistudio/escuela-dg/page_05.png',
        alt: 'Versión estándar del logotipo sobre fondo azul marino',
        caption: 'Pág. 05 · Versión Estándar (Azul Marino)',
      },
      {
        src: './assets/aistudio/escuela-dg/page_06.png',
        alt: 'Versión estándar del logotipo sobre fondo blanco',
        caption: 'Pág. 06 · Versión Estándar (Fondo Blanco)',
      },
      {
        src: './assets/aistudio/escuela-dg/page_07.png',
        alt: 'Versión estándar del logotipo sobre fondo azul celeste',
        caption: 'Pág. 07 · Versión Estándar (Azul Celeste)',
      },
      {
        src: './assets/aistudio/escuela-dg/page_08.png',
        alt: 'Versión en Blanco y Negro sobre fondo blanco',
        caption: 'Pág. 08 · Versión Blanco y Negro',
      },
      {
        src: './assets/aistudio/escuela-dg/page_09.png',
        alt: 'Versión en Blanco y Negro Negativo sobre fondo oscuro',
        caption: 'Pág. 09 · Versión B/N Negativo',
      },
      {
        src: './assets/aistudio/escuela-dg/page_10.png',
        alt: 'Construcción tipográfica con Open Sans Bold',
        caption: 'Pág. 10 · Construcción Tipográfica',
      },
      {
        src: './assets/aistudio/escuela-dg/page_11.png',
        alt: 'Tipografía principal Open Sans — alfabeto y numerales',
        caption: 'Pág. 11 · Tipografía Principal',
      },
      {
        src: './assets/aistudio/escuela-dg/page_12.png',
        alt: 'Familia tipográfica Open Sans Light, Regular y Semibold',
        caption: 'Pág. 12 · Familia Tipográfica (I)',
      },
      {
        src: './assets/aistudio/escuela-dg/page_13.png',
        alt: 'Familia tipográfica Open Sans Bold y Extrabold',
        caption: 'Pág. 13 · Familia Tipográfica (II)',
      },
      {
        src: './assets/aistudio/escuela-dg/page_14.png',
        alt: 'Proporciones: tamaño mínimo y tamaño estándar del logotipo',
        caption: 'Pág. 14 · Proporciones (Mínimo y Estándar)',
      },
      {
        src: './assets/aistudio/escuela-dg/page_15.png',
        alt: 'Área de reserva del logotipo en retícula 2x por 3x',
        caption: 'Pág. 15 · Área de Reserva',
      },
      {
        src: './assets/aistudio/escuela-dg/page_16.png',
        alt: 'Paleta de colores corporativos Pantone 661 C, 273 C y 660 C',
        caption: 'Pág. 16 · Paleta de Colores (RGB, CMYK & Pantone)',
      },
      {
        src: './assets/aistudio/escuela-dg/page_17.png',
        alt: 'Variantes cromáticas oficiales del isotipo y logotipo',
        caption: 'Pág. 17 · Variantes Cromáticas',
      },
      {
        src: './assets/aistudio/escuela-dg/page_18.png',
        alt: 'Mockup de tarjetas de presentación corporativas Escuela de Diseño Gráfico UNIR',
        caption: 'Pág. 18 · Mockup Tarjetas Corporativas',
      },
      {
        src: './assets/aistudio/escuela-dg/page_19.png',
        alt: 'Mockup de stickers institucionales aplicados en laptop',
        caption: 'Pág. 19 · Mockup Stickers & Laptop',
      },
      {
        src: './assets/aistudio/escuela-dg/page_20.png',
        alt: 'Mockup de pendones y banderolas exteriores',
        caption: 'Pág. 20 · Mockup Pendones Exteriores',
      },
      {
        src: './assets/aistudio/escuela-dg/page_21.png',
        alt: 'Contraportada oficial del Manual de Identidad Escuela de Diseño Gráfico UNIR',
        caption: 'Pág. 21 · Cierre Institucional UNIR',
      },
    ],
  },
  {
    id: 9,
    category: 'ui',
    categoryLabel: 'Ilustración & UI en Figma',
    title: 'Prototipo Interactivo UI — Proyecto Valeria',
    summary:
      'Diseño de interfaz de usuario y prototipo interactivo navegable en Figma con arquitectura visual, jerarquía limpia y flujo de pantallas conectado.',
    tools: 'Figma · UI Design · Prototipado',
    badge: 'Prototipo UI · Figma Interactivo',
    fullDescription:
      'Diseño de interfaz de usuario y prototipado interactivo para el Proyecto Valeria desarrollado en Figma. Presenta una estructura visual clara, componentes consistentes y navegación interactiva entre vistas lista para pruebas de experiencia de usuario y desarrollo frontend.',
    specs: 'Plataforma: Figma Prototype · Navegación Interactiva & Arquitectura UI · Vista embebida + Enlace directo',
    year: '2026',
    accent: 'purple',
    externalUrl:
      'https://www.figma.com/proto/0vKp4DbPljkyFzO6MqCC9L/valeria?t=IYyTAT8vOHpQ9dRt-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&node-id=1-288&starting-point-node-id=1%3A288',
    embedUrl:
      'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2F0vKp4DbPljkyFzO6MqCC9L%2Fvaleria%3Ft%3DIYyTAT8vOHpQ9dRt-0%26scaling%3Dmin-zoom%26content-scaling%3Dfixed%26page-id%3D0%253A1%26node-id%3D1-288%26starting-point-node-id%3D1%253A288',
  },
  {
    id: 10,
    category: 'ui',
    categoryLabel: 'Ilustración Digital & Vectorizada',
    title: 'Ilustración Digital & Vectorizada — Retratos & Cartoon',
    summary:
      'Retratos ilustrados para portadas musicales y piezas vectoriales estilo cartoon y flat con trazado limpio y sombreado cel-shading.',
    tools: 'Illustrator · Photoshop · Ilustración Digital',
    badge: 'Ilustración Digital & Vectorial',
    fullDescription:
      'Desarrollo de piezas de ilustración digital y vectorizada: retrato grupal ilustrado para portada musical ("VETE" — Anye Flow, Yodrack & Jormusic) junto con ilustraciones vectoriales estilo cartoon y flat en Adobe Illustrator.',
    specs: 'Software: Adobe Illustrator & Photoshop · Retrato Vectorial, Cover Art & Sombreado Cel-Shading',
    year: '2026',
    accent: 'blue',
    gallery: [
      {
        src: './assets/aistudio/photo_21_2026-11-29_03-20-17_899f5a12.jpg',
        alt: 'Ilustración digital de retrato grupal y portada musical VETE — Anye Flow, Yodrack y Jormusic',
        caption: 'Ilustración Digital & Cover Art · "VETE" (Anye Flow · Yodrack · Jormusic)',
      },
      {
        src: './assets/aistudio/photo_14_2026-11-29_03-20-17_f1efaf8e.jpg',
        alt: 'Ilustración vectorizada de casa piña sobre fondo azul con sombreado cel-shading',
        caption: 'Ilustración Vectorial · Casa Piña (Estilo Cartoon)',
      },
      {
        src: './assets/aistudio/photo_11_2026-11-29_03-20-17_995e40fa.jpg',
        alt: 'Ilustración vectorizada de caja de papas fritas sobre fondo naranja',
        caption: 'Ilustración Vectorial · Papas Fritas (Estilo Flat)',
      },
    ],
  },
  {
    id: 11,
    category: 'flyers',
    categoryLabel: 'Flyers Publicitarios',
    title: 'Flyers Publicitarios, Eventos & Academias',
    summary:
      'Diseño de flyers comerciales, institucionales y deportivos optimizados para difusión digital en redes y mensajería.',
    tools: 'Photoshop · Illustrator · InDesign',
    badge: 'Flyers · Campañas & Eventos',
    fullDescription:
      'Colección de flyers publicitarios, piezas promocionales e infografías diseñadas para marcas comerciales, estudios creativos, academias deportivas e instituciones: Raccoon Studio, Infografía musical WOS, Retratos y Dibujos por encargo, Expoferia Productiva UBV (Ciudad Bolívar), Dojo Kaizen Kan (Shito-Ryu Karate-Do) y servicios migratorios (Giselle Medina).',
    specs: '7 Piezas · Formatos 4:5, 9:16 & Infografía · Jerarquía Tipográfica, Fotomontaje & Alto Contraste',
    year: '2025 – 2026',
    accent: 'red',
    gallery: [
      {
        src: './assets/aistudio/Post_de_instagram_dise_o_web_UX_UI_violeta_y_negro__1__0e7393b3.png',
        alt: 'Flyer promocional Raccoon Studio — Servicios de diseño gráfico',
        caption: 'Flyer Promocional · Raccoon Studio (@stui_13)',
      },
      {
        src: './assets/aistudio/WOSITO_Mesa_de_trabajo_1_6d77ae22.png',
        alt: 'Flyer e infografía musical WOS — Origen y Escena Musical',
        caption: 'Flyer Infográfico · WOS (Origen & Discografía)',
      },
      {
        src: './assets/aistudio/Historia_de_Instagram_Marketing_Moderno_Blanco_afe365fc.png',
        alt: 'Flyer vertical Retratos y Dibujos por encargo',
        caption: 'Flyer Vertical · Retratos y Dibujos por Encargo',
      },
      {
        src: './assets/aistudio/photo_7_2026-11-29_03-20-17_5c326e0d.jpg',
        alt: 'Flyer Expoferia Productiva UBV — Ciudad Bolívar',
        caption: 'Flyer Institucional · Expoferia Productiva UBV (2025)',
      },
      {
        src: './assets/aistudio/photo_20_2026-11-29_03-20-17_71a1fd1f.jpg',
        alt: 'Flyer Dojo Kaizen Kan — Shito-Ryu Karate-Do Clases Grupales',
        caption: 'Flyer Deportivo · Dojo Kaizen Kan (Clases Grupales)',
      },
      {
        src: './assets/aistudio/photo_23_2026-11-29_03-20-17_03ab564f.jpg',
        alt: 'Flyer Dojo Kaizen Kan — Primera Semana Gratis Club Altamira',
        caption: 'Flyer Promocional · Dojo Kaizen Kan (Primera Semana Gratis)',
      },
      {
        src: './assets/aistudio/photo_18_2026-11-29_03-20-17_cde31456.jpg',
        alt: 'Flyer de Servicios Migratorios — Giselle Medina',
        caption: 'Flyer Comercial · Servicios Migratorios Giselle Medina',
      },
    ],
  },
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'pago-movil',
    type: 'ves',
    currencyLabel: 'VES',
    title: 'Pago Móvil (Venezuela)',
    subtitle: 'Acreditación inmediata',
    fields: [
      { label: 'Banco', value: 'Banco de Venezuela (0102)' },
      { label: 'Teléfono', value: '0412-319-3255' },
      { label: 'Titular', value: 'Alexander López' },
    ],
    copyText: 'Pago Móvil - Banco de Venezuela (0102) | Tel: 0412-319-3255 | Titular: Alexander López',
    qrDetail: 'Banco de Venezuela (0102) · Teléfono: 0412-319-3255 · Titular: Alexander López',
    accent: 'blue',
  },
  {
    id: 'transferencia',
    type: 'ves',
    currencyLabel: 'VES',
    title: 'Transferencia Bancaria',
    subtitle: 'Cuenta corriente nacional',
    fields: [
      { label: 'Titular', value: 'Alexander López' },
      { label: 'Banco', value: 'Banco de Venezuela / Banesco' },
      { label: 'Teléfono', value: '+58 412-3193255' },
    ],
    copyText: 'Titular: Alexander López | Teléfono de contacto: +58 412-3193255 | Solicitar Nro. de cuenta',
    qrDetail: 'Titular: Alexander López · Solicitar número de cuenta vía WhatsApp (+58 412-3193255)',
    accent: 'blue',
  },
  {
    id: 'binance',
    type: 'usd',
    currencyLabel: 'USDT',
    title: 'Binance Pay (USDT)',
    subtitle: 'Sin comisión · BEP20 / TRC20',
    fields: [
      { label: 'Correo', value: 'alexanderlopezmarin1@gmail.com' },
      { label: 'Red On-Chain', value: 'BNB Smart Chain (BEP20)' },
      { label: 'Alias', value: 'AlexanderLopez_Design' },
    ],
    copyText: 'Binance Pay: alexanderlopezmarin1@gmail.com | Moneda: USDT (Red BEP20 / TRC20)',
    qrDetail: 'Binance Pay: alexanderlopezmarin1@gmail.com · Red recomendada: BEP20 / TRC20',
    accent: 'purple',
  },
  {
    id: 'zinli',
    type: 'usd',
    currencyLabel: 'USD',
    title: 'Zinli Wallet',
    subtitle: 'Transferencia instantánea',
    fields: [
      { label: 'Correo Zinli', value: 'alexanderlopezmarin1@gmail.com' },
      { label: 'Titular', value: 'Alexander López' },
      { label: 'Comisión', value: '0% entre usuarios Zinli' },
    ],
    copyText: 'Zinli: alexanderlopezmarin1@gmail.com | Titular: Alexander López',
    qrDetail: 'Correo Zinli: alexanderlopezmarin1@gmail.com · Titular: Alexander López',
    accent: 'purple',
  },
  {
    id: 'paypal',
    type: 'usd',
    currencyLabel: 'USD',
    title: 'PayPal Internacional',
    subtitle: 'Pagos globales',
    fields: [
      { label: 'Titular', value: 'Alexander López' },
      { label: 'Correo', value: 'alexanderlopezmarin1@gmail.com' },
      { label: 'Condición', value: 'Sin dirección física' },
    ],
    copyText: 'PayPal: alexanderlopezmarin1@gmail.com (Alexander López)',
    qrDetail: 'Correo PayPal: alexanderlopezmarin1@gmail.com · Enviar sin dirección de envío',
    accent: 'red',
  },
];
