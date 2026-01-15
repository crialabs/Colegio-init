'use client'

import { Clock, Users, Award, Download } from 'lucide-react'
import { Button } from '@kit/ui/button'
import { Progress } from '@kit/ui/progress'
import { Badge } from '@kit/ui/badge'

interface CourseHeaderProps {
  titulo: string
  instrutor: string
  nivel: string
  rating: number
  alunos: number
  duracao: string
  progresso?: number
}

export function CourseHeader({
  titulo,
  instrutor,
  nivel,
  rating,
  alunos,
  duracao,
  progresso = 0,
}: CourseHeaderProps) {
  const nivelColors = {
    Iniciante: 'bg-blue-100 text-blue-700',
    Intermediário: 'bg-amber-100 text-amber-700',
    Avançado: 'bg-red-100 text-red-700',
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge className={nivelColors[nivel as keyof typeof nivelColors]}>
              {nivel}
            </Badge>
            <div className="flex items-center gap-1">
              {'⭐'.repeat(Math.round(rating))}
              <span className="text-sm text-muted-foreground">({rating})</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold">{titulo}</h1>
          <p className="text-muted-foreground">Por {instrutor}</p>
        </div>
        <Button variant="outline" size="lg">
          <Download className="mr-2 size-4" />
          Certificado
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="flex items-center gap-2">
          <Clock className="size-4 text-primary" />
          <div>
            <p className="text-sm text-muted-foreground">Duração</p>
            <p className="font-semibold">{duracao}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Users className="size-4 text-primary" />
          <div>
            <p className="text-sm text-muted-foreground">Alunos</p>
            <p className="font-semibold">{alunos}+</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Award className="size-4 text-primary" />
          <div>
            <p className="text-sm text-muted-foreground">Certificado</p>
            <p className="font-semibold">Incluso</p>
          </div>
        </div>
      </div>

      {/* Progress */}
      {progresso > 0 && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progresso do curso</span>
            <span className="font-semibold">{progresso}%</span>
          </div>
          <Progress value={progresso} className="h-2" />
        </div>
      )}
    </div>
  )
}
