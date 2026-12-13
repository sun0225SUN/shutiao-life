import { Time } from '@vidstack/react'
import { cn } from '@/shared/lib/cn'

interface TimeProps {
  className?: string
}

export function CurrentTime({ className }: TimeProps = {}) {
  return (
    <Time
      className={cn('text-sm font-medium tabular-nums', className)}
      type='current'
    />
  )
}

export function Duration({ className }: TimeProps = {}) {
  return (
    <Time
      className={cn(
        'text-muted-foreground text-sm font-medium tabular-nums',
        className,
      )}
      type='duration'
    />
  )
}
