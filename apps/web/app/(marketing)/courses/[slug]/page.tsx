import { BookOpen, FileText, MessageSquare, Download } from 'lucide-react'

import { Button } from '@kit/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@kit/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@kit/ui/tabs'
import { Container } from '~/components/shared/container'
import { CourseHeader } from '../_components/CourseHeader'
import { ModuloAccordion } from '../_components/ModuloAccordion'

const MODULOS = [
  {
    id: '1',
    titulo: 'Módulo 1: Introdução',
    descricao: '2 aulas • 30 minutos',
    progresso: 100,
    aulas: [
      {
        id: '1-1',
        titulo: 'Bem-vindo ao curso',
        duracao: '15 min',
        tipo: 'video' as const,
        completo: true,
        slug: 'aula-1',
      },
      {
        id: '1-2',
        titulo: 'Estrutura do Curso',
        duracao: '15 min',
        tipo: 'arquivo' as const,
        completo: true,
        slug: 'aula-2',
      },
    ],
  },
  {
    id: '2',
    titulo: 'Módulo 2: Conceitos Básicos',
    descricao: '5 aulas • 2h 30min',
    progresso: 60,
    aulas: [
      {
        id: '2-1',
        titulo: 'O que é programação?',
        duracao: '30 min',
        tipo: 'video' as const,
        completo: true,
        slug: 'aula-3',
      },
      {
        id: '2-2',
        titulo: 'Variáveis e Tipos',
        duracao: '40 min',
        tipo: 'video' as const,
        completo: true,
        slug: 'aula-4',
      },
      {
        id: '2-3',
        titulo: 'Operadores',
        duracao: '35 min',
        tipo: 'video' as const,
        completo: false,
        slug: 'aula-5',
      },
      {
        id: '2-4',
        titulo: 'Quizz - Conceitos Básicos',
        duracao: '15 min',
        tipo: 'quiz' as const,
        completo: false,
        bloqueado: true,
        slug: 'quiz-1',
      },
    ],
  },
]

export default function CursoPage({ params }: { params: { slug: string } }) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="border-b py-8">
        <Container>
          <CourseHeader
            titulo="Fundamentos de Programação"
            instrutor="Prof. João Silva"
            nivel="Iniciante"
            rating={4.8}
            alunos={1250}
            duracao="40h"
            progresso={75}
          />
        </Container>
      </section>

      {/* Conteúdo */}
      <section>
        <Container>
          <Tabs defaultValue="aulas" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 md:w-96">
              <TabsTrigger value="aulas">
                <BookOpen className="mr-2 size-4" />
                Aulas
              </TabsTrigger>
              <TabsTrigger value="materiais">
                <FileText className="mr-2 size-4" />
                Materiais
              </TabsTrigger>
              <TabsTrigger value="discussoes">
                <MessageSquare className="mr-2 size-4" />
                Discussões
              </TabsTrigger>
            </TabsList>

            {/* Aulas */}
            <TabsContent value="aulas" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Conteúdo do Curso</CardTitle>
                  <CardDescription>
                    Aprenda na sua velocidade. Você pode retomar a qualquer momento.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ModuloAccordion modulos={MODULOS} cursoSlug={params.slug} />
                </CardContent>
              </Card>
            </TabsContent>

            {/* Materiais */}
            <TabsContent value="materiais" className="space-y-6">
              <div className="grid gap-4">
                {[1, 2, 3].map((i) => (
                  <Card key={i}>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-base">Módulo {i} - Slides</CardTitle>
                          <CardDescription>PDF • 2.4 MB</CardDescription>
                        </div>
                        <Button size="sm" variant="outline">
                          <Download className="mr-2 size-4" />
                          Baixar
                        </Button>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Discussões */}
            <TabsContent value="discussoes" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Fórum de Discussões</CardTitle>
                  <CardDescription>Tire suas dúvidas com instrutores e colegas</CardDescription>
                </CardHeader>
                <CardContent className="text-center py-8">
                  <p className="text-muted-foreground mb-4">Nenhuma discussão ainda</p>
                  <Button>Iniciar Discussão</Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </Container>
      </section>
    </div>
  )
}
