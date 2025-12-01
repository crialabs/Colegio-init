import { Badge } from "@kit/ui/badge";
import { Button } from "@kit/ui/button";
import { CheckCircle, Clock, BookOpen, Play } from "lucide-react";
import React from "react";

interface LessonHeaderProps {
  title: string;
  description: string;
  isCompleted: boolean;
  onMarkCompleted: () => void;
  durationMinutes?: number;
  type: "video" | "content";
  timeSpent?: number;
}

export function LessonHeader({
  title,
  description,
  isCompleted,
  onMarkCompleted,
  durationMinutes,
  type,
  timeSpent,
}: LessonHeaderProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="text-muted-foreground">{description}</p>
        </div>
        <div className="flex items-center gap-2">
          {isCompleted ? (
            <Badge variant="default" className="bg-green-100 text-green-800">
              <CheckCircle className="h-4 w-4 mr-1" />
              Concluída
            </Badge>
          ) : (
            <Button onClick={onMarkCompleted} className="gap-2">
              <CheckCircle className="h-4 w-4" />
              Marcar como Concluída
            </Button>
          )}
        </div>
      </div>
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        {durationMinutes && (
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {durationMinutes} minutos
          </div>
        )}
        <div className="flex items-center gap-1">
          <BookOpen className="h-4 w-4" />
          {type === "video" ? "Videoaula" : "Conteúdo"}
        </div>
        {timeSpent && timeSpent > 0 && (
          <div className="flex items-center gap-1">
            <Play className="h-4 w-4" />
            {Math.floor(timeSpent / 60)}:{(timeSpent % 60).toString().padStart(2, "0")} assistidos
          </div>
        )}
      </div>
    </div>
  );
}
