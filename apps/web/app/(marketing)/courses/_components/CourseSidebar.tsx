'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Book, MessageSquare, FileText, BarChart3 } from 'lucide-react'
import { Button } from '@kit/ui/button'
import { cn } from '@kit/ui/utils'


interface CourseSidebarProps {
  cursoSlug: string
}

export function CourseSidebar({ cursoSlug }: CourseSidebarProps) {
  const pathname = usePathname()

  const links = [
    {
      label: 'Aulas',
      href: `/cursos/${cursoSlug}`,
      icon: Book,
    },
    {
      label: 'Materiais',
      href: `/cursos/${cursoSlug}/materiais`,
      icon: FileText,
    },
    {
      label: 'Discussões',
      href: `/cursos/${cursoSlug}/discussoes`,
      icon: MessageSquare,
    },
    {
      label: 'Progresso',
      href: `/cursos/${cursoSlug}/progresso`,
      icon: BarChart3,
    },
  ]

  return (
    <aside className="w-64 border-r bg-muted/40 p-4 space-y-2">
      {links.map((link) => {
        const Icon = link.icon
        const isActive = pathname === link.href

        return (
          <Link key={link.href} href={link.href}>
            <Button
              variant={isActive ? 'default' : 'ghost'}
              className={cn('w-full justify-start', isActive && 'bg-primary')}
            >
              <Icon className="mr-2 size-4" />
              {link.label}
            </Button>
          </Link>
        )
      })}
    </aside>
  )
}
