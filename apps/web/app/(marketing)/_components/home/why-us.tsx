'use client';

import { useEffect, useState } from 'react';

import Image from 'next/image';

import { Play } from 'lucide-react';

import { Section } from '../section';
import { homeContent } from './data/home';

export function WhyUs() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;

  const c = homeContent.whyUs
  return (
    <Section className="bg-background">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-bold">{c.title}</h2>
        <p className="mt-2 text-muted-foreground">{c.subtitle}</p>
      </div>

      {/* Video destaque */}
      <div className="mt-8 overflow-hidden rounded-xl border">
        <div className="relative aspect-video w-full bg-black">
          <iframe
            className="absolute inset-0 h-full w-full"
            src={c.videoEmbedUrl}
            title="Vídeo institucional"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>

      {/* Thumbs carrossel simples (scroll-x) */}
      <div className="mt-4 -mx-2 flex gap-4 overflow-x-auto px-2 pb-2">
        {c.videos.map((v) => (
          <a
            key={v.title}
            href={v.href}
            className="group inline-flex min-w-[260px] shrink-0 items-center gap-3 rounded-lg border bg-card p-3 text-card-foreground hover:bg-accent"
          >
            <div className="relative h-16 w-28 overflow-hidden rounded">
              <Image
                src={v.thumb || "/placeholder.svg?height=90&width=160&query=video-thumb"}
                alt={v.title}
                fill
                className="object-cover"
              />
              <span className="absolute inset-0 grid place-items-center">
                <Play className="h-6 w-6 rounded-full bg-white/90 p-1 text-black shadow" />
              </span>
            </div>
            <div className="text-sm font-medium leading-5">{v.title}</div>
          </a>
        ))}
      </div>
    </Section>
  )
}