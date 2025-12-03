
import { Avatar, AvatarImage, AvatarFallback } from "@kit/ui/avatar"
import { Button } from "@kit/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@kit/ui/card"
import { Progress } from "@kit/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@kit/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@kit/ui/accordion"
import { PlayCircle, CheckCircle2, Clock, FileText, Download, Lock, Trophy, Share2 } from "lucide-react"
import Link from "next/link"
import { SectionHead } from "~/components/shared/section-header"
import { Container } from "~/components/shared/container"
import Heerobg from "~/components/shared/herov2 copy"

export default function CourseDetailsPage({ params }: { params: { courseId: string } }) {
  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto w-full">
      <Container>
      <SectionHead title="Segurança do Trabalho e Normas Regulamentadoras" centered={true} />
      </Container>

      {/* Hero Section */}
      <div className="relative rounded-xl overflow-hidden bg-coltec-blue primary/10">
        <div className="absolute inset-0 bg-gradient-to-r from-coltec-blue to-coltec-blue/50 z-10" />
        <div className="relative z-20 p-6 md:p-10 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-2">
              <div className="bg-coltec-gold text-coltec-blue px-3 py-1 rounded-full text-sm font-medium hover:bg-coltec-gold/90">
                Segurança
              </div>
              <span className="text-sm primary/20 flex items-center gap-1">
                <Clock className="h-3 w-3" /> 40 horas
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">Segurança do Trabalho e Normas Regulamentadoras</h1>
            <p className="bg-primary-foreground text-lg">
              Aprenda as principais NRs e como aplicar as melhores práticas de segurança no ambiente industrial.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <Link href={`/courses/${params.courseId}/learn`}>
                <Button size="lg" className="bg-coltec-gold text-coltec-blue hover:bg-coltec-gold/90 font-semibold">
                  <PlayCircle className="mr-2 h-5 w-5" /> Continuar Curso
                </Button>
              </Link>
              <Button variant="outline" className="text-white border-white/20 hover:bg-white/10 bg-transparent">
                <Share2 className="mr-2 h-4 w-4" /> Compartilhar
              </Button>
            </div>
          </div>

          <Card className="w-full md:w-80 bg-white/10 border-white/20 backdrop-blur-sm text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Seu Progresso</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-end justify-between">
                <span className="text-3xl font-bold">75%</span>
                <span className="text-sm text-slate-300">30/40 aulas</span>
              </div>
              <Progress value={75} className="h-2 bg-white/20" />
              <div className="pt-2 flex flex-col gap-2 text-sm text-slate-200">
                <div className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-coltec-gold" />
                  <span>Certificado ao completar</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-400" />
                  <span>Acesso vitalício</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="md:col-span-2 space-y-6">
          <Tabs defaultValue="modules" className="w-full">
            <TabsList className="w-full justify-start bg-transparent border-b rounded-none h-auto p-0 space-x-6">
              <TabsTrigger
                value="modules"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-coltec-blue data-[state=active]:shadow-none px-0 py-2"
              >
                Conteúdo do Curso
              </TabsTrigger>
              <TabsTrigger
                value="about"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-coltec-blue data-[state=active]:shadow-none px-0 py-2"
              >
                Sobre
              </TabsTrigger>
              <TabsTrigger
                value="instructor"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-coltec-blue data-[state=active]:shadow-none px-0 py-2"
              >
                Instrutor
              </TabsTrigger>
            </TabsList>

            <TabsContent value="modules" className="pt-6">
              <Accordion type="single" collapsible defaultValue="module-3" className="w-full space-y-4">
                {[1, 2, 3, 4].map((module) => (
                  <AccordionItem key={module} value={`module-${module}`} className="border rounded-lg px-4 bg-white">
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex flex-col items-start text-left">
                        <span className="text-sm text-muted-foreground font-normal">Módulo {module}</span>
                        <span className="font-semibold">Introdução e Conceitos Fundamentais</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-2 pb-4">
                      <div className="flex flex-col gap-2">
                        {[1, 2, 3].map((lesson) => (
                          <Link
                            key={lesson}
                            href={`/dashboard/courses/${params.courseId}/learn`}
                            className="flex items-center justify-between p-3 rounded-md hover:bg-slate-50 group"
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`p-1.5 rounded-full ${module < 3 ? "bg-green-100 text-green-600" : "bg-slate-100 text-slate-500"}`}
                              >
                                {module < 3 ? <CheckCircle2 className="h-4 w-4" /> : <PlayCircle className="h-4 w-4" />}
                              </div>
                              <div className="flex flex-col">
                                <span className="text-sm font-medium group-hover:text-coltec-blue transition-colors">
                                  Aula {lesson}: Histórico da Segurança
                                </span>
                                <span className="text-xs text-muted-foreground">Video • 10 min</span>
                              </div>
                            </div>
                            {module > 3 && <Lock className="h-4 w-4 text-muted-foreground" />}
                          </Link>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>

            <TabsContent value="about" className="pt-6 space-y-4">
              <h3 className="text-lg font-semibold">O que você vai aprender</h3>
              <p className="text-muted-foreground leading-relaxed">
                Este curso tem como objetivo capacitar os profissionais para atuar na prevenção de acidentes e doenças
                decorrentes do trabalho, de modo a tornar compatível permanentemente o trabalho com a preservação da
                vida e a promoção da saúde do trabalhador.
              </p>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Materiais de Apoio</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <a href="#" className="flex items-center gap-3 p-2 rounded-md hover:bg-slate-50 transition-colors">
                <div className="bg-red-100 text-red-600 p-2 rounded">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Apostila Completa.pdf</p>
                  <p className="text-xs text-muted-foreground">2.5 MB</p>
                </div>
                <Download className="h-4 w-4 text-muted-foreground" />
              </a>
              <a href="#" className="flex items-center gap-3 p-2 rounded-md hover:bg-slate-50 transition-colors">
                <div className="bg-blue-100 text-blue-600 p-2 rounded">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Lista de Exercícios.pdf</p>
                  <p className="text-xs text-muted-foreground">1.2 MB</p>
                </div>
                <Download className="h-4 w-4 text-muted-foreground" />
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Instrutor</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback>CM</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">Eng. Carlos Mendes</p>
                <p className="text-xs text-muted-foreground">Especialista em Seg. do Trabalho</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
