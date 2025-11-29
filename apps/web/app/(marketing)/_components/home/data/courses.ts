import type { Course, Module } from "@/types/course"

const commonModules: Module[] = [
  {
    title: "Fundamentos",
    description: "Base conceitual da área, introdução e nivelamento.",
    lessons: [
      { title: "Introdução ao curso", duration: "30m" },
      { title: "Metodologia e avaliação", duration: "25m" },
      { title: "Ferramentas essenciais", duration: "45m" },
    ],
  },
  {
    title: "Prática Aplicada",
    description: "Aulas práticas, estudos de caso e projetos.",
    lessons: [
      { title: "Projeto 1", duration: "1h 30m" },
      { title: "Laboratório orientado", duration: "1h" },
      { title: "Revisão e feedback", duration: "40m" },
    ],
  },
  {
    title: "Carreira e Mercado",
    description: "Empregabilidade, portfólio e soft skills.",
    lessons: [
      { title: "Construindo seu portfólio", duration: "50m" },
      { title: "Simulação de entrevista", duration: "45m" },
      { title: "Plano de desenvolvimento", duration: "35m" },
    ],
  },
]

export const courses: Course[] = [
  {
    id: "crs_uuid_bcc",
    slug: "bacharelado-ciencia-computacao",
    title: "Bacharelado em Ciência da Computação",
    code: "BCC",
    level: "Graduação",
    modality: "Presencial",
    campus: "Belo Horizonte - Centro",
    summary: "Curso focado em desenvolvimento de software, algoritmos e sistemas computacionais.",
    description:
      "O curso de Bacharelado em Ciência da Computação forma profissionais capazes de desenvolver soluções tecnológicas inovadoras, com sólida base em programação, algoritmos, estruturas de dados e engenharia de software.",
    duration: "4 anos",
    durationHours: 3200,
    cover: "/farmacia-cover.png",
    tags: ["Tecnologia", "Programação", "Software", "Algoritmos"],
    seats: {
      total: 40,
      available: 15,
    },
    price: {
      full: 48000,
      installments: {
        count: 48,
        value: 1200,
      },
    },
    instructor: {
      name: "Prof. Dr. Ricardo Farias",
      bio: "Doutor em Ciência da Computação com 15 anos de experiência em desenvolvimento de software.",
      avatar: "/diverse-professor-lecturing.png",
    },
    requirements: [
      "Ensino médio completo",
      "Conhecimentos básicos de matemática",
      "Interesse em tecnologia e programação",
    ],
    objectives: [
      "Desenvolver software de qualidade",
      "Compreender algoritmos e estruturas de dados",
      "Aplicar metodologias de engenharia de software",
      "Trabalhar com bancos de dados e sistemas distribuídos",
    ],
    targetAudience: "Estudantes interessados em tecnologia, programação e desenvolvimento de sistemas.",
    certification: "Bacharelado em Ciência da Computação",
    startDate: "2025-02-01",
    schedule: "Segunda a sexta, 19h às 22h30",
    curriculum: [
      ...commonModules,
      {
        title: "Desenvolvimento Web",
        description: "Front-end, back-end e padrões modernos.",
        lessons: [
          { title: "HTML, CSS e Acessibilidade", duration: "1h" },
          { title: "React e padrões de estado", duration: "1h 20m" },
          { title: "APIs REST e autenticação", duration: "1h" },
        ],
      },
    ],
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-12-01T10:00:00Z",
    active: true,
  },
  {
    id: "crs_uuid_farm",
    slug: "farmacia",
    title: "Farmácia",
    code: "FARM",
    level: "Graduação",
    modality: "Presencial",
    campus: "Belo Horizonte - Saúde",
    summary: "Formação completa em ciências farmacêuticas e medicamentos.",
    description:
      "O curso de Farmácia forma profissionais capacitados para atuar em todas as áreas relacionadas aos medicamentos, desde a pesquisa e desenvolvimento até a dispensação e orientação farmacêutica.",
    duration: "5 anos",
    durationHours: 4000,
    cover: "/farmacia-cover.png",
    tags: ["Saúde", "Medicamentos", "Farmacologia", "Química"],
    seats: {
      total: 30,
      available: 8,
    },
    price: {
      full: 60000,
      installments: {
        count: 60,
        value: 1200,
      },
    },
    instructor: {
      name: "Prof. Dra. Ana Lúcia Santos",
      bio: "Doutora em Farmacologia com especialização em desenvolvimento de medicamentos.",
      avatar: "/professora.jpg",
    },
    requirements: ["Ensino médio completo", "Conhecimentos em química e biologia", "Interesse na área da saúde"],
    objectives: [
      "Compreender a farmacologia e farmacocinética",
      "Desenvolver e analisar medicamentos",
      "Orientar sobre uso correto de medicamentos",
      "Atuar em farmácias clínicas e hospitalares",
    ],
    targetAudience: "Estudantes interessados em saúde, medicamentos e cuidado farmacêutico.",
    certification: "Bacharelado em Farmácia",
    startDate: "2025-02-01",
    schedule: "Segunda a sexta, 19h às 22h30",
    curriculum: [
      ...commonModules,
      {
        title: "Farmacologia",
        description: "Estudo de fármacos, interações e segurança.",
        lessons: [
          { title: "Farmacocinética", duration: "1h" },
          { title: "Farmacodinâmica", duration: "50m" },
          { title: "Interações medicamentosas", duration: "45m" },
        ],
      },
    ],
    createdAt: "2024-02-20T14:30:00Z",
    updatedAt: "2024-12-01T10:00:00Z",
    active: true,
  },
  {
    id: "crs_uuid_enf",
    slug: "enfermagem",
    title: "Enfermagem",
    code: "ENF",
    level: "Graduação",
    modality: "Presencial",
    campus: "Belo Horizonte - Saúde",
    summary: "Curso de enfermagem com foco em cuidados de saúde e gestão hospitalar.",
    description:
      "O curso de Enfermagem forma profissionais capacitados para prestar cuidados de enfermagem em todos os níveis de atenção à saúde, com competência técnica, científica, ética e humanística.",
    duration: "5 anos",
    durationHours: 4000,
    cover: "/enfermagem-cover.png",
    tags: ["Saúde", "Cuidados", "Hospital", "Enfermagem"],
    seats: {
      total: 35,
      available: 12,
    },
    price: {
      full: 55000,
      installments: {
        count: 60,
        value: 1100,
      },
    },
    instructor: {
      name: "Prof. Dra. Maria José Silva",
      bio: "Doutora em Enfermagem com 20 anos de experiência em cuidados intensivos.",
      avatar: "/enfermeira.jpg",
    },
    requirements: ["Ensino médio completo", "Interesse em cuidados de saúde", "Disponibilidade para estágios práticos"],
    objectives: [
      "Prestar cuidados de enfermagem qualificados",
      "Gerenciar equipes de enfermagem",
      "Desenvolver planos de cuidados individualizados",
      "Atuar em promoção e prevenção da saúde",
    ],
    targetAudience: "Estudantes interessados em cuidados de saúde e bem-estar humano.",
    certification: "Bacharelado em Enfermagem",
    startDate: "2025-02-01",
    schedule: "Segunda a sexta, 19h às 22h30",
    curriculum: [
      ...commonModules,
      {
        title: "Práticas de Enfermagem",
        description: "Técnicas, protocolos e biossegurança.",
        lessons: [
          { title: "Cuidados básicos", duration: "1h" },
          { title: "Administração de medicamentos", duration: "1h" },
          { title: "Protocolos e prontuário", duration: "45m" },
        ],
      },
    ],
    createdAt: "2024-01-10T09:15:00Z",
    updatedAt: "2024-12-01T10:00:00Z",
    active: true,
  },
  {
    id: "crs_uuid_ads",
    slug: "ads",
    title: "Análise e Desenvolvimento de Sistemas",
    code: "ADS",
    level: "Tecnólogo",
    modality: "EaD",
    campus: "Online",
    summary: "Curso tecnólogo focado em desenvolvimento de sistemas e aplicações.",
    description:
      "O curso de Análise e Desenvolvimento de Sistemas forma profissionais especializados em criar, implementar e manter sistemas de informação, com foco prático no mercado de trabalho.",
    duration: "2,5 anos",
    durationHours: 2400,
    cover: "/generic-advertisement-cover.png",
    tags: ["Tecnologia", "Sistemas", "Desenvolvimento", "EaD"],
    seats: {
      total: 50,
      available: 25,
    },
    price: {
      full: 30000,
      installments: {
        count: 30,
        value: 1200,
      },
    },
    instructor: {
      name: "Prof. Carlos Eduardo Lima",
      bio: "Mestre em Sistemas de Informação com experiência em desenvolvimento web e mobile.",
      avatar: "/professor-tecnologia.jpg",
    },
    requirements: ["Ensino médio completo", "Conhecimentos básicos de informática", "Acesso à internet banda larga"],
    objectives: [
      "Desenvolver sistemas web e mobile",
      "Analisar requisitos de software",
      "Gerenciar projetos de TI",
      "Implementar soluções tecnológicas",
    ],
    targetAudience: "Profissionais que desejam atuar na área de desenvolvimento de sistemas.",
    certification: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    startDate: "2025-02-15",
    schedule: "Flexível - EaD",
    curriculum: [
      ...commonModules,
      {
        title: "Desenvolvimento de Software",
        description: "Programação, banco de dados e arquitetura.",
        lessons: [
          { title: "Lógica de Programação", duration: "1h 30m" },
          { title: "Banco de Dados Relacionais", duration: "1h 15m" },
          { title: "Arquitetura de Software", duration: "1h" },
        ],
      },
      {
        title: "Desenvolvimento Web",
        description: "Front-end, back-end e padrões modernos.",
        lessons: [
          { title: "HTML, CSS e JavaScript", duration: "1h 20m" },
          { title: "Frameworks Front-end", duration: "1h 30m" },
          { title: "APIs REST e Integração", duration: "1h" },
        ],
      },
    ],
    createdAt: "2023-08-05T16:45:00Z",
    updatedAt: "2024-12-01T10:00:00Z",
    active: true,
  },
  {
    id: "crs_uuid_seg_trabalho",
    slug: "tecnico-seguranca-trabalho",
    title: "Técnico em Segurança do Trabalho",
    code: "TST",
    level: "Técnico",
    modality: "Presencial",
    campus: "Belo Horizonte - Industrial",
    summary: "O profissional que protege o bem mais valioso: a vida.",
    description:
      "Capacite-se para identificar riscos, implementar medidas de prevenção de acidentes e doenças ocupacionais, e promover uma cultura de segurança em empresas de todos os setores.",
    duration: "18 meses",
    durationHours: 1200,
    cover: "/seguranca-trabalho.jpg",
    tags: ["Segurança", "Trabalho", "Prevenção", "NRs"],
    seats: {
      total: 25,
      available: 18,
    },
    price: {
      full: 21600,
      installments: {
        count: 18,
        value: 1200,
      },
    },
    instructor: {
      name: "Eng. Roberto Mendes",
      bio: "Engenheiro de Segurança do Trabalho com 25 anos de experiência em indústrias.",
      avatar: "/engenheiro-seguranca.jpg",
    },
    requirements: [
      "Ensino médio completo",
      "Interesse em segurança do trabalho",
      "Disponibilidade para aulas práticas",
    ],
    objectives: [
      "Identificar e avaliar riscos ocupacionais",
      "Implementar medidas de prevenção",
      "Ministrar treinamentos de segurança",
      "Elaborar laudos técnicos",
    ],
    targetAudience: "Profissionais interessados em atuar na área de segurança do trabalho.",
    certification: "Técnico em Segurança do Trabalho",
    startDate: "2025-03-01",
    schedule: "Segunda a sexta, 19h às 22h",
    curriculum: [
      ...commonModules,
      {
        title: "Normas Regulamentadoras",
        description: "NRs essenciais para segurança do trabalho.",
        lessons: [
          { title: "NR-1: Disposições Gerais", duration: "45m" },
          { title: "NR-6: Equipamentos de Proteção Individual", duration: "1h" },
          { title: "NR-9: Programa de Prevenção de Riscos", duration: "1h 15m" },
        ],
      },
    ],
    createdAt: "2024-03-15T11:00:00Z",
    updatedAt: "2024-12-01T10:00:00Z",
    active: true,
  },
  {
    id: "crs_uuid_adm",
    slug: "administracao",
    title: "Administração",
    code: "ADM",
    level: "Graduação",
    modality: "Híbrido",
    campus: "Belo Horizonte - Centro",
    summary: "Formação completa em gestão empresarial e liderança.",
    description:
      "O curso de Administração forma profissionais capazes de planejar, organizar, dirigir e controlar recursos organizacionais, desenvolvendo competências em gestão estratégica e liderança.",
    duration: "4 anos",
    durationHours: 3200,
    cover: "/administracao.jpg",
    tags: ["Gestão", "Negócios", "Liderança", "Estratégia"],
    seats: {
      total: 45,
      available: 20,
    },
    price: {
      full: 45000,
      installments: {
        count: 48,
        value: 1125,
      },
    },
    instructor: {
      name: "Prof. Dr. Fernando Costa",
      bio: "Doutor em Administração com experiência em consultoria empresarial.",
      avatar: "/professor-administracao.jpg",
    },
    requirements: ["Ensino médio completo", "Interesse em gestão e negócios", "Perfil de liderança"],
    objectives: [
      "Desenvolver competências gerenciais",
      "Compreender estratégias empresariais",
      "Liderar equipes eficazmente",
      "Tomar decisões estratégicas",
    ],
    targetAudience: "Profissionais que desejam atuar em gestão empresarial e liderança.",
    certification: "Bacharelado em Administração",
    startDate: "2025-02-01",
    schedule: "Híbrido - 2x presencial + online",
    curriculum: [
      ...commonModules,
      {
        title: "Gestão Estratégica",
        description: "Planejamento, análise e tomada de decisão.",
        lessons: [
          { title: "Planejamento Estratégico", duration: "1h 15m" },
          { title: "Análise de Mercado", duration: "1h" },
          { title: "Tomada de Decisão", duration: "50m" },
        ],
      },
    ],
    createdAt: "2024-04-10T14:20:00Z",
    updatedAt: "2024-12-01T10:00:00Z",
    active: true,
  },
  {
    id: "crs_uuid_psic",
    slug: "psicologia",
    title: "Psicologia",
    code: "PSI",
    level: "Graduação",
    modality: "Presencial",
    campus: "Belo Horizonte - Saúde",
    summary: "Formação em psicologia clínica, organizacional e educacional.",
    description:
      "O curso de Psicologia forma profissionais capacitados para compreender e intervir nos processos psicológicos, promovendo saúde mental e bem-estar em diversos contextos.",
    duration: "5 anos",
    durationHours: 4000,
    cover: "/abstract-psychology.png",
    tags: ["Saúde Mental", "Comportamento", "Terapia", "Desenvolvimento"],
    seats: {
      total: 30,
      available: 5,
    },
    price: {
      full: 58000,
      installments: {
        count: 60,
        value: 1167,
      },
    },
    instructor: {
      name: "Prof. Dra. Luciana Rodrigues",
      bio: "Doutora em Psicologia Clínica com especialização em terapia cognitivo-comportamental.",
      avatar: "/psicologa.jpg",
    },
    requirements: ["Ensino médio completo", "Interesse em comportamento humano", "Capacidade de escuta e empatia"],
    objectives: [
      "Compreender processos psicológicos",
      "Realizar avaliações psicológicas",
      "Desenvolver intervenções terapêuticas",
      "Promover saúde mental",
    ],
    targetAudience: "Estudantes interessados em psicologia e saúde mental.",
    certification: "Bacharelado em Psicologia",
    startDate: "2025-02-01",
    schedule: "Segunda a sexta, 19h às 22h30",
    curriculum: [
      ...commonModules,
      {
        title: "Psicologia Clínica",
        description: "Teorias, técnicas e práticas terapêuticas.",
        lessons: [
          { title: "Teorias da Personalidade", duration: "1h 15m" },
          { title: "Técnicas de Avaliação", duration: "1h" },
          { title: "Intervenções Terapêuticas", duration: "1h 30m" },
        ],
      },
    ],
    createdAt: "2024-05-22T16:30:00Z",
    updatedAt: "2024-12-01T10:00:00Z",
    active: true,
  },
  {
    id: "crs_uuid_dir",
    slug: "direito",
    title: "Direito",
    code: "DIR",
    level: "Graduação",
    modality: "Presencial",
    campus: "Belo Horizonte - Centro",
    summary: "Formação jurídica completa com foco em advocacia e magistratura.",
    description:
      "O curso de Direito forma profissionais capacitados para atuar em todas as áreas jurídicas, com sólida formação em teoria e prática do direito brasileiro.",
    duration: "5 anos",
    durationHours: 4000,
    cover: "/direito.png",
    tags: ["Jurídico", "Advocacia", "Legislação", "Justiça"],
    seats: {
      total: 40,
      available: 10,
    },
    price: {
      full: 65000,
      installments: {
        count: 60,
        value: 1300,
      },
    },
    instructor: {
      name: "Prof. Dr. Marcos Antônio Silva",
      bio: "Doutor em Direito Constitucional com 30 anos de experiência em advocacia.",
      avatar: "/advogado.png",
    },
    requirements: ["Ensino médio completo", "Interesse em questões jurídicas", "Capacidade de argumentação"],
    objectives: [
      "Dominar o ordenamento jurídico brasileiro",
      "Desenvolver capacidade de argumentação",
      "Atuar em defesa dos direitos",
      "Promover a justiça social",
    ],
    targetAudience: "Estudantes interessados em carreira jurídica e advocacia.",
    certification: "Bacharelado em Direito",
    startDate: "2025-02-01",
    schedule: "Segunda a sexta, 19h às 22h30",
    curriculum: [
      ...commonModules,
      {
        title: "Direito Constitucional",
        description: "Fundamentos do direito brasileiro.",
        lessons: [
          { title: "Princípios Constitucionais", duration: "1h 20m" },
          { title: "Direitos Fundamentais", duration: "1h 15m" },
          { title: "Organização do Estado", duration: "1h" },
        ],
      },
    ],
    createdAt: "2024-06-18T10:45:00Z",
    updatedAt: "2024-12-01T10:00:00Z",
    active: true,
  },
  {
    id: "crs_uuid_eng_civil",
    slug: "engenharia-civil",
    title: "Engenharia Civil",
    code: "ECV",
    level: "Graduação",
    modality: "Presencial",
    campus: "Belo Horizonte - Tecnológico",
    summary: "Formação em projetos, construção e infraestrutura urbana.",
    description:
      "O curso de Engenharia Civil forma profissionais capacitados para projetar, construir e manter obras de infraestrutura, edificações e sistemas urbanos.",
    duration: "5 anos",
    durationHours: 4000,
    cover: "/engenharia-civil.jpg",
    tags: ["Engenharia", "Construção", "Infraestrutura", "Projetos"],
    seats: {
      total: 35,
      available: 22,
    },
    price: {
      full: 70000,
      installments: {
        count: 60,
        value: 1400,
      },
    },
    instructor: {
      name: "Prof. Dr. João Carlos Pereira",
      bio: "Doutor em Engenharia Civil com especialização em estruturas e geotecnia.",
      avatar: "/engenheiro-civil.jpg",
    },
    requirements: [
      "Ensino médio completo",
      "Conhecimentos sólidos em matemática e física",
      "Interesse em construção e projetos",
    ],
    objectives: [
      "Projetar estruturas seguras e eficientes",
      "Gerenciar obras de construção civil",
      "Desenvolver soluções de infraestrutura",
      "Aplicar tecnologias sustentáveis",
    ],
    targetAudience: "Estudantes interessados em engenharia e construção civil.",
    certification: "Bacharelado em Engenharia Civil",
    startDate: "2025-02-01",
    schedule: "Segunda a sexta, 19h às 22h30",
    curriculum: [
      ...commonModules,
      {
        title: "Estruturas e Materiais",
        description: "Cálculo estrutural e materiais de construção.",
        lessons: [
          { title: "Resistência dos Materiais", duration: "1h 30m" },
          { title: "Concreto Armado", duration: "1h 20m" },
          { title: "Estruturas Metálicas", duration: "1h 15m" },
        ],
      },
    ],
    createdAt: "2024-07-25T13:15:00Z",
    updatedAt: "2024-12-01T10:00:00Z",
    active: true,
  },
  {
    id: "crs_uuid_marketing",
    slug: "marketing-digital",
    title: "Marketing Digital",
    code: "MKD",
    level: "Pós-graduação",
    modality: "EaD",
    campus: "Online",
    summary: "Especialização em estratégias digitais e marketing online.",
    description:
      "A pós-graduação em Marketing Digital forma especialistas em estratégias de marketing online, mídias sociais, SEO, e-commerce e análise de dados digitais.",
    duration: "12 meses",
    durationHours: 360,
    cover: "/marketing-digital.jpg",
    tags: ["Marketing", "Digital", "Redes Sociais", "E-commerce"],
    seats: {
      total: 60,
      available: 35,
    },
    price: {
      full: 18000,
      installments: {
        count: 12,
        value: 1500,
      },
    },
    instructor: {
      name: "Prof. Msc. Carla Fernandes",
      bio: "Mestre em Marketing com 10 anos de experiência em marketing digital.",
      avatar: "/professora-marketing.jpg",
    },
    requirements: [
      "Graduação completa em qualquer área",
      "Experiência básica com internet",
      "Interesse em marketing digital",
    ],
    objectives: [
      "Desenvolver estratégias de marketing digital",
      "Gerenciar campanhas online",
      "Analisar métricas e ROI",
      "Criar conteúdo para redes sociais",
    ],
    targetAudience: "Profissionais que desejam se especializar em marketing digital.",
    certification: "Especialização em Marketing Digital",
    startDate: "2025-03-15",
    schedule: "Flexível - EaD",
    curriculum: [
      ...commonModules,
      {
        title: "Estratégias Digitais",
        description: "SEO, SEM e redes sociais.",
        lessons: [
          { title: "SEO e Otimização", duration: "1h 15m" },
          { title: "Google Ads e SEM", duration: "1h 30m" },
          { title: "Redes Sociais e Conteúdo", duration: "1h" },
        ],
      },
    ],
    createdAt: "2024-08-30T15:00:00Z",
    updatedAt: "2024-12-01T10:00:00Z",
    active: true,
  },
]

// Export helper functions
export function listCourses(): Course[] {
  return courses.filter((course) => course.active)
}

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug && course.active)
}

export function getCourseById(id: string): Course | undefined {
  return courses.find((course) => course.id === id && course.active)
}

export function getCoursesByLevel(level: string): Course[] {
  return courses.filter((course) => course.level === level && course.active)
}

export function getCoursesByModality(modality: string): Course[] {
  return courses.filter((course) => course.modality === modality && course.active)
}

export function searchCourses(query: string): Course[] {
  const lowercaseQuery = query.toLowerCase()
  return courses.filter(
    (course) =>
      course.active &&
      (course.title.toLowerCase().includes(lowercaseQuery) ||
        course.summary?.toLowerCase().includes(lowercaseQuery) ||
        course.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery))),
  )
}
