import { cn } from "@kit/ui/utils"

interface SectionHeadProps {
  title: string
  description?: string
  className?: string
  centered?: boolean
}

export function SectionHead({
  title,
  description,
  className,
  centered = true,
}: SectionHeadProps) {
  return (
    <div className={cn('space-y-2', centered && 'text-center', className)}>
      <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="text-sm text-muted-foreground md:text-base">
          {description}
        </p>
      )}
    </div>
  )
}
