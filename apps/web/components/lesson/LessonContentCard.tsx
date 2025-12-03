import { Card, CardHeader, CardTitle, CardContent } from "@kit/ui/card";
import { FileText } from "lucide-react";
import React from "react";

interface LessonContentCardProps {
  content: string;
}

export function LessonContentCard({ content }: LessonContentCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Conteúdo da Aula
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="prose max-w-none">
          <p>{content}</p>
        </div>
      </CardContent>
    </Card>
  );
}
