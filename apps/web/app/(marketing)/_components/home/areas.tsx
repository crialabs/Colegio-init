'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@kit/ui/tabs"
import Link from "next/link"

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@kit/ui/tabs';

import { Section } from '../section';

const formacoes = {
  medio: [
    {
      id: 1,
      titulo: 'Ensino Médio Regular',
      descricao: 'Formação completa com foco em ENEM e vestibulares.',
      href: '/cursos/ensino-medio-regular',
    },
    {
      id: 2,
      titulo: 'Ensino Médio com Ênfase em Tecnologia',
      descricao: 'Para estudantes de carreiras exatas e tecnológicas.',
      href: '/cursos/ensino-medio-tecnologia',
    },
  ],
  tecnico: [
    {
      id: 1,
      titulo: 'Técnico em Informática',
      descricao: 'Programação, bancos de dados e desenvolvimento de sistemas.',
      href: '/cursos/tecnico-informatica',
    },
    {
      id: 2,
      titulo: 'Técnico em Eletrotécnica',
      descricao: 'Automação, manutenção e sistemas elétricos industriais.',
      href: '/cursos/tecnico-eletrotecnica',
    },
  ],
  graduacao: [
    {
      id: 1,
      titulo: 'Análise e Desenvolvimento de Sistemas',
      descricao: 'Tecnologia em desenvolvimento de software.',
      href: '/cursos/ads',
    },
    {
      id: 2,
      titulo: 'Administração',
      descricao: 'Formação em gestão e negócios.',
      href: '/cursos/administracao',
    },
  ],
};

export default function AreasFormacao() {
  return (
    <Section className="bg-muted/30">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-4 text-center text-4xl font-bold">
          Formações pensadas para o mercado
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
          De cursos técnicos à graduação, com foco em prática e
          empregabilidade.
        </p>

        <Tabs defaultValue="medio" className="w-full">
          <TabsList className="mb-8 flex gap-4 overflow-x-auto border-b">
            <TabsTrigger
              value="medio"
              className="border-b-2 border-transparent px-6 py-3 text-lg font-semibold transition data-[state=active]:border-primary data-[state=active]:text-primary hover:text-primary"
            >
              Ensino Médio
            </TabsTrigger>
            <TabsTrigger
              value="tecnico"
              className="border-b-2 border-transparent px-6 py-3 text-lg font-semibold transition data-[state=active]:border-primary data-[state=active]:text-primary hover:text-primary"
            >
              Cursos Técnicos
            </TabsTrigger>
            <TabsTrigger
              value="graduacao"
              className="border-b-2 border-transparent px-6 py-3 text-lg font-semibold transition data-[state=active]:border-primary data-[state=active]:text-primary hover:text-primary"
            >
              Graduação
            </TabsTrigger>
          </TabsList>

          {Object.entries(formacoes).map(([key, cursos]) => (
            <TabsContent key={key} value={key}>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {cursos.map((curso) => (
                  <Link
                    key={curso.id}
                    href={curso.href}
                    className="group rounded-lg border bg-card p-6 transition hover:shadow-lg"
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
    </Section>
  );
}
