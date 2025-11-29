export type Admission = {
  slug: string
  title: string
  description: string
  details: string[]
}

export const admissions: Admission[] = [
  {
    slug: "simplificado",
    title: "Ingresso Simplificado",
    description: "Entre só com uma carta de apresentação.",
    details: ["Sem necessidade de prova.", "Análise documental rápida.", "Resultado em até 48h úteis."],
  },
  {
    slug: "vestibular",
    title: "Vestibular",
    description: "Faça a prova online ou presencial.",
    details: ["Provas semanais", "Calendário flexível", "Resultado instantâneo"],
  },
  {
    slug: "enem",
    title: "ENEM",
    description: "Tenha descontos com a sua nota do ENEM.",
    details: ["Aproveite a melhor nota", "Bolsas progressivas", "Isenção de prova"],
  },
  {
    slug: "segunda-graduacao",
    title: "2ª Graduação",
    description: "Aproveite suas disciplinas.",
    details: ["Aproveitamento de estudos", "Formação acelerada", "Atendimento dedicado"],
  },
  {
    slug: "transferencia",
    title: "Transferência",
    description: "Troque sem custo de matrícula.",
    details: ["Migre de instituição", "Planos acessíveis", "Apoio acadêmico"],
  },
  {
    slug: "reabertura",
    title: "Reabertura",
    description: "Volte a estudar agora mesmo.",
    details: ["Acolhimento do histórico", "Negociação facilitada", "Reintegração rápida"],
  },
]

export function listAdmissions() {
  return admissions
}

export function getAdmissionBySlug(slug: string) {
  return admissions.find((a) => a.slug === slug)
}
