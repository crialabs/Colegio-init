'use client';

import { useEffect, useState } from 'react';

import { Section } from '../section';
import { CTA } from './cta';
import { homeContent } from './data/home';
const c = homeContent.metrics;


export function Metrics() {
  return (
    <section className="bg-primary text-primary-foreground">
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
    </section>
  );
}
