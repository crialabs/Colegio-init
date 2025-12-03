'use client';

import { useEffect, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { Pause, Play } from 'lucide-react';

import { Badge } from '@kit/ui/badge';
import { Button } from '@kit/ui/button';
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@kit/ui/carousel';

interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  cta: {
    text: string;
    href: string;
  };
  badge?: string;
}

const slides: HeroSlide[] = [
  {
    id: '1',
    title: 'Transforme seu futuro',
    subtitle: 'com educação de qualidade',
    description:
      'Descubra cursos técnicos, superiores e de pós-graduação que vão impulsionar sua carreira profissional.',
    image: '/images/hero-1.jpg',
    cta: {
      text: 'Explorar Cursos',
      href: '/cursos',
    },
    badge: 'Matrículas Abertas',
  },
  {
    id: '2',
    title: 'Tecnologia e Inovação',
    subtitle: 'para o mercado de trabalho',
    description:
      'Prepare-se para as profissões do futuro com nossos cursos de tecnologia e desenvolvimento.',
    image: '/images/hero-2.jpg',
    cta: {
      text: 'Ver Cursos de TI',
      href: '/cursos?area=tecnologia',
    },
    badge: 'Novos Cursos',
  },
  {
    id: '3',
    title: 'Saúde e Bem-estar',
    subtitle: 'cuidando de pessoas',
    description:
      'Forme-se na área da saúde e faça a diferença na vida das pessoas com nossos cursos especializados.',
    image: '/images/hero-3.jpg',
    cta: {
      text: 'Cursos de Saúde',
      href: '/cursos?area=saude',
    },
    badge: 'Alta Empregabilidade',
  },
];

export function Hero() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => setSelectedIndex(api.selectedScrollSnap());
    onSelect();
    api.on('select', onSelect);
    api.on('reInit', onSelect);

    return () => {
      api.off('select', onSelect);
      api.off('reInit', onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api || !isPlaying) return;

    const id = setInterval(() => api.scrollNext(), 5000);
    return () => clearInterval(id);
  }, [api, isPlaying]);

  const togglePlayPause = () => setIsPlaying((v) => !v);

  return (
    <section className="relative h-[600px] overflow-hidden md:h-[700px]">
      <Carousel setApi={setApi} className="h-full">
        <CarouselContent className="h-full">
          {slides.map((slide) => (
            <CarouselItem key={slide.id}>
              <div className="relative h-[600px] md:h-[700px]">
                <Image
                  src={slide.image || '/placeholder.svg'}
                  alt={slide.title}
                  className="h-full w-full object-cover"
                  fill
                />
                <div className="absolute inset-0 bg-black/40" />

                <div className="relative z-10 flex h-full items-center">
                  <div className="container mx-auto px-4">
                    <div className="max-w-3xl text-white">
                      {slide.badge && (
                        <Badge className="bg-primary/90 hover:bg-primary text-primary-foreground mb-4">
                          {slide.badge}
                        </Badge>
                      )}

                      <h1 className="mb-4 text-4xl leading-tight font-bold text-white md:text-6xl">
                        {slide.title}
                        <br />
                        <span className="text-primary">{slide.subtitle}</span>
                      </h1>

                      <p className="mb-8 max-w-2xl text-xl leading-relaxed text-white/90">
                        {slide.description}
                      </p>

                      <Link href={slide.cta.href}>
                        <Button size="lg" className="px-8 py-6 text-lg">
                          {slide.cta.text}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 transform">
          <div className="flex items-center gap-4 rounded-full bg-black/20 px-4 py-2 backdrop-blur-sm">
            <Button
              variant="ghost"
              size="sm"
              onClick={togglePlayPause}
              className="text-white hover:bg-white/20"
              aria-label={
                isPlaying ? 'Pausar slideshow' : 'Reproduzir slideshow'
              }
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </Button>

            <div className="flex gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => api?.scrollTo(idx)}
                  type="button"
                  className={`h-2 w-2 rounded-full transition-all ${
                    idx === selectedIndex ? 'w-8 bg-white' : 'bg-white/50'
                  }`}
                  aria-label={`Ir para slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        <CarouselPrevious
          variant="ghost"
          size="sm"
          className="text-white hover:bg-white/20"
          aria-label="Slide anterior"
        />
        <CarouselNext
          variant="ghost"
          size="sm"
          className="text-white hover:bg-white/20"
          aria-label="Próximo slide"
        />
      </Carousel>
    </section>
  );
}
