import { Card, CardContent } from '@kit/ui/card'
import { Button } from '@kit/ui/button'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface WelcomeCardProps {
  nome: string
  proximaCurso?: string
  proximaAula?: string
}

export function WelcomeCard({
  nome,
  proximaCurso,
  proximaAula,
}: WelcomeCardProps) {
  return (
    <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
      <CardContent className="pt-8">
        <div className="space-y-4">
          <div>
            <h1 className="text-3xl font-bold">Bem-vindo de volta, {nome}! 👋</h1>
            <p className="text-muted-foreground mt-2">
              Continue seu aprendizado e alcance novos marcos
            </p>
          </div>

          {proximaCurso && proximaAula && (
            <div className="bg-background/50 p-4 rounded-lg space-y-2">
              <p className="text-sm text-muted-foreground">Próxima aula em:</p>
              <div>
                <p className="font-semibold">{proximaCurso}</p>
                <p className="text-sm text-muted-foreground">{proximaAula}</p>
              </div>
              <Button asChild size="sm" className="mt-2">
                <Link href={`/student/meus-cursos/${proximaCurso.toLowerCase()}`}>
                  Continuar
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
