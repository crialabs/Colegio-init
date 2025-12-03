// app/_components/sections/Hero.tsx
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Button } from '@kit/ui/button'
import { Container } from './container'


interface HeroProps {
  title: string
  description: string
  image?: string
  cta1?: { label: string; href: string }
  cta2?: { label: string; href: string }
  stats?: Array<{ label: string; value: string }>
}

export function Herov2({
  title,
  description,
  image,
  cta1,
  cta2,
  stats,
}: HeroProps) {
  return (
    <section className="relative py-16 md:py-24 lg:py-32 bg-gradient-to-br from-primary/5 to-transparent">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20 items-center">
          {/* Conteúdo */}
          <div className="space-y-6">
            <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="text-balance text-base text-muted-foreground md:text-lg">
              {description}
            </p>

            {/* CTAs */}
            {(cta1 || cta2) && (
              <div className="flex flex-col gap-3 sm:flex-row">
                {cta1 && (
                  <Button size="lg" asChild>
                    <Link href={cta1.href}>
                      {cta1.label}
                      <ArrowRight className="ml-2 size-4" />
                    </Link>
                  </Button>
                )}
                {cta2 && (
                  <Button size="lg" asChild variant="outline">
                    <Link href={cta2.href}>{cta2.label}</Link>
                  </Button>
                )}
              </div>
            )}

            {/* Stats */}
            {stats && (
              <div className="flex flex-wrap gap-6 pt-4">
                {stats.map((stat, i) => (
                  <div key={i}>
                    <div className="text-2xl font-bold text-primary">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Imagem */}
          {image && (
            <div className="relative aspect-video hidden lg:block">
              <Image
                src={image}
                alt="Hero image"
                fill
                className="object-cover rounded-lg"
                priority
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
