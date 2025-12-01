import { Card, CardContent } from "@kit/ui/card";
import React from "react";

interface LessonVideoPlayerProps {
  videoUrl: string;
  title: string;
}

export function LessonVideoPlayer({ videoUrl, title }: LessonVideoPlayerProps) {
  if (!videoUrl) return null;
  return (
    <Card>
      <CardContent className="p-0">
        <div className="aspect-video bg-black rounded-lg overflow-hidden">
          <iframe
            src={videoUrl.replace("watch?v=", "embed/")}
            className="w-full h-full"
            allowFullScreen
            title={title}
          />
        </div>
      </CardContent>
    </Card>
  );
}
