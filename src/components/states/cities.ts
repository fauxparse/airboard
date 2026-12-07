export const CITIES = [
  {
    code: 'AKL',
    name: 'Auckland',
  },
  {
    code: 'WLG',
    name: 'Wellington',
  },
  {
    code: 'CHC',
    name: 'Christchurch',
  },
  {
    code: 'DUD',
    name: 'Dunedin',
  },
  {
    code: 'WAG',
    name: 'Whanganui',
  },
  {
    code: 'AMS',
    name: 'Amsterdam',
  },
  {
    code: 'LIM',
    name: 'Lima',
  },
  {
    code: 'SEA',
    name: 'Seattle',
  },
  {
    code: 'MAN',
    name: 'Manchester',
  },
  {
    code: 'SIN',
    name: 'Singapore',
  },
] as const

export const STATUSES = ['scheduled', 'gate', 'boarding', 'final', 'departed'] as const

export type FlightStatus = (typeof STATUSES)[number]
export type City = (typeof CITIES)[number] & { status: FlightStatus; time: Date }

export const createScheduledCities = (): City[] => {
  const now = Date.now()
  return CITIES.map((city, i) => {
    const offsetMinutes = i * 20 + Math.floor(Math.random() * 5)
    return { ...city, status: 'scheduled', time: new Date(now + offsetMinutes * 60_000) }
  })
}

export const createCitiesCheckpoints = () => {
  const initial = createScheduledCities()
  const checkpoints = [initial]
  const checkpointCount = 6
  const lastStage = STATUSES.length - 1
  const totalAdvances = initial.length * lastStage
  const eligible: number[] = []
  let advances = 0

  for (let checkpoint = 1; checkpoint <= checkpointCount; checkpoint++) {
    const cities = checkpoints[checkpoint - 1].slice()
    const target = Math.round((checkpoint * totalAdvances) / checkpointCount)

    for (; advances < target; advances++) {
      eligible.length = 0
      let previousStage = lastStage
      for (const [index, city] of cities.entries()) {
        const stage = STATUSES.indexOf(city.status)
        if (stage < previousStage) eligible.push(index)
        previousStage = stage
      }

      const index = eligible[Math.floor(Math.random() * eligible.length)]
      const city = cities[index]
      cities[index] = { ...city, status: STATUSES[STATUSES.indexOf(city.status) + 1] }
    }

    checkpoints.push(cities)
  }

  return checkpoints
}
