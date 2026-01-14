'use client';

import { useState } from 'react';

import Link from 'next/link';

import { Clock, Search, Star, Users } from 'lucide-react';

import { Badge } from '@kit/ui/badge';
import { Button } from '@kit/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@kit/ui/card';
import { Input } from '@kit/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@kit/ui/select';

import { Container } from '~/components/shared/container';
import { SectionHead } from '~/components/shared/section-header';

const CURSOS_DISPONIVES = [
  {
    id: 1,
    titulo: 'Fundamentos de Programação',
    descricao: 'Aprenda os conceitos básicos de programação com Python',
    instrutor: 'Prof. João Silva',
    nivel: 'Iniciante',
    rating: 4.8,
    alunos: 1250,
    duracao: '40h',
    preco: 'Grátis',
    imagem: '/images/courses/python.jpg',
    slug: 'fundamentos-programacao',
  },
  {
    id: 2,
    titulo: 'Desenvolvimento Web Full Stack',
    descricao: 'Crie aplicações web modernas com React e Node.js',
    instrutor: 'Eng. Maria Santos',
    nivel: 'Intermediário',
    rating: 4.9,
    alunos: 2100,
    duracao: '60h',
    preco: 'Pago',
    imagem: '/images/courses/fullstack.jpg',
    slug: 'desenvolvimento-web-fullstack',
  },
  {
    id: 3,
    titulo: 'Machine Learning Avançado',
    descricao: 'Domine algoritmos de ML e IA com Python e TensorFlow',
    instrutor: 'Dr. Carlos Costa',
    nivel: 'Avançado',
    rating: 4.7,
    alunos: 890,
    duracao: '80h',
    preco: 'Pago',
    imagem: '/images/courses/ml.jpg',
    slug: 'machine-learning-avancado',
  },
];

const NIVEIS = ['Todos', 'Iniciante', 'Intermediário', 'Avançado'];
const ORDENACAO = [
  'Relevância',
  'Populares',
  'Melhores Avaliados',
  'Mais Recentes',
];

export default function CursosPage() {
  const [busca, setBusca] = useState('');
  const [nivel, setNivel] = useState('Todos');
  const [ordenacao, setOrdenacao] = useState('Relevância');

  const cursosFiltrados = CURSOS_DISPONIVES.filter((curso) => {
    const matchBusca = curso.titulo.toLowerCase().includes(busca.toLowerCase());
    const matchNivel = nivel === 'Todos' || curso.nivel === nivel;
    return matchBusca && matchNivel;
  });

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section
        className="bg-gradient-to-br from-primary/10 to-transparent py-12 md:py-20"
        aria-label="Cabeçalho do catálogo de cursos"
      >
        <Container>
          <SectionHead
            title="Catálogo de Cursos"
            description="Aprenda novas habilidades com cursos de alta qualidade"
          />
        </Container>
      </section>

      {/* Filters and Course Grid Section */}
      <section className="py-12" aria-label="Lista de cursos disponíveis">
        <Container className="space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Search Input */}
            <div className="relative max-w-md flex-1">
              <Search
                className="absolute left-3 top-2.5 size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                placeholder="Buscar cursos..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                className="pl-9"
                aria-label="Buscar cursos"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Select value={nivel} onValueChange={setNivel}>
                <SelectTrigger className="w-full sm:w-48" aria-label="Filtrar por nível">
                  <SelectValue placeholder="Nível" />
                </SelectTrigger>
                <SelectContent>
                  {NIVEIS.map((n) => (
                    <SelectItem key={n} value={n}>
                      {n}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={ordenacao} onValueChange={setOrdenacao}>
                <SelectTrigger className="w-full sm:w-48" aria-label="Ordenar cursos">
                  <SelectValue placeholder="Ordenar por" />
                </SelectTrigger>
                <SelectContent>
                  {ORDENACAO.map((o) => (
                    <SelectItem key={o} value={o}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Course Grid */}
          {cursosFiltrados.length > 0 ? (
            <div
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              role="list"
            >
              {cursosFiltrados.map((curso) => (
                <Link
                  key={curso.id}
                  href={`/cursos/${curso.slug}`}
                  className="group"
                  role="listitem"
                >
                  <Card className="h-full cursor-pointer overflow-hidden transition-shadow hover:shadow-lg">
                    <div
                      className="relative h-40 bg-muted"
                      role="img"
                      aria-label={`Imagem do curso ${curso.titulo}`}
                    />

                    <CardHeader className="pb-3">
                      <div className="mb-2 flex items-start justify-between gap-2">
                        <Badge variant="outline">{curso.nivel}</Badge>
                        <div className="flex items-center gap-1">
                          <Star
                            className="size-3 fill-yellow-400 text-yellow-400"
                            aria-hidden="true"
                          />
                          <span className="text-xs font-semibold">
                            {curso.rating}
                          </span>
                        </div>
                      </div>

                      <CardTitle className="line-clamp-2 text-base">
                        {curso.titulo}
                      </CardTitle>
                      <CardDescription className="text-xs">
                        {curso.instrutor}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="line-clamp-2 text-xs text-muted-foreground">
                        {curso.descricao}
                      </p>

                      <div className="space-y-2 border-t pt-3">
                        <div className="flex items-center gap-2 text-xs">
                          <Users className="size-3" aria-hidden="true" />
                          <span>{curso.alunos}+ alunos</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <Clock className="size-3" aria-hidden="true" />
                          <span>{curso.duracao}</span>
                        </div>
                      </div>

                      <Button className="w-full" size="sm">
                        {curso.preco === 'Grátis'
                          ? 'Inscrever-se'
                          : 'Ver Detalhes'}
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border bg-muted/40 p-8 text-center">
              <p className="text-muted-foreground">
                Nenhum curso encontrado.
              </p>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
