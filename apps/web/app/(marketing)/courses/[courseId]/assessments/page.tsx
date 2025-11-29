"use client"

import { Button } from "@kit/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@kit/ui/card"
import { BookOpen, Clock, CheckCircle, AlertCircle, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function AssessmentsPage() {
  const assessments = [
    {
      id: 1,
      title: "Quiz: Princípios de Segurança",
      type: "quiz",
      module: "Módulo 1",
      questions: 10,
      timeLimit: 15,
      passingScore: 70,
      status: "completed",
      score: 85,
      attempts: 1,
    },
    {
      id: 2,
      title: "Avaliação Prática: EPIs",
      type: "assignment",
      module: "Módulo 2",
      timeLimit: 30,
      dueDate: "25/11/2024",
      status: "submitted",
      grade: 9.0,
    },
    {
      id: 3,
      title: "Quiz: Normas Regulamentadoras",
      type: "quiz",
      module: "Módulo 3",
      questions: 15,
      timeLimit: 20,
      passingScore: 70,
      status: "available",
      attempts: 0,
    },
    {
      id: 4,
      title: "Trabalho em Grupo: Caso de Estudo",
      type: "assignment",
      module: "Módulo 4",
      dueDate: "30/11/2024",
      status: "pending",
    },
  ]

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6 bg-slate-50/50 min-h-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-coltec-blue">Avaliações</h1>
          <p className="text-muted-foreground">Acompanhe seus quizzes, provas e trabalhos</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Concluídas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">Média: 8.2</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pendentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">1 vence em 3 dias</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Disponíveis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Novas avaliações</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Taxa Aprovação</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-xs text-muted-foreground">Acima da média</p>
          </CardContent>
        </Card>
      </div>

      {/* Assessments List */}
      <div className="space-y-4">
        {assessments.map((assessment) => (
          <Card key={assessment.id} className="hover:shadow-md transition">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-3">
                    {assessment.type === "quiz" ? (
                      <BookOpen className="h-5 w-5 text-coltec-blue mt-1 shrink-0" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-coltec-gold mt-1 shrink-0" />
                    )}
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{assessment.title}</h3>
                      <div className="flex flex-wrap gap-3 mt-2 text-sm text-muted-foreground">
                        <span>{assessment.module}</span>
                        <span>•</span>
                        {assessment.type === "quiz" && (
                          <>
                            <span>{assessment.questions} questões</span>
                            <span>•</span>
                          </>
                        )}
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {assessment.timeLimit}min
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 md:items-end md:min-w-[200px]">
                  {/* Status Badge and Score */}
                  {assessment.status === "completed" && (
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm font-medium text-green-600">Concluída</span>
                      <span className="text-lg font-bold text-coltec-blue">{assessment.score}%</span>
                    </div>
                  )}
                  {assessment.status === "submitted" && (
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm font-medium text-green-600">Entregue</span>
                      <span className="text-lg font-bold text-coltec-gold">{assessment.grade}</span>
                    </div>
                  )}
                  {assessment.status === "available" && (
                    <span className="text-sm px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                      Disponível
                    </span>
                  )}
                  {assessment.status === "pending" && (
                    <div className="text-sm text-right">
                      <p className="font-medium text-amber-600">Vence em {assessment.dueDate}</p>
                    </div>
                  )}

                  {/* Action Button */}
                  {assessment.status === "available" && (
                    <Link href={`/dashboard/courses/[courseId]/assessments/${assessment.id}/attempt`}>
                      <Button size="sm" className="bg-coltec-blue hover:bg-coltec-blue/90 w-full md:w-auto">
                        Iniciar <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  )}
                  {assessment.status === "completed" && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-coltec-blue/20 w-full md:w-auto bg-transparent"
                    >
                      Revisão
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
