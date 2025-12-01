import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@kit/ui/breadcrumb";
import React from "react";

interface LessonBreadcrumbProps {
  courseTitle: string;
  disciplineTitle: string;
  lessonTitle: string;
}

export function LessonBreadcrumb({ courseTitle, disciplineTitle, lessonTitle }: LessonBreadcrumbProps) {
  return (
    <Breadcrumb>
      <BreadcrumbItem>
        <BreadcrumbLink href="/app/courses">{courseTitle}</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink href="#">{disciplineTitle}</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>{lessonTitle}</BreadcrumbPage>
      </BreadcrumbItem>
    </Breadcrumb>
  );
}
