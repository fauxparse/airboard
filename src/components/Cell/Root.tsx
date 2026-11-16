import { cn } from 'cn'
import { type VariantProps } from 'class-variance-authority'
import { cellVariants } from './cellVariants'
import type { PropsWithChildren } from 'react'

type RootProps = {
  className?: string
} & VariantProps<typeof cellVariants>

export const Root = ({ className, children, size }: PropsWithChildren<RootProps>) => {
  return (
    <div className="@container/cell">
      <div className={cn(cellVariants({ size }), className)}>{children}</div>
    </div>
  )
}
