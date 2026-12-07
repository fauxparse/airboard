import type { BoardSession } from '@/lib/useBoardSession'
import { useEffect } from 'react'

export const Blank = ({ session }: { session: BoardSession }) => {
  const { setState } = session
  useEffect(() => {
    setState((previous) => ({ ...previous, contents: [] }))
  }, [setState])
  return null
}
