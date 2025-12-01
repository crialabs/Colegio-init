import { WelcomeCard } from '../_components/WelcomeCard'
import { ProgressOverview } from '../_components/ProgressOverview'
import { RecentActivity } from '../_components/RecentActivity'

const CURSOS_DO_ALUNO = [
  {
    titulo: 'Fundamentos de Programação',
    progresso: 85,
    aulasCompletas: 10,
    totalAulas: 12,
  },
  {
    titulo: 'Desenvolvimento Web',
    progresso: 60,
    aulasCompletas: 15,
    totalAulas: 25,
  },
  {
    titulo: 'Machine Learning',
    progresso: 30,
    aulasCompletas: 10,
    totalAulas: 35,
  },
]

const ACTIVITIES = [
  {
    id: '1',
    tipo: 'aula_completa' as const,
    titulo: 'Variáveis e Tipos de Dados',
    descricao: 'Fundamentos de Programação',
    data: '2 horas atrás',
  },
  {
    id: '2',
    tipo: 'certificado' as const,
    titulo: 'Certificado de Conclusão',
    descricao: 'Curso de HTML & CSS',
    data: '2 dias atrás',
  },
  {
    id: '3',
    tipo: 'aula_iniciada' as const,
    titulo: 'Funções e Escopo',
    descricao: 'Fundamentos de Programação',
    data: '5 dias atrás',
  },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <WelcomeCard
        nome="João"
        proximaCurso="Desenvolvimento Web"
        proximaAula="Introdução ao React"
      />

      <ProgressOverview cursos={CURSOS_DO_ALUNO} />

      <RecentActivity activities={ACTIVITIES} />
    </div>
  )
}
