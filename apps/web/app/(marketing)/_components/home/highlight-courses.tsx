"use client";

import { CTA } from './cta';
import { homeContent } from './data/home';

export function HighlightCourses() {

  return (
    // 2. Use the standard HTML <section> tag instead of the icon component.
    <section className="bg-primary text-primary-foreground p-7">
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
              {/* 3. Replace the Badge icon component with a <span> tag */}
              <span className="inline-flex items-center rounded-full border border-current px-2.5 py-0.5 text-xs font-semibold transition-colors">
                {course.modality}
              </span>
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
          className="bg-secondary text-secondary-foreground p-6"
        />
      </div>
    </section>
  );
}