import type { BoardSession } from '@/lib/useBoardSession'
import { useEffect, useReducer, useRef } from 'react'
import { CitiesDisplay } from './CitiesDisplay'
import { createScheduledCities, STATUSES, type City, type FlightStatus } from './cities'

type PreshowState = {
  state: 'blank' | 'static' | 'running' | 'title'
  cities: City[]
}

type PreshowAction =
  | {
      type: FlightStatus
      city: City['code']
    }
  | { type: 'reset' }
  | { type: 'run' }
  | { type: 'advance' }
  | { type: 'finish' }

const reducer = (state: PreshowState, action: PreshowAction): PreshowState => {
  if (action.type === 'reset') {
    return {
      state: 'static',
      cities: createScheduledCities(),
    }
  }
  if (action.type === 'run') {
    return {
      ...state,
      state: 'running',
    }
  }
  if (action.type === 'advance') {
    const available = state.cities.filter(
      (city, i) =>
        city.status !== 'departed' &&
        (city.status !== 'scheduled' || i === 0 || state.cities[i - 1].status !== 'scheduled') &&
        (city.code !== 'WLG' || city.status !== 'final'),
    )
    if (available.length === 0 || state.state !== 'running') return state
    const next = available[Math.floor(Math.random() * available.length)]
    const city = state.cities.find((city) => city.code === next.code)
    const newState = STATUSES.indexOf(city?.status ?? 'scheduled') + 1
    return {
      ...state,
      cities: state.cities.map((city) =>
        city.code === next.code ? { ...city, status: STATUSES[newState] } : city,
      ),
    }
  }
  if (action.type === 'finish') {
    return {
      ...state,
      state: 'title',
    }
  }
  return {
    ...state,
    cities: state.cities.map((city) =>
      city.code === action.city ? { ...city, status: action.type } : city,
    ),
  }
}

type PreshowProps = {
  session: BoardSession
  children?: ({
    state,
    dispatch,
  }: {
    state: PreshowState
    dispatch: React.Dispatch<PreshowAction>
  }) => React.ReactNode
}

export const Preshow = ({ session, children }: PreshowProps) => {
  const [state, dispatch] = useReducer(reducer, {
    state: 'blank',
    cities: [],
  })

  const mounted = useRef(false)
  useEffect(() => {
    if (mounted.current) return
    mounted.current = true
    dispatch({ type: 'reset' })
  }, [])

  useEffect(() => {
    if (state.state !== 'running') return

    let timer: number | undefined
    const advance = () => {
      dispatch({ type: 'advance' })
      timer = window.setTimeout(advance, Math.random() * 1000 * 15 + 15_000)
    }

    timer = window.setTimeout(advance, 0)

    return () => {
      clearTimeout(timer)
    }
  }, [state.state])

  return (
    <>
      <CitiesDisplay
        session={session}
        cities={state.cities}
        mode={state.state === 'title' ? 'final-call' : 'departures'}
      />
      {children?.({ state, dispatch })}
    </>
  )
}
