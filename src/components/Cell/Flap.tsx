import { cn } from 'cn'
import type { ComponentProps, PropsWithChildren } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

const flapVariants = cva(
  'relative col-start-1 row-start-1 grid place-items-center pb-[0.25ex] text-[80cqw] leading-none [text-box:trim-both_ex_alphabetic] origin-center bg-neutral-700 text-amber-100 [--rotate:0deg] backface-hidden [--flip-duration:0.1s] [--flip-easing:ease-in] data-[final=true]:[--flip-duration:0.7s] data-[final=true]:[--flip-easing:var(--ease-in-bounce)]',
  {
    variants: {
      flap: {
        top: 'top-half rounded-t-[inherit] rotate-x-(--rotate) data-[animate=true]:animate-[flip_var(--flip-duration)_var(--flip-easing)_forwards_1]',
        bottom:
          'bottom-half rounded-b-[inherit] rotate-x-[calc(var(--rotate)-180deg)] data-[animate=true]:animate-[flip_var(--flip-duration)_var(--flip-easing)_forwards_1]',
        'top-stationary': 'top-half rounded-t-[inherit]',
        'bottom-stationary': 'bottom-half rounded-b-[inherit] overshadowed',
      },
    },
    defaultVariants: {
      flap: 'top',
    },
  },
)

type BaseFlapProps = {
  className?: string
  rotate?: number
  animate?: boolean
  final?: boolean
  onAnimationEnd?: () => void
} & ({ animate: true } | { rotate?: number }) &
  VariantProps<typeof flapVariants>

type FlapProps = Omit<ComponentProps<'div'>, keyof BaseFlapProps> & BaseFlapProps

export const Flap = ({
  className,
  children,
  flap,
  rotate = 0,
  animate = false,
  final = false,
  onAnimationStart,
  onAnimationEnd,
}: PropsWithChildren<FlapProps>) => {
  return (
    <div
      className={cn(flapVariants({ flap }), className)}
      data-flap={flap}
      data-animate={animate || undefined}
      data-final={final || undefined}
      style={rotate ? ({ '--rotate': `${-rotate}deg` } as React.CSSProperties) : undefined}
      onAnimationStart={onAnimationStart}
      onAnimationEnd={onAnimationEnd}
    >
      {children}
    </div>
  )
}
