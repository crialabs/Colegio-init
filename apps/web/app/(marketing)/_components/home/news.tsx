"use client";
import Image from 'next/image';
import Link from 'next/link';

import { Section } from 'lucide-react';

import { cn } from '@kit/ui/utils';

import { homeContent } from './data/home';
import { useState, useEffect } from 'react';

export function NewsSection() {
    const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;

  const c = homeContent.news;

  return (
    <Section className="bg-primary text-primary-foreground">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">{c.title}</h2>
        <div className="flex flex-wrap gap-2">
          {c.filters.map((f, i) => (
            <span
              key={f}
              className={cn(
                'rounded-full border border-white/30 px-3 py-1 text-xs',
                i === 0 && 'text-primary border-white bg-white',
              )}
            >
              {f}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {c.items.map((n) => (
          <article
            key={n.title}
            className="text-foreground rounded-xl bg-white p-3"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
              <Image
                src={
                  n.image || '/placeholder.svg?height=200&width=360&query=news'
                }
                alt={n.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-3">
              <div className="text-muted-foreground text-xs">{n.tag}</div>
              <h3 className="mt-1 text-lg font-semibold">{n.title}</h3>
              <Link
                href={n.href}
                className="text-primary mt-2 inline-block text-sm underline"
              >
                Saiba mais
              </Link>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
