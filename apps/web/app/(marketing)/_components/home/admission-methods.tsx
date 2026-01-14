'use client';

import { useEffect, useState } from 'react';

import Link from 'next/link';

import { ChevronRight } from 'lucide-react';

import { Section } from '../section';
import { CTA } from './cta';
import { homeContent } from './data/home';

export function AdmissionMethods() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;

  const c = homeContent.admissions;
  return (
    <Section className="bg-[#0f3b87] text-white">
      <div
        id="formas"
        className="flex flex-wrap items-center justify-between gap-4"
      >
        <div>
          <h2 className="text-2xl font-bold">{c.title}</h2>
          <p className="mt-1 text-white/80">{c.subtitle}</p>
        </div>
        <CTA
          href={c.cta.href}
          label={c.cta.label}
          className="bg-red-600 hover:bg-red-600/90"
        />
      </div>                                                                               

      <div className="mt-6 divide-y divide-white/15 rounded-xl border border-white/15 bg-white/5">
        {c.methods.map((m) => (
          <Link
            key={m.title}
            href={m.href}
            className="group flex items-center justify-between px-4 py-4 hover:bg-white/10"
          >
            <div className="pr-8">
              <div className="text-base font-medium">{m.title}</div>
              <div className="mt-1 text-sm text-white/80">{m.description}</div>
            </div>
            <ChevronRight className="h-5 w-5 opacity-80 transition group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </Section>
  );
}
