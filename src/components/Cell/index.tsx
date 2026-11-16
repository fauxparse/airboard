import { nextCharacter, type Character } from '@/lib/alphabet'
import { type VariantProps } from 'class-variance-authority'
import { Flap } from './Flap'
import type { cellVariants } from './cellVariants'
import { Root } from './Root'
import { useEffect, useReducer } from 'react'

type CellProps = {
  className?: string
  contents: Character
} & VariantProps<typeof cellVariants>

type CellState = { current: Character; next: Character; target: Character }
type CellAction = { type: 'set'; contents: Character } | { type: 'finish' }

const cellReducer = (state: CellState, action: CellAction): CellState => {
  switch (action.type) {
    case 'set':
      return {
        ...state,
        target: action.contents,
        next:
          state.current === state.next && state.current !== action.contents
            ? nextCharacter(state.current)
            : state.next,
      }
    case 'finish':
      return {
        current: state.next,
        next: state.next === state.target ? state.next : nextCharacter(state.next),
        target: state.target,
      }
  }
}

export const Cell = ({ className, contents, size }: CellProps) => {
  const [{ current, next, target }, dispatch] = useReducer(cellReducer, {
    current: contents,
    next: contents,
    target: contents,
  })

  useEffect(() => {
    const timeout = setTimeout(
      () => dispatch({ type: 'set', contents }),
      Math.floor(Math.random() * 100),
    )
    return () => clearTimeout(timeout)
  }, [contents])

  return (
    <Root size={size} className={className}>
      <Flap flap="top-stationary">{next}</Flap>
      <Flap flap="bottom-stationary">{current}</Flap>
      {current !== next && (
        <>
          <Flap key={`top-${current}`} flap="top" animate final={next === target}>
            {current}
          </Flap>
          <Flap
            key={`bottom-${current}`}
            flap="bottom"
            animate
            final={next === target}
            onAnimationEnd={() => {
              dispatch({ type: 'finish' })
            }}
          >
            {next}
          </Flap>
        </>
      )}
    </Root>
  )
}
