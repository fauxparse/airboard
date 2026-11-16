import { toCharacter } from '@/lib/alphabet'
import { Fragment, useMemo } from 'react'
import { Cell } from './Cell'
import { cn } from 'cn'

type BoardProps = {
  className?: string
  width: number
  height: number
  contents: string[]
  sound?: boolean
}

type PadOptions<T> = {
  size: number
  justify: 'start' | 'end' | 'center'
  filler: T
}

const pad = <T,>(stuff: T[], { size, justify, filler }: PadOptions<T>): T[] => {
  const result = [...stuff]
  for (let i = 0; i < size - stuff.length; i++) {
    if (justify === 'start' || (justify === 'center' && i % 2 === 0)) {
      result.push(filler)
    } else {
      result.unshift(filler)
    }
  }
  return result
}

const prepareContents = (contents: string[], width: number, height: number): string[][] => {
  const emptyRow = Array.from({ length: width }, () => ' ')
  return pad(
    contents.map((row) =>
      pad(
        row
          .replace('>', ' '.repeat(Math.max(width - row.length + 1, 0)))
          .split('')
          .map(toCharacter),
        { size: width, justify: 'center', filler: ' ' },
      ),
    ),
    { size: height, justify: 'center', filler: emptyRow },
  )
}

export const Board = ({ className, width, height, contents, sound = true }: BoardProps) => {
  const formatted = useMemo(
    () => prepareContents(contents, width, height),
    [contents, width, height],
  )

  return (
    <div
      className={cn(
        'grid grid-rows-[repeat(var(--rows),1fr)] grid-cols-[repeat(var(--columns),1fr)] p-4 gap-2',
        className,
      )}
      style={{ '--rows': height, '--columns': width } as React.CSSProperties}
    >
      {formatted.map((row, rowIndex) => (
        <Fragment key={rowIndex}>
          {row.map((cell, cellIndex) => (
            <Cell
              key={`${rowIndex}-${cellIndex}`}
              size="fluid"
              contents={toCharacter(cell)}
              sound={sound}
            />
          ))}
        </Fragment>
      ))}
    </div>
  )
}
