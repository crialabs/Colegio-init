import { cn } from '@kit/ui/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
}

/**
 * Semantic section wrapper component that provides consistent spacing and structure
 * Follows design system guidelines for marketing sections
 */
export function Section({ children, className, ...props }: SectionProps) {
  return (
    <section
      className={cn('container mx-auto px-4 py-12 md:px-6 lg:px-8', className)}
      {...props}
    >
      {children}
    </section>
  );
}
