import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-2xl border border-zinc-800/80 bg-[#16161a] shadow-xl shadow-black/30',
        className,
      )}
      {...props}
    />
  ),
)
Card.displayName = 'Card'
