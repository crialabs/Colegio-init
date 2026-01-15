'use client';

import { useEffect, useState } from 'react';

import { Section } from '../section';
import { CTA } from './cta';
import { homeContent } from './data/home';

export function Financing() {
    const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;

  const c = homeContent.financing
  return (
    <Section className="bg-background">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-bold">{c.title}</h2>
        <p className="mt-2 text-muted-foreground">{c.subtitle}</p>
        <div className="mt-4">
          <CTA href={c.cta.href} label={c.cta.label} className="bg-pink-600 hover:bg-pink-600/90" />
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {c.cards.map((card) => (
          <div key={card.title} className="rounded-xl border bg-card p-5 shadow-sm">
            <h3 className="text-lg font-semibold">{card.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{card.description}</p>
            <a href={card.href} className="mt-3 inline-block text-sm text-primary underline">
              {card.linkLabel}
            </a>
          </div>
        ))}
      </div>
    </Section>
  )
}
