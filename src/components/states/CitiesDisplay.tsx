import type { BoardSession } from '@/lib/useBoardSession'
import { useEffect } from 'react'
import type { City } from './cities'

type DisplayCity = Pick<City, 'name' | 'status' | 'time'>

const formatCity = (city: DisplayCity) => {
  const status =
    city.status === 'gate'
      ? 'GO TO GATE'
      : city.status === 'boarding'
        ? 'BOARDING'
        : city.status === 'final'
          ? 'FINAL CALL'
          : city.status === 'departed'
            ? 'DEPARTED'
            : city.time
                .toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
                .replace(/\s+[AP]M$/i, '')
  return `${city.name}>${status}`
}

export const CitiesDisplay = ({
  session: { setState },
  cities,
  mode = 'departures',
}: {
  session: BoardSession
  cities: readonly DisplayCity[]
  mode?: 'departures' | 'final-call'
}) => {
  useEffect(() => {
    let contents: string[]
    if (mode === 'final-call') {
      const firstFinalCall = Math.max(
        1,
        cities.findIndex((city) => city.status === 'final'),
      )
      contents = cities.map((_, index) => (index === firstFinalCall ? '>FINAL CALL' : ''))
    } else {
      contents = cities.map(formatCity)
    }
    setState((previous) => ({ ...previous, contents }))
  }, [cities, mode, setState])

  return null
}
