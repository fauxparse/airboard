import { cva } from 'class-variance-authority'

export const cellVariants = cva(
  'bg-neutral-900 font-medium grid grid-cols-1 grid-rows-1 shadow-[0_0.5cqh_1cqh_0_var(--color-neutral-900)] transform-3d',
  {
    variants: {
      size: {
        small: 'w-10 h-14 rounded-md',
        medium: 'w-16 h-22 rounded-lg',
        large: 'w-24 h-34 rounded-xl',
        fluid: 'w-full aspect-[10/14] rounded-[15cqw]',
      },
    },
    defaultVariants: {
      size: 'small',
    },
  },
)
