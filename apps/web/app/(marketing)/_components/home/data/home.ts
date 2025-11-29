export const homeContent = {
  hero: {
    title: "Transforme seu futuro com educação de qualidade",
    subtitle:
      "Descubra nossos cursos de graduação, pós-graduação e técnicos. Professores qualificados, infraestrutura moderna e metodologia inovadora.",
    slides: [
      {
        image: "/images/hero-1.jpg",
        alt: "Estudantes em laboratório de informática",
      },
      {
        image: "/images/hero-2.jpg",
        alt: "Campus moderno da COLTEC",
      },
      {
        image: "/images/hero-3.jpg",
        alt: "Aula prática em laboratório",
      },
    ],
  },
  primaryCTA: {
    href: "/cursos",
    label: "Ver Cursos",
  },
  secondaryCTA: {
    href: "/sobre",
    label: "Saiba Mais",
  },
  opportunities: [
    {
      title: "Pós-graduação",
      badge: "A partir de R$159/mês",
      description: "Impulsione a carreira com cursos rápidos e práticos.",
      cta: { href: "/inscricao", label: "Inscreva-se" },
    },
    {
      title: "Cursos Técnicos",
      badge: "Novo",
      description: "Formação orientada ao mercado e às tendências.",
      cta: { href: "/inscricao", label: "Inscreva-se" },
    },
    {
      title: "Graduação",
      badge: "Bolsas",
      description: "Modalidades Presencial, Flex e Digital (EaD).",
      cta: { href: "/inscricao", label: "Inscreva-se" },
    },
  ],
  courseFilters: ["Graduação", "Pós-graduação", "Técnicos"],
  courses: [
    {
      title: "Farmácia",
      modality: "Presencial",
      tags: ["Bacharelado", "5 anos", "Semipresencial"],
      applyHref: "/inscricao",
      detailsHref: "/cursos/farmacia",
    },
    {
      title: "Análise e Desenvolvimento de Sistemas",
      modality: "Digital (EaD)",
      tags: ["Tecnólogo", "2,5 anos", "Presencial/Flex"],
      applyHref: "/inscricao",
      detailsHref: "/cursos/ads",
    },
    {
      title: "Enfermagem",
      modality: "Semipresencial",
      tags: ["Bacharelado", "4 anos", "Flex"],
      applyHref: "/inscricao",
      detailsHref: "/cursos/enfermagem",
    },
  ],
  moreCoursesHref: "/cursos",

  // NEW: Why Us section with video + thumbs
  whyUs: {
    title: "Descubra por que somos a maior do Brasil",
    subtitle:
      "Se você busca qualidade de ensino, flexibilidade, boa infraestrutura e grandes oportunidades de carreira, a Estação é a escolha certa.",
    videoEmbedUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
    videos: [
      {
        title: "Mensalidades que cabem no bolso",
        thumb: "/mensalidades.png",
        href: "https://www.youtube.com/watch?v=ysz5S6PUM-U",
      },
      {
        title: "Estamos em todo o Brasil",
        thumb: "/campi-landscape.png",
        href: "https://www.youtube.com/watch?v=ysz5S6PUM-U",
      },
      {
        title: "Suporte máximo ao aluno",
        thumb: "/suporte-concept.png",
        href: "https://www.youtube.com/watch?v=ysz5S6PUM-U",
      },
    ],
  },

  // NEW: Admissions list section
  admissions: {
    title: "Formas de ingresso",
    subtitle: "Escolha como quer começar a tornar seu sonho realidade.",
    cta: { href: "/inscricao", label: "Inscreva-se" },
    methods: [
      {
        title: "Simplificado",
        description: "Entre só com uma carta de apresentação.",
        href: "/formas/simplificado",
      },
      {
        title: "Vestibular",
        description: "Faça a prova online ou presencial.",
        href: "/formas/vestibular",
      },
      {
        title: "ENEM",
        description: "Tenha descontos com a sua nota do ENEM.",
        href: "/formas/enem",
      },
      {
        title: "2ª Graduação",
        description: "Aproveite suas disciplinas.",
        href: "/formas/segunda-graduacao",
      },
      {
        title: "Transferência",
        description: "Troque sem custo de matrícula.",
        href: "/formas/transferencia",
      },
      {
        title: "Reabertura",
        description: "Volte a estudar agora mesmo.",
        href: "/formas/reabertura",
      },
    ],
  },

  // NEW: News/cards with filters
  news: {
    title: "Fique por dentro de tudo que acontece",
    filters: ["Acontece na Estação", "Nossa Pós em destaque", "Todos"],
    items: [
      {
        tag: "Evento",
        title: "Estação e Bienal do Livro: Educação que transforma",
        image: "/bienal-event.png",
        href: "/blog/bem-vindo-ao-blog",
      },
      {
        tag: "Carreira",
        title: "Inteligência e Meio Ambiente",
        image: "/meio-ambiente.png",
        href: "/blog/como-escolher-seu-curso",
      },
      {
        tag: "Campus",
        title: "Somos mais de 90 mil vagas pelo Brasil",
        image: "/vagas-sign.png",
        href: "/blog/como-escolher-seu-curso",
      },
    ],
  },

  // NEW: Financing cards
  financing: {
    title: "E o melhor: tudo isso cabe no seu bolso!",
    subtitle: "Descubra as soluções financeiras pensadas especialmente para você e estude sem preocupações.",
    cta: { href: "/inscricao", label: "Inscreva-se" },
    cards: [
      {
        title: "Fies",
        description: "Você financia todas as suas mensalidades e paga a maior parte depois da formatura.",
        linkLabel: "Conheça o Fies",
        href: "/beneficios/fies",
      },
      {
        title: "Prouni",
        description: "Bolsas de até 100% para todo curso! Válido para todas as modalidades.",
        linkLabel: "Conheça o Prouni",
        href: "/beneficios/prouni",
      },
      {
        title: "DIS",
        description: "Comece pagando R$ 59,00 nos três primeiros meses e inicie com facilidade.",
        linkLabel: "Conheça o DIS",
        href: "/beneficios/dis",
      },
    ],
  },

  // NEW: Metrics
  metrics: {
    items: [
      { value: "+500mil", label: "Estudantes matriculados em todo o Brasil." },
      { value: "70%", label: "De estudantes empregados." },
      { value: "+35", label: "Cursos avaliados com nota máxima no MEC." },
      { value: "+90mil", label: "Vagas disponíveis para alunos no Brasil." },
    ],
    cta: { href: "/inscricao", label: "Inscreva-se" },
  },
}
