export type Benefit = {
  slug: string
  title: string
  description: string
  linkLabel: string
}

const benefits: Benefit[] = [
  {
    slug: "fies",
    title: "Fies",
    description: "Você financia todas as suas mensalidades e paga a maior parte depois da formatura.",
    linkLabel: "Simule o Fies",
  },
  {
    slug: "prouni",
    title: "Prouni",
    description: "Bolsas de até 100% para todo curso! Válido para todas as modalidades.",
    linkLabel: "Saiba mais sobre o Prouni",
  },
  {
    slug: "dis",
    title: "DIS",
    description: "Comece pagando R$ 59,00 nos três primeiros meses e inicie com facilidade.",
    linkLabel: "Entenda como funciona o DIS",
  },
]

export function listBenefits() {
  return benefits
}

export function getBenefitBySlug(slug: string) {
  return benefits.find((b) => b.slug === slug)
}
