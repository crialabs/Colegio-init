'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@kit/ui/tabs"
import Link from "next/link"



const formacoes = {
  medio: [
    {
      id: 1,
      titulo: 'Ensino Médio Regular',
      descricao: 'Formação completa com foco em ENEM e vestibulares.',
    },
    {
      id: 2,
      titulo: 'Ensino Médio com Ênfase em Tecnologia',
      descricao: 'Para estudantes de carreiras exatas e tecnológicas.',
    },
  ],
  tecnico: [
    {
      id: 1,
      titulo: 'Técnico em Informática',
      descricao: 'Programação, bancos de dados e desenvolvimento de sistemas.',
    },
    {
      id: 2,
      titulo: 'Técnico em Eletrotécnica',
      descricao: 'Automação, manutenção e sistemas elétricos industriais.',
    },
  ],
  graduacao: [
    {
      id: 1,
      titulo: 'Análise e Desenvolvimento de Sistemas',
      descricao: 'Tecnologia em desenvolvimento de software.',
    },
    {
      id: 2,
      titulo: 'Administração',
      descricao: 'Formação em gestão e negócios.',
    },
  ],
}

export default function AreasFormacao() {
  return (
    <section className="py-20 px-4 bg-cream-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-charcoal-900">
          Formações pensadas para o mercado
        </h2>
        <p className="text-center text-charcoal-600 mb-12 max-w-2xl mx-auto">
          De cursos técnicos à graduação, com foco em prática e empregabilidade.
        </p>

        <Tabs defaultValue="medio" className="w-full">
          {/* Tab List */}
          <TabsList className="flex gap-4 border-b border-gray-200 mb-8 overflow-x-auto">
            <TabsTrigger
              value="medio"
              className="px-6 py-3 text-lg font-semibold text-charcoal-600 border-b-2 border-transparent data-[state=active]:border-primary-500 data-[state=active]:text-primary-500 hover:text-primary-500 transition"
            >
              Ensino Médio
            </TabsTrigger>
            <TabsTrigger
              value="tecnico"
              className="px-6 py-3 text-lg font-semibold text-charcoal-600 border-b-2 border-transparent data-[state=active]:border-primary-500 data-[state=active]:text-primary-500 hover:text-primary-500 transition"
            >
              Cursos Técnicos
            </TabsTrigger>
            <TabsTrigger
              value="graduacao"
              className="px-6 py-3 text-lg font-semibold text-charcoal-600 border-b-2 border-transparent data-[state=active]:border-primary-500 data-[state=active]:text-primary-500 hover:text-primary-500 transition"
            >
              Graduação
            </TabsTrigger>
          </TabsList>

          {/* Content */}
          {Object.entries(formacoes).map(([key, cursos]) => (
            <TabsContent key={key} value={key}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cursos.map((curso) => (
                  <div
                    key={curso.id}
                    className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition"
                  >
                    <h3 className="text-xl font-bold text-charcoal-900 mb-3">
                      {curso.titulo}
                    </h3>
                    <p className="text-charcoal-600 mb-4">{curso.descricao}</p>
                    <Link
                      href="#"
                      className="text-primary-500 font-semibold hover:text-primary-600"
                    >
                      Saiba mais →
                    </Link>
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
