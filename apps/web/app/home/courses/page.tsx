import { Suspense } from 'react';
import { PageBody, PageHeader } from '@kit/ui/page';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@kit/ui/card';
import { Badge } from '@kit/ui/badge';
import { Button } from '@kit/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@kit/ui/tabs';
import { UserPlus, Calendar, Clock, Users, DollarSign, CheckCircle } from 'lucide-react';

export default function EnrollmentPage() {
  return (
    <>
      <PageHeader
        title="Matrículas"
        description="Gerencie suas matrículas e explore novos cursos"
      />

      <PageBody>
        <Suspense fallback={<EnrollmentPageSkeleton />}>
          <EnrollmentContent />
        </Suspense>
      </PageBody>
    </>
  );
}

async function EnrollmentContent() {
  const enrollmentData = await getMockEnrollmentData();

  return (
    <Tabs defaultValue="current" className="space-y-6">
      <TabsList>
        <TabsTrigger value="current">Matrículas Atuais</TabsTrigger>
        <TabsTrigger value="available">Cursos Disponíveis</TabsTrigger>
        <TabsTrigger value="history">Histórico</TabsTrigger>
      </TabsList>

      <TabsContent value="current" className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          {enrollmentData.current.map((enrollment) => (
            <Card key={enrollment.id} className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base">{enrollment.courseTitle}</CardTitle>
                    <CardDescription>{enrollment.program}</CardDescription>
                  </div>
                  <Badge variant={getEnrollmentStatusVariant(enrollment.status)}>
                    {enrollment.status}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>Início: {formatDate(enrollment.startDate)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{enrollment.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>Turma {enrollment.group}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <UserPlus className="h-4 w-4 text-muted-foreground" />
                    <span>{enrollment.instructor}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">
                    Acessar Curso
                  </Button>
                  <Button size="sm" variant="outline">
                    Detalhes
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="available" className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {enrollmentData.available.map((course) => (
            <Card key={course.id} className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="outline">{course.department}</Badge>
                  {course.isPopular && (
                    <Badge variant="secondary">Popular</Badge>
                  )}
                </div>
                <CardTitle className="text-base line-clamp-2">{course.title}</CardTitle>
                <CardDescription className="line-clamp-3">
                  {course.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{formatDate(course.nextStart)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>{course.enrolledStudents}/{course.maxStudents}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    <span>{course.price}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1"
                    disabled={course.enrolledStudents >= course.maxStudents}
                  >
                    {course.enrolledStudents >= course.maxStudents ? 'Lotado' : 'Matricular-se'}
                  </Button>
                  <Button size="sm" variant="outline">
                    Info
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="history" className="space-y-6">
        <div className="space-y-4">
          {enrollmentData.history.map((record) => (
            <Card key={record.id}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <CheckCircle className="h-8 w-8 text-green-500" />
                    <div>
                      <h4 className="font-semibold">{record.courseTitle}</h4>
                      <p className="text-sm text-muted-foreground">{record.program}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(record.startDate)} - {formatDate(record.endDate)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="default">Concluído</Badge>
                    <p className="text-sm font-medium mt-1">Nota: {record.finalGrade}</p>
                    <p className="text-xs text-muted-foreground">
                      Frequência: {record.attendance}%
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
}

function getEnrollmentStatusVariant(status: string) {
  switch (status) {
    case 'Ativo': return 'default';
    case 'Em Progresso': return 'secondary';
    case 'Suspenso': return 'destructive';
    case 'Concluído': return 'outline';
    default: return 'outline';
  }
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(date);
}

// Mock data - replace with actual queries
async function getMockEnrollmentData() {
  return {
    current: [
      {
        id: '1',
        courseTitle: 'Fundamentos de Administração',
        program: 'Técnico em Administração',
        status: 'Ativo',
        startDate: new Date('2024-02-01'),
        duration: '6 meses',
        group: 'A',
        instructor: 'Prof. Maria Santos',
      },
      {
        id: '2',
        courseTitle: 'Processos Produtivos',
        program: 'Engenharia de Produção',
        status: 'Em Progresso',
        startDate: new Date('2024-01-15'),
        duration: '4 meses',
        group: 'B',
        instructor: 'Prof. João Silva',
      },
    ],
    available: [
      {
        id: '1',
        title: 'Gestão de Qualidade',
        description: 'Aprenda sobre controle de qualidade, certificações ISO e melhoria contínua.',
        department: 'Administração',
        nextStart: new Date('2024-03-01'),
        duration: '3 meses',
        enrolledStudents: 18,
        maxStudents: 25,
        price: 'R$ 450,00',
        isPopular: true,
      },
      {
        id: '2',
        title: 'Anatomia Aplicada',
        description: 'Estudo detalhado dos sistemas do corpo humano com foco em aplicações práticas.',
        department: 'Saúde',
        nextStart: new Date('2024-03-15'),
        duration: '5 meses',
        enrolledStudents: 12,
        maxStudents: 20,
        price: 'R$ 680,00',
        isPopular: false,
      },
      {
        id: '3',
        title: 'Desenvolvimento Web',
        description: 'Criação de aplicações web modernas usando tecnologias atuais.',
        department: 'Tecnologia',
        nextStart: new Date('2024-02-20'),
        duration: '6 meses',
        enrolledStudents: 22,
        maxStudents: 22,
        price: 'R$ 890,00',
        isPopular: true,
      },
    ],
    history: [
      {
        id: '1',
        courseTitle: 'Introdução à Enfermagem',
        program: 'Técnico em Enfermagem',
        startDate: new Date('2023-08-01'),
        endDate: new Date('2023-12-15'),
        finalGrade: 9.2,
        attendance: 96,
      },
      {
        id: '2',
        courseTitle: 'Matemática Aplicada',
        program: 'Engenharia de Produção',
        startDate: new Date('2023-03-01'),
        endDate: new Date('2023-07-30'),
        finalGrade: 8.7,
        attendance: 94,
      },
    ],
  };
}

function EnrollmentPageSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex space-x-1">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-10 w-32 bg-muted rounded animate-pulse" />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="flex justify-between">
                <div className="space-y-2">
                  <div className="h-5 w-32 bg-muted rounded" />
                  <div className="h-4 w-24 bg-muted rounded" />
                </div>
                <div className="h-5 w-16 bg-muted rounded" />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="h-4 w-20 bg-muted rounded" />
                <div className="h-4 w-16 bg-muted rounded" />
                <div className="h-4 w-18 bg-muted rounded" />
                <div className="h-4 w-22 bg-muted rounded" />
              </div>
              <div className="flex gap-2">
                <div className="h-8 flex-1 bg-muted rounded" />
                <div className="h-8 w-16 bg-muted rounded" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
