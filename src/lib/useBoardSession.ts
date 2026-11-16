import { useEffect, useEffectEvent, useRef, useState } from 'react'

export const BOARD_WIDTH = 12
export const BOARD_HEIGHT = 4

type BoardState = {
  width: number
  height: number
  contents: string[]
  sound: boolean
}

type BoardMessage = { kind: 'request-state' } | { kind: 'state'; state: BoardState }

const parseMessage = (data: unknown): BoardMessage | undefined => {
  if (typeof data !== 'object' || data === null || !('kind' in data)) return
  if (data.kind === 'request-state') return { kind: 'request-state' }
  if (data.kind !== 'state' || !('state' in data)) return
  const state = data.state
  if (
    typeof state !== 'object' ||
    state === null ||
    !('width' in state) ||
    typeof state.width !== 'number' ||
    !Number.isSafeInteger(state.width) ||
    state.width < 1 ||
    !('height' in state) ||
    typeof state.height !== 'number' ||
    !Number.isSafeInteger(state.height) ||
    state.height < 1 ||
    !('contents' in state) ||
    !Array.isArray(state.contents) ||
    !state.contents.every((row: unknown) => typeof row === 'string') ||
    !('sound' in state) ||
    typeof state.sound !== 'boolean'
  )
    return
  const { width, height } = state
  const contents: string[] = state.contents
  if (contents.length > height || contents.some((row) => row.length > width)) return
  return {
    kind: 'state',
    state: { contents, sound: state.sound, width, height },
  }
}

export const useBoardSession = (role: 'control' | 'board', session: string) => {
  const [state, setState] = useState<BoardState>({
    contents: [],
    sound: true,
    width: BOARD_WIDTH,
    height: BOARD_HEIGHT,
  })
  const channel = useRef<BroadcastChannel | null>(null)

  const receive = useEffectEvent((data: unknown) => {
    const message = parseMessage(data)
    if (role === 'control' && message?.kind === 'request-state') {
      channel.current?.postMessage({ kind: 'state', state } satisfies BoardMessage)
    } else if (role === 'board' && message?.kind === 'state') {
      setState(message.state)
    }
  })

  useEffect(() => {
    const connection = new BroadcastChannel(`airboard:${session}`)
    channel.current = connection
    connection.onmessage = (event: MessageEvent<unknown>) => receive(event.data)
    if (role === 'board') connection.postMessage({ kind: 'request-state' } satisfies BoardMessage)
    return () => {
      channel.current = null
      connection.close()
    }
  }, [role, session])

  useEffect(() => {
    if (role === 'control') {
      channel.current?.postMessage({ kind: 'state', state } satisfies BoardMessage)
    }
  }, [role, state])

  return { state, setState }
}
