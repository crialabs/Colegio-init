import { Suspense } from 'react';
import { PageBody, PageHeader } from '@kit/ui/page';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@kit/ui/card';
import { Badge } from '@kit/ui/badge';
import { Button } from '@kit/ui/button';
import { BookOpen, Clock, Users, DollarSign } from 'lucide-react';


export default function CoursesPage() {
  return (
    <>
      <PageHeader
        title="Cursos"
        description="Explore nossos cursos disponíveis no COLTEC"
      />

      <PageBody>
        <Suspense fallback={<CoursesPageSkeleton />}>
          <CoursesContent />
        </Suspense>
      </PageBody>
    </>
  );
}

async function CoursesContent() {
  const courses = [
    {
      id: 1,
      title: 'Curso de Matemática',
      shortDescription: 'Aprenda matemática básica e avançada.',
      isActive: true,
      workloadHours: 40,
      maxStudents: 30,
      modality: 'Presencial',
      courseCode: 'MAT101',
    },
    {
      id: 2,
      title: 'Curso de Física',
      shortDescription: 'Fundamentos da física para o ensino médio.',
      isActive: false,
      workloadHours: 35,
      maxStudents: 25,
      modality: 'Online',
      courseCode: 'FIS201',
    },
    {
      id: 3,
      title: 'Curso de Programação',
      shortDescription: 'Aprenda programação com JavaScript.',
      isActive: true,
      workloadHours: 45,
      maxStudents: 35,
      modality: 'Presencial',
      courseCode: 'PROG101',
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <Card key={course.id} className="group hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge variant={course.isActive ? "default" : "secondary"}>
                {course.isActive ? "Ativo" : "Inativo"}
              </Badge>
              <BookOpen className="h-5 w-5 text-muted-foreground" />
            </div>
            <CardTitle className="line-clamp-2">{course.title}</CardTitle>
            <CardDescription className="line-clamp-3">
              {course.shortDescription}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{course.workloadHours}h</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span>Máx. {course.maxStudents}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <Badge variant="outline">{course.modality}</Badge>
              <span className="text-sm text-muted-foreground">
                {course.courseCode}
              </span>
            </div>

            <Button className="w-full" variant="outline">
              Ver Detalhes
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function CoursesPageSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <Card key={i} className="animate-pulse">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="h-5 w-16 bg-muted rounded" />
              <div className="h-5 w-5 bg-muted rounded" />
            </div>
            <div className="h-6 w-3/4 bg-muted rounded" />
            <div className="space-y-2">
              <div className="h-4 w-full bg-muted rounded" />
              <div className="h-4 w-2/3 bg-muted rounded" />
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="h-4 w-16 bg-muted rounded" />
              <div className="h-4 w-20 bg-muted rounded" />
            </div>
            <div className="flex items-center justify-between">
              <div className="h-5 w-20 bg-muted rounded" />
              <div className="h-4 w-16 bg-muted rounded" />
            </div>
            <div className="h-9 w-full bg-muted rounded" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
