"use client"


import { BookOpen, Users, Clock, Zap, CheckCircle } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Button } from "@kit/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@kit/ui/card"

export default function EnrollmentConfirmPage() {
  const params = useParams()
  const _courseId = params.courseId
  const [isEnrolling, setIsEnrolling] = useState(false)
  const [enrolled, setEnrolled] = useState(false)

  const course = {
    title: "Segurança do Trabalho Avançado",
    description: "Aprenda normas regulamentadoras e procedimentos avançados de segurança",
    instructor: "Prof. Carlos Silva",
    hours: 40,
    modules: 8,
    startDate: "01/12/2024",
    rating: 4.8,
    students: 342,
    price: 0, // Free course
  }

  const handleEnroll = async () => {
    setIsEnrolling(true)
    setTimeout(() => {
      setEnrolled(true)
    }, 1500)
  }

  if (enrolled) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50/50 px-4 py-6">
        <Card className="w-full max-w-md border-0 shadow-lg">
          <CardContent className="pt-12 pb-8 text-center space-y-6">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-coltec-blue">Parabéns!</h2>
              <p className="text-slate-600 mt-2">Você foi matriculado com sucesso</p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800 font-medium">{course.title}</p>
              <p className="text-xs text-blue-700 mt-1">Acesso disponível a partir de {course.startDate}</p>
            </div>

            <div className="space-y-3 pt-4">
              <Link href="/dashboard" className="block">
                <Button className="w-full bg-coltec-blue hover:bg-coltec-blue/90">Voltar ao Dashboard</Button>
              </Link>
              <Link href="/dashboard/courses" className="block">
                <Button variant="outline" className="w-full border-coltec-blue text-coltec-blue bg-transparent">
                  Ver Meus Cursos
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50/50 px-4 py-6">
      <div className="w-full max-w-2xl space-y-6">
        {/* Course Summary */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-coltec-blue/5 to-coltec-gold/5 border-b">
            <CardTitle className="text-2xl text-coltec-blue">{course.title}</CardTitle>
            <p className="text-sm text-slate-600 mt-2">{course.description}</p>
          </CardHeader>

          <CardContent className="pt-6 space-y-6">
            {/* Course Details */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Instrutor</p>
                  <p className="font-semibold">{course.instructor}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Avaliação</p>
                  <p className="font-semibold">{course.rating} ⭐</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-coltec-blue" />
                  <span className="font-medium">{course.modules} módulos</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-coltec-blue" />
                  <span className="font-medium">{course.hours} horas de conteúdo</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-coltec-blue" />
                  <span className="font-medium">{course.students} alunos matriculados</span>
                </div>
              </div>
            </div>

            {/* What You'll Learn */}
            <div className="border-t pt-6">
              <h3 className="font-semibold mb-3">O que você aprenderá</h3>
              <ul className="space-y-2">
                {[
                  "Normas regulamentadoras brasileiras (NR-1 a NR-36)",
                  "Identificação e análise de riscos ocupacionais",
                  "Procedimentos de emergência e resposta a incidentes",
                  "Equipamentos de proteção individual (EPIs) e coletivos (EPCs)",
                  "Auditorias e conformidade legal",
                  "Comunicação e treinamento em segurança",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                    <span className="text-sm text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Important Info */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex gap-3">
                <Zap className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-sm text-amber-800">
                  <p className="font-semibold mb-1">Importante</p>
                  <p>
                    Este é um curso gratuito com acesso vitalício. Você pode iniciar quando quiser após se matricular.
                  </p>
                </div>
              </div>
            </div>

            {/* Terms Agreement */}
            <div className="space-y-3 border-t pt-6">
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="mt-1 w-4 h-4 accent-coltec-blue" />
                <span className="text-sm text-slate-700">
                  Concordo com os <span className="text-coltec-blue font-semibold">Termos de Serviço</span> e{" "}
                  <span className="text-coltec-blue font-semibold">Política de Privacidade</span>
                </span>
              </label>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Link href="/dashboard/enrollment" className="flex-1">
                <Button variant="outline" className="w-full border-slate-200 bg-transparent">
                  Cancelar
                </Button>
              </Link>
              <Button
                onClick={handleEnroll}
                disabled={isEnrolling}
                className="flex-1 bg-coltec-blue hover:bg-coltec-blue/90"
              >
                {isEnrolling ? "Matriculando..." : "Confirmar Matrícula"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
