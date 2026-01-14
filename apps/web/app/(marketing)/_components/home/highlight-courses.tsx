'use client';

import { useEffect, useState } from 'react';

import { Badge } from '@kit/ui/badge';

import { Section } from '../section';
import { CTA } from './cta';
import { homeContent } from './data/home';

export function HighlightCourses() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;

  return (
    <Section className="bg-primary text-primary-foreground">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">
          Explore nossos cursos em destaque
        </h2>
        <div className="flex flex-wrap gap-2">
          {homeContent.courseFilters.map((f) => (
            <span
              key={f}
              className="rounded-full border border-white/30 px-3 py-1 text-xs"
            >
              {f}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {homeContent.courses.map((course) => (
          <div
            key={course.title}
            className="text-foreground rounded-xl bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{course.title}</h3>
              <Badge>{course.modality}</Badge>
            </div>
            <ul className="text-muted-foreground mt-3 flex flex-wrap gap-2 text-xs">
              {course.tags.map((t) => (
                <li key={t} className="bg-muted rounded px-2 py-1">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex gap-3">
              <CTA
                href={course.applyHref}
                label="Inscreva-se"
                className="bg-primary hover:bg-primary/90"
              />
              <CTA
                href={course.detailsHref}
                label="Sobre o Curso"
                variant="outline"
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <CTA
          href={homeContent.moreCoursesHref}
          label="Explore mais cursos"
          variant="outline"
          className="text-primary-foreground border-white/40 hover:bg-white/10"
        />
      </div>
    </Section>
  );
}
