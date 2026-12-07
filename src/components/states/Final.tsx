import type { BoardSession } from '@/lib/useBoardSession'
import { useEffect } from 'react'

export const Final = ({ session }: { session: BoardSession }) => {
  const { setState } = session
  useEffect(() => {
    setState((previous) => ({
      ...previous,
      contents: ['HAERE RĀ', '', 'FAREWELL', '', 'BUEN VIAJE'],
    }))
  }, [setState])
  return null
}
