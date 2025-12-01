'use client'

import Link from 'next/link'
import { Download, Eye, Share2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@kit/ui/card'
import { Button } from '@kit/ui/button'
import { Badge } from '@kit/ui/badge'

const CERTIFICADOS = [
  {
    id: 1,
    nomeCurso: 'Fundamentos de Programação',
    dataEmissao: '2025-01-20',
    numero: 'CERT-2025-001',
    professor: 'Prof. João Silva',
  },
  {
    id: 2,
    nomeCurso: 'HTML & CSS Avançado',
    dataEmissao: '2024-12-30',
    numero: 'CERT-2024-045',
    professor: 'Prof. Carlos Costa',
  },
  {
    id: 3,
    nomeCurso: 'Web Design Responsivo',
    dataEmissao: '2024-11-15',
    numero: 'CERT-2024-032',
    professor: 'Eng. Maria Santos',
  },
]

export default function CertificadosPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Meus Certificados</h1>
        <p className="text-muted-foreground">
          Visualize e baixe seus certificados de conclusão
        </p>
      </div>

      {CERTIFICADOS.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICADOS.map((cert) => (
            <Card key={cert.id} className="flex flex-col">
              <CardHeader>
                <div className="space-y-2">
                  <Badge className="w-fit bg-green-100 text-green-700">
                    Certificado
                  </Badge>
                  <CardTitle className="text-base">{cert.nomeCurso}</CardTitle>
                  <CardDescription>
                    <div className="space-y-1 text-xs">
                      <p>Emitido em: {new Date(cert.dataEmissao).toLocaleDateString('pt-BR')}</p>
                      <p>Por: {cert.professor}</p>
                      <p className="font-mono">Nº {cert.numero}</p>
                    </div>
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="flex-1">
                <div className="flex gap-2 pt-4 border-t">
                  <Button asChild size="sm" variant="outline" className="flex-1">
                    <Link href={`/student/certificados/${cert.id}`}>
                      <Eye className="mr-2 size-4" />
                      Visualizar
                    </Link>
                  </Button>
                  <Button size="sm" className="flex-1">
                    <Download className="mr-2 size-4" />
                    Baixar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="pt-8 text-center">
            <p className="text-muted-foreground mb-4">
              Você ainda não tem certificados. Complete seus cursos para recebê-los.
            </p>
            <Button asChild>
              <Link href="/student/meus-cursos">Ver Meus Cursos</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
