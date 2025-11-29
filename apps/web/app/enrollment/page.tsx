"use client"


import { BookOpen, Search, Star, Users, Clock } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { Input } from "@kit/ui/input"
import { Button } from "@kit/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@kit/ui/card"

export default function EnrollmentPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [, _setFilter] = useState<"all" | "available" | "enrolled">("all")

  const availableCourses = [
    {
      id: 1,
      title: "Segurança do Trabalho Avançado",
      description: "Aprenda normas regulamentadoras e procedimentos avançados de segurança",
      category: "Segurança",
      instructor: "Prof. Carlos Silva",
      rating: 4.8,
      students: 342,
      hours: 40,
      modules: 8,
      startDate: "01/12/2024",
      enrolled: false,
    },
    {
      id: 2,
      title: "Eletrônica Digital Aplicada",
      description: "Conceitos fundamentais de eletrônica e circuitos digitais na prática",
      category: "Eletrônica",
      instructor: "Prof. João Santos",
      rating: 4.6,
      students: 287,
      hours: 45,
      modules: 10,
      startDate: "08/12/2024",
      enrolled: false,
    },
    {
      id: 3,
      title: "Gestão de Projetos Industriais",
      description: "Metodologias e ferramentas para gestão eficiente de projetos",
      category: "Gestão",
      instructor: "Profa. Marina Costa",
      rating: 4.7,
      students: 198,
      hours: 35,
      modules: 7,
      startDate: "15/12/2024",
      enrolled: false,
    },
    {
      id: 4,
      title: "Automatização Industrial",
      description: "Sistemas de automação e controle de processos industriais",
      category: "Automação",
      instructor: "Prof. Ricardo Oliveira",
      rating: 4.9,
      students: 156,
      hours: 50,
      modules: 12,
      startDate: "22/12/2024",
      enrolled: false,
    },
  ]

  const filteredCourses = availableCourses.filter(
    (course) =>
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6 bg-slate-50/50 min-h-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-coltec-blue">Catálogo de Cursos</h1>
          <p className="text-muted-foreground">Explore e matricule-se em novos cursos</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Buscar cursos..."
            className="pl-10 border-slate-200"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {["Segurança", "Eletrônica", "Gestão", "Automação"].map((cat) => (
            <Button
              key={cat}
              variant="outline"
              className="border-slate-200 hover:border-coltec-blue/50 text-sm bg-transparent"
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {filteredCourses.map((course) => (
          <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
            <div className="h-40 bg-gradient-to-br from-coltec-blue/10 to-coltec-gold/10 flex items-center justify-center p-6">
              <BookOpen className="h-16 w-16 text-coltec-blue/30" />
            </div>

            <CardHeader className="flex-1">
              <div className="flex justify-between items-start gap-2 mb-2">
                <div className="flex-1">
                  <div className="inline-block px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold mb-2">
                    {course.category}
                  </div>
                  <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
                </div>
              </div>
              <CardDescription className="line-clamp-2 text-sm">{course.description}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Course Info */}
              <div className="grid grid-cols-2 gap-3 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-coltec-gold" />
                  <span>{course.students} alunos</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-coltec-gold" />
                  <span>{course.hours}h</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{course.rating}</span>
                </div>
                <div className="text-slate-600">
                  <span>{course.modules} módulos</span>
                </div>
              </div>

              {/* Instructor */}
              <div className="border-t pt-3">
                <p className="text-xs text-slate-500">Instrutor</p>
                <p className="text-sm font-medium">{course.instructor}</p>
              </div>

              {/* Start Date */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Inicia em:</span>
                <span className="font-semibold text-coltec-blue">{course.startDate}</span>
              </div>

              {/* Enroll Button */}
              <Link href={`/dashboard/enrollment/${course.id}/confirm`} className="block">
                <Button className="w-full bg-coltec-blue hover:bg-coltec-blue/90">Matricular-se</Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
