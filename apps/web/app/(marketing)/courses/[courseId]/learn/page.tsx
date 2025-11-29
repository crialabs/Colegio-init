
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@kit/ui/accordion"
import { Button } from "@kit/ui/button"
import { Separator } from "@kit/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@kit/ui/tabs"
import { CheckCircle2, ChevronLeft, ChevronRight, FileText, MessageCircle, PlayCircle } from "lucide-react"
import Link from "next/link"
import { ScrollArea } from "@kit/ui/scroll-area"
export default function LearnPage({ params }: { params: { courseId: string } }) {
  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] -m-4">
      {/* Top Navigation for Learning Mode */}
      <div className="flex items-center justify-between px-4 py-3 border-b bg-background shrink-0">
        <div className="flex items-center gap-4">
          <Link href={`/dashboard/courses/${params.courseId}`}>
            <Button variant="ghost" size="sm" className="gap-2">
              <ChevronLeft className="h-4 w-4" /> Voltar ao Curso
            </Button>
          </Link>
          <Separator orientation="vertical" className="h-6" />
          <div>
            <h1 className="text-sm font-semibold">Módulo 3: Normas Regulamentadoras</h1>
            <p className="text-xs text-muted-foreground">Aula 2: NR-10 - Segurança em Eletricidade</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            <ChevronLeft className="h-4 w-4 mr-2" /> Anterior
          </Button>
          <Button size="sm" className="bg-coltec-blue hover:bg-coltec-blue/90">
            Próxima <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Main Content Area (Video + Tabs) */}
        <div className="flex-1 flex flex-col overflow-y-auto bg-slate-50/50">
          <div className="w-full bg-black aspect-video flex items-center justify-center text-white">
            <PlayCircle className="h-20 w-20 opacity-50 hover:opacity-100 cursor-pointer transition-opacity" />
          </div>

          <div className="max-w-4xl mx-auto w-full p-6 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-coltec-blue mb-2">
                  Aula 2: NR-10 - Segurança em Instalações e Serviços em Eletricidade
                </h2>
                <p className="text-muted-foreground">
                  Nesta aula, abordaremos os principais pontos da NR-10, focando nas medidas de controle e sistemas
                  preventivos.
                </p>
              </div>
            </div>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList>
                <TabsTrigger value="overview">Visão Geral</TabsTrigger>
                <TabsTrigger value="materials">Materiais</TabsTrigger>
                <TabsTrigger value="comments">Dúvidas e Comentários</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="mt-4 space-y-4">
                <div className="prose max-w-none text-sm text-slate-600">
                  <p>
                    A Norma Regulamentadora No. 10 (NR-10) estabelece os requisitos e condições mínimas objetivando a
                    implementação de medidas de controle e sistemas preventivos, de forma a garantir a segurança e a
                    saúde dos trabalhadores que, direta ou indiretamente, interajam em instalações elétricas e serviços
                    com eletricidade.
                  </p>
                  <h4 className="font-bold text-slate-900 mt-4">Tópicos abordados:</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Objetivo e campo de aplicação</li>
                    <li>Medidas de controle</li>
                    <li>Segurança em projetos</li>
                    <li>Segurança na construção, montagem, operação e manutenção</li>
                  </ul>
                </div>
              </TabsContent>
              <TabsContent value="materials" className="mt-4">
                <div className="grid gap-2">
                  <div className="flex items-center justify-between p-3 border rounded-lg bg-white">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-coltec-blue" />
                      <span className="text-sm font-medium">Resumo NR-10.pdf</span>
                    </div>
                    <Button variant="ghost" size="sm">
                      Baixar
                    </Button>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="comments" className="mt-4">
                <div className="text-center py-8 text-muted-foreground">
                  <MessageCircle className="h-8 w-8 mx-auto mb-2 opacity-20" />
                  <p>Nenhum comentário ainda. Seja o primeiro a perguntar!</p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Right Sidebar - Curriculum */}
        <div className="w-80 border-l bg-background flex flex-col hidden lg:flex">
          <div className="p-4 border-b">
            <h3 className="font-semibold">Conteúdo do Curso</h3>
            <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
              <span>75% Concluído</span>
              <span>30/40 Aulas</span>
            </div>
            <div className="h-1.5 w-full bg-secondary mt-1 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 w-3/4" />
            </div>
          </div>

          <ScrollArea className="flex-1">
            <Accordion type="single" collapsible defaultValue="module-3" className="w-full">
              {[1, 2, 3, 4].map((module) => (
                <AccordionItem key={module} value={`module-${module}`} className="border-b">
                  <AccordionTrigger className="px-4 py-3 hover:bg-slate-50 hover:no-underline">
                    <div className="text-left">
                      <div className="text-xs text-muted-foreground">Módulo {module}</div>
                      <div className="text-sm font-medium truncate w-48">Normas Regulamentadoras</div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="p-0">
                    {[1, 2, 3, 4, 5].map((lesson) => (
                      <button
                        key={lesson}
                        className={`w-full flex items-start gap-3 p-3 text-left hover:bg-slate-50 transition-colors border-l-2 ${
                          module === 3 && lesson === 2
                            ? "bg-coltec-blue/5 border-l-coltec-blue"
                            : "border-l-transparent"
                        }`}
                      >
                        <div className="mt-0.5">
                          {module < 3 || (module === 3 && lesson < 2) ? (
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                          ) : (
                            <PlayCircle
                              className={`h-4 w-4 ${module === 3 && lesson === 2 ? "text-coltec-blue" : "text-slate-300"}`}
                            />
                          )}
                        </div>
                        <div>
                          <div
                            className={`text-sm ${module === 3 && lesson === 2 ? "font-medium text-coltec-blue" : "text-slate-600"}`}
                          >
                            Aula {lesson}:{" "}
                            {lesson === 2 && module === 3 ? "NR-10 - Segurança em Eletricidade" : "Tópico da aula"}
                          </div>
                          <div className="text-xs text-muted-foreground mt-0.5">15 min</div>
                        </div>
                      </button>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollArea>
        </div>
      </div>
    </div>
  )
}
