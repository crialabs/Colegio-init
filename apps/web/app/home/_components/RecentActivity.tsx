import { Card, CardContent, CardHeader, CardTitle } from '@kit/ui/card'
import { Badge } from '@kit/ui/badge'
import { CheckCircle2, PlayCircle, Award } from 'lucide-react'

interface Activity {
  id: string
  tipo: 'aula_completa' | 'certificado' | 'aula_iniciada'
  titulo: string
  descricao: string
  data: string
}

interface RecentActivityProps {
  activities: Activity[]
}

export function RecentActivity({ activities }: RecentActivityProps) {
  const getActivityIcon = (tipo: string) => {
    switch (tipo) {
      case 'aula_completa':
        return <CheckCircle2 className="size-4 text-green-600" />
      case 'certificado':
        return <Award className="size-4 text-yellow-600" />
      case 'aula_iniciada':
        return <PlayCircle className="size-4 text-blue-600" />
      default:
        return null
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Atividade Recente</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-start gap-3 pb-4 border-b last:border-0"
          >
            {getActivityIcon(activity.tipo)}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold line-clamp-1">{activity.titulo}</p>
              <p className="text-xs text-muted-foreground">{activity.descricao}</p>
            </div>
            <p className="text-xs text-muted-foreground whitespace-nowrap">
              {activity.data}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
