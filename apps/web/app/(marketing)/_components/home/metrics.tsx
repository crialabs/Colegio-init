"use client";
import { Section } from 'lucide-react';

import { CTA } from './cta';
import { homeContent } from './data/home';
import { useState, useEffect } from 'react';

export function Metrics() {
    const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;

  const c = homeContent.metrics;
  return (
    <Section className="bg-primary text-primary-foreground">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {c.items.map((m) => (
          <div key={m.label} className="rounded-xl bg-white/10 p-6 text-center">
            <div className="text-3xl font-bold">{m.value}</div>
            <div className="mt-1 text-sm text-white/80">{m.label}</div>
          </div>
        ))}
      </div>
      <div className="mt-6 text-center">
        <CTA
          href={c.cta.href}
          label={c.cta.label}
          className="bg-primary hover:bg-primary/90"
        />
      </div>
    </Section>
  );
}
