'use client';

import { Award, Clock, Download, Star, Users } from 'lucide-react';

import { Badge } from '@kit/ui/badge';
import { Button } from '@kit/ui/button';
import { Progress } from '@kit/ui/progress';
import { cn } from '@kit/ui/utils';

interface CourseHeaderProps {
  titulo: string;
  instrutor: string;
  nivel: string;
  rating: number;
  alunos: number;
  duracao: string;
  progresso?: number;
}

const nivelVariants = {
  Iniciante: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200',
  Intermediário:
    'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-200',
  Avançado: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200',
} as const;

export function CourseHeader({
  titulo,
  instrutor,
  nivel,
  rating,
  alunos,
  duracao,
  progresso = 0,
}: CourseHeaderProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              className={cn(
                nivelVariants[nivel as keyof typeof nivelVariants],
              )}
            >
              {nivel}
            </Badge>
            <div className="flex items-center gap-1" aria-label={`Avaliação: ${rating} de 5 estrelas`}>
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    'size-4',
                    i < Math.round(rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'fill-none text-gray-300',
                  )}
                  aria-hidden="true"
                />
              ))}
              <span className="ml-1 text-sm text-muted-foreground">
                ({rating})
              </span>
            </div>
          </div>
          <h1 className="text-3xl font-bold">{titulo}</h1>
          <p className="text-muted-foreground">Por {instrutor}</p>
        </div>
        <Button variant="outline" size="lg">
          <Download className="mr-2 size-4" aria-hidden="true" />
          Certificado
        </Button>
      </div>

      {/* Course Statistics */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="flex items-center gap-3">
          <Clock className="size-5 text-primary" aria-hidden="true" />
          <div>
            <p className="text-sm text-muted-foreground">Duração</p>
            <p className="font-semibold">{duracao}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Users className="size-5 text-primary" aria-hidden="true" />
          <div>
            <p className="text-sm text-muted-foreground">Alunos</p>
            <p className="font-semibold">{alunos.toLocaleString('pt-BR')}+</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Award className="size-5 text-primary" aria-hidden="true" />
          <div>
            <p className="text-sm text-muted-foreground">Certificado</p>
            <p className="font-semibold">Incluso</p>
          </div>
        </div>
      </div>

      {/* Progress Indicator */}
      {progresso > 0 && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progresso do curso</span>
            <span className="font-semibold">{progresso}%</span>
          </div>
          <Progress
            value={progresso}
            className="h-2"
            aria-label={`Progresso do curso: ${progresso}%`}
          />
        </div>
      )}
    </div>
  );
}
