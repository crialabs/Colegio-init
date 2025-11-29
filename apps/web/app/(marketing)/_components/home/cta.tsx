import { Button } from "@kit/ui/button"
import Link from "next/link"


interface CTAProps {
  href: string
  label: string
  variant?: "default" | "outline" | "secondary" | "ghost" | "link" | "destructive"
  size?: "default" | "sm" | "lg" | "icon"
  className?: string
  external?: boolean
}

export function CTA({ href, label, variant = "default", size = "default", className, external = false }: CTAProps) {
  if (external) {
    return (
      <Button asChild variant={variant} size={size} className={className}>
        <a href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      </Button>
    )
  }

  return (
    <Button asChild variant={variant} size={size} className={className}>
      <Link href={href}>{label}</Link>
    </Button>
  )
}
