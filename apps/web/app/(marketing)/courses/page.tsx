
import { Button } from "@kit/ui/button"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@kit/ui/card"
import { Input } from "@kit/ui/input"
import { Progress } from "@kit/ui/progress"
import { Badge } from "@kit/ui/badge"
import { BookOpen, Clock, MoreHorizontal, Search } from "lucide-react"

import Link from "next/link"

export default function CoursesPage() {
  const courses = [
    {
      id: 1,
      title: "Segurança do Trabalho",
      instructor: "Eng. Carlos Mendes",
      category: "Segurança",
      progress: 75,
      totalHours: 40,
      image: "/placeholder.svg?key=security",
    },
    {
      id: 2,
      title: "Eletrônica Digital",
      instructor: "Prof. Ana Souza",
      category: "Eletrônica",
      progress: 30,
      totalHours: 60,
      image: "/placeholder.svg?key=electronics",
    },
    {
      id: 3,
      title: "Gestão Industrial",
      instructor: "Adm. Roberto Lima",
      category: "Gestão",
      progress: 10,
      totalHours: 35,
      image: "/placeholder.svg?key=management",
    },
    {
      id: 4,
      title: "Desenho Técnico",
      instructor: "Arq. Julia Costa",
      category: "Projetos",
      progress: 0,
      totalHours: 45,
      image: "/placeholder.svg?key=design",
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-coltec-blue">Meus Cursos</h1>
          <p className="text-muted-foreground">Gerencie seu aprendizado e continue de onde parou.</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar cursos..." className="pl-8" />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {courses.map((course) => (
          <Card key={course.id} className="flex flex-col overflow-hidden hover:shadow-lg transition-all group">
            <div className="relative aspect-video bg-slate-100 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center text-slate-300 bg-slate-200">
                <BookOpen className="h-12 w-12" />
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Link href={`/dashboard/courses/${course.id}`}>
                  <Button variant="secondary" className="rounded-full">
                    Ver Detalhes
                  </Button>
                </Link>
              </div>
            </div>
            <CardHeader className="p-4 pb-2">
              <div className="flex justify-between items-start mb-2">
                <Badge variant="outline" className="text-xs font-normal">
                  {course.category}
                </Badge>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
              <CardTitle className="text-base line-clamp-2 leading-tight">
                <Link href={`/dashboard/courses/${course.id}`} className="hover:underline">
                  {course.title}
                </Link>
              </CardTitle>
              <p className="text-xs text-muted-foreground">{course.instructor}</p>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex-1 flex flex-col justify-end gap-3">
              <div className="flex items-center text-xs text-muted-foreground gap-2">
                <Clock className="h-3 w-3" /> {course.totalHours}h totais
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span>Progresso</span>
                  <span>{course.progress}%</span>
                </div>
                <Progress value={course.progress} className="h-1.5" />
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0">
              <Link href={`/courses/${course.id}/learn`} className="w-full">
                <Button className="w-full bg-coltec-blue hover:bg-coltec-blue/90" size="sm">
                  {course.progress > 0 ? "Continuar" : "Iniciar Curso"}
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
