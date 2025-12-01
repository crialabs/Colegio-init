import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@kit/ui/card'
import { Progress } from '@kit/ui/progress'
import { BookOpen, TrendingUp, Award } from 'lucide-react'

interface CursoProgress {
  titulo: string
  progresso: number
  aulasCompletas: number
  totalAulas: number
}

interface ProgressOverviewProps {
  cursos: CursoProgress[]
}

export function ProgressOverview({ cursos }: ProgressOverviewProps) {
  const mediaProgresso =
    cursos.length > 0
      ? Math.round(cursos.reduce((acc, c) => acc + c.progresso, 0) / cursos.length)
      : 0

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {/* Progress Geral */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <TrendingUp className="size-4" />
            Progresso Geral
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="text-3xl font-bold">{mediaProgresso}%</div>
            <Progress value={mediaProgresso} className="h-2" />
            <p className="text-xs text-muted-foreground">
              {cursos.length} curso{cursos.length !== 1 ? 's' : ''} em andamento
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Aulas Completas */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <BookOpen className="size-4" />
            Aulas Concluídas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="text-3xl font-bold">
              {cursos.reduce((acc, c) => acc + c.aulasCompletas, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              de {cursos.reduce((acc, c) => acc + c.totalAulas, 0)} aulas
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Certificados */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Award className="size-4" />
            Certificados
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="text-3xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Cursos concluídos</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
