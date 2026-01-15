'use client'

import Link from 'next/link'
import { CheckCircle2, PlayCircle, Lock, File } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@kit/ui/accordion'
import { Badge } from '@kit/ui/badge'


interface Aula {
  id: string
  titulo: string
  duracao: string
  tipo: 'video' | 'arquivo' | 'quiz'
  completo: boolean
  bloqueado?: boolean
  slug: string
}

interface Modulo {
  id: string
  titulo: string
  descricao: string
  aulas: Aula[]
  progresso: number
}

interface ModuloAccordionProps {
  modulos: Modulo[]
  cursoSlug: string
}

export function ModuloAccordion({ modulos, cursoSlug }: ModuloAccordionProps) {
  const getAulaIcon = (tipo: string) => {
    switch (tipo) {
      case 'video':
        return <PlayCircle className="size-4" />
      case 'arquivo':
        return <File className="size-4" />
      case 'quiz':
        return <CheckCircle2 className="size-4" />
      default:
        return <PlayCircle className="size-4" />
    }
  }

  return (
    <Accordion type="single" collapsible className="w-full">
      {modulos.map((modulo) => (
        <AccordionItem key={modulo.id} value={modulo.id}>
          <AccordionTrigger className="hover:no-underline">
            <div className="flex w-full items-start gap-3 text-left">
              <div className="flex-1 space-y-1">
                <h3 className="font-semibold">{modulo.titulo}</h3>
                <p className="text-xs text-muted-foreground">{modulo.descricao}</p>
              </div>
              <Badge variant="outline" className="ml-2">
                {modulo.progresso}%
              </Badge>
            </div>
          </AccordionTrigger>

          <AccordionContent className="space-y-2">
            {modulo.aulas.map((aula) => (
              <div
                key={aula.id}
                className="flex items-center gap-3 rounded-lg p-3 hover:bg-muted/50 transition-colors"
              >
                {aula.bloqueado ? (
                  <Lock className="size-4 text-muted-foreground" />
                ) : aula.completo ? (
                  <CheckCircle2 className="size-4 text-green-500" />
                ) : (
                  getAulaIcon(aula.tipo)
                )}

                <Link
                  href={`/home/meus-cursos/${cursoSlug}/aulas/${aula.slug}`}
                  className={`flex-1 text-sm ${
                    aula.bloqueado
                      ? 'text-muted-foreground cursor-not-allowed'
                      : 'text-foreground hover:text-primary'
                  }`}
                >
                  {aula.titulo}
                </Link>

                <span className="text-xs text-muted-foreground">{aula.duracao}</span>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
