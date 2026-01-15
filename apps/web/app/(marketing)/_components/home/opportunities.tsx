'use client';

import { Badge } from '@kit/ui/badge';

import { Section } from '../section';
import { CTA } from './cta';
import { homeContent } from './data/home';

export function Opportunities() {
  return (
    <Section className="bg-background">
      <div className="space-y-3">
        <h2 className="text-2xl font-bold">Oportunidades pra você brilhar</h2>
        <p className="text-muted-foreground">
          Ensino de qualidade para você se destacar.
        </p>
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {homeContent.opportunities.map((card) => (
          <div
            key={card.title}
            className="bg-card rounded-xl border p-5 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-semibold">{card.title}</h3>
              <Badge variant="secondary">{card.badge}</Badge>
            </div>
            <p className="text-muted-foreground mt-2 text-sm">
              {card.description}
            </p>
            <CTA
              href={card.cta.href}
              label={card.cta.label}
              className="bg-primary hover:bg-primary/90 mt-4"
            />
          </div>
        ))}
      </div>
    </Section>
  );
}
