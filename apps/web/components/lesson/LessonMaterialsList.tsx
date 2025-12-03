import { Card, CardHeader, CardTitle, CardContent } from "@kit/ui/card";
import { Download, FileText, ExternalLink } from "lucide-react";
import { Button } from "@kit/ui/button";
import React from "react";

interface Material {
  id: string;
  title: string;
  type?: string;
  file_url: string;
}

interface LessonMaterialsListProps {
  materials: Material[];
}

export function LessonMaterialsList({ materials }: LessonMaterialsListProps) {
  if (!materials || materials.length === 0) return null;
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="h-5 w-5" />
          Materiais de Apoio
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          {materials.map((material) => (
            <div
              key={material.id}
              className="flex items-center justify-between p-3 border rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded">
                  <FileText className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium">{material.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {material.type?.toUpperCase()}
                  </p>
                </div>
              </div>
              <Button variant="outline" size="sm" asChild>
                <a
                  href={material.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Abrir
                </a>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
