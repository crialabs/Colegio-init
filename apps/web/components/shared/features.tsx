// app/_components/sections/Features.tsx
import { Container, LucideIcon } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@kit/ui/card'
import { SectionHead } from './section-header'


interface Feature {
  icon: LucideIcon
  title: string
  description: string
  href?: string
}

interface FeaturesProps {
  title: string
  description?: string
  features: Feature[]
}

export function Features({ title, description, features }: FeaturesProps) {
  return (
    <section className="py-12 md:py-16">
      <Container className="space-y-10">
        <SectionHead title={title} description={description} />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <Card key={i} className="flex flex-col hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-2">
                    <Icon className="size-5" />
                  </div>
                  <CardTitle className="text-base">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
