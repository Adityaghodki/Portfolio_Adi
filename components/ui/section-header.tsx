import { cn } from '@/lib/utils'

type SectionHeaderProps = {
  index: string
  label: string
  title: string
  id: string
  className?: string
}

export function SectionHeader({
  index,
  label,
  title,
  id,
  className,
}: SectionHeaderProps) {
  return (
    <header
      className={cn(
        'reveal grid gap-6 border-t border-border pt-6 md:grid-cols-12',
        className,
      )}
    >
      <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase md:col-span-3">
        <span className="text-accent">{index}</span>
        <span aria-hidden="true"> / </span>
        {label}
      </p>
      <h2
        id={id}
        className="text-4xl leading-[1.02] font-medium tracking-tight text-balance md:col-span-9 md:text-6xl"
      >
        {title}
      </h2>
    </header>
  )
}
