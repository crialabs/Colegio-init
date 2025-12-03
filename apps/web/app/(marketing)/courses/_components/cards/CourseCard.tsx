// app/_components/cards/CourseCard.tsx
import Link from 'next/link'
import { ArrowRight, Clock, Users } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@kit/ui/card'
import { Badge } from '@kit/ui/badge'
import { Button } from '@kit/ui/button'

interface CourseCardProps {
  titulo: string
  nivel: 'Médio' | 'Técnico' | 'Graduação'
  descricao: string
  duracao: string
  vagas: number
  slug: string
}

export function CourseCard({
  titulo,
  nivel,
  descricao,
  duracao,
  vagas,
  slug,
}: CourseCardProps) {
  const levelColors = {
    'Médio': 'bg-blue-100 text-blue-700',
    'Técnico': 'bg-amber-100 text-amber-700',
    'Graduação': 'bg-emerald-100 text-emerald-700',
  }

  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between gap-2 mb-2">
          <Badge className={levelColors[nivel]}>
            {nivel}
          </Badge>
          {vagas <= 30 && (
            <Badge variant="destructive" className="text-xs">
              Poucas vagas
            </Badge>
          )}
        </div>
        <CardTitle className="text-lg leading-tight">{titulo}</CardTitle>
        <CardDescription>{descricao}</CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        <div className="flex gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="size-4" />
            <span>{duracao}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="size-4" />
            <span>{vagas} vagas</span>
          </div>
        </div>
      </CardContent>

      <CardContent className="pt-0 flex gap-2">
        <Button asChild variant="outline" size="sm" className="flex-1">
          <Link href={`/cursos/${slug}`}>Ver detalhes</Link>
        </Button>
        <Button asChild size="sm" className="flex-1">
          <Link href={`/admissao/inscricao?curso=${slug}`}>
            Inscrever-se
            <ArrowRight className="ml-2 size-3" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
