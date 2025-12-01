import React from "react";
import { Separator } from "@kit/ui/separator";
import { CommentList } from "~/components/shared/ComentList/comment-list";

interface LessonCommentsSectionProps {
  lessonId: string;
  courseId: string;
  currentUserId: string;
  currentUserRole: "student" | "teacher" | "admin";
}

export function LessonCommentsSection({ lessonId, courseId, currentUserId, currentUserRole }: LessonCommentsSectionProps) {
  return (
    <>
      <Separator />
      <CommentList
        lessonId={lessonId}
        courseId={courseId}
        currentUserId={currentUserId}
        currentUserRole={currentUserRole}
      />
    </>
  );
}
