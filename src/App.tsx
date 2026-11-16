import { useRef, useState } from 'react'
import { Board } from '@/components/Board'
import { Button } from '@/components/ui/button'
import { BOARD_HEIGHT, BOARD_WIDTH, useBoardSession } from '@/lib/useBoardSession'

function App() {
  const [session] = useState(() => {
    const supplied = new URLSearchParams(window.location.search).get('board')
    if (supplied) return { role: 'board', id: supplied } as const
    let id = sessionStorage.getItem('airboard-session')
    if (!id) {
      id = crypto.randomUUID()
      sessionStorage.setItem('airboard-session', id)
    }
    return { role: 'control', id } as const
  })
  const { state, setState } = useBoardSession(session.role, session.id)
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')
  const boardWindow = useRef<Window | null>(null)

  const openBoard = () => {
    if (boardWindow.current && !boardWindow.current.closed) {
      boardWindow.current.focus()
      return
    }
    const url = new URL(window.location.href)
    url.search = new URLSearchParams({ board: session.id }).toString()
    boardWindow.current = window.open(url, `airboard-${session.id}`, 'popup,width=1200,height=700')
    setError(boardWindow.current ? '' : 'Allow pop-ups for this site, then open the board again.')
  }

  if (session.role === 'board') {
    return (
      <main className="group relative flex min-h-svh items-center justify-center bg-neutral-950 p-4">
        <Board
          className="w-full max-w-[min(100%,145svh)]"
          width={BOARD_WIDTH}
          height={BOARD_HEIGHT}
          contents={state.contents}
          sound={state.sound}
        />
        <Button
          variant="outline"
          className="absolute right-4 top-4 opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
          onClick={async () => {
            try {
              if (document.fullscreenElement) await document.exitFullscreen()
              else await document.documentElement.requestFullscreen()
              setError('')
            } catch {
              setError('Fullscreen is unavailable. Use your browser’s fullscreen command.')
            }
          }}
        >
          Toggle fullscreen
        </Button>
        {error && <p role="alert" className="absolute bottom-4 text-sm">{error}</p>}
      </main>
    )
  }

  const rows = draft.split('\n')
  const tooLarge = rows.length > BOARD_HEIGHT || rows.some((row) => row.length > BOARD_WIDTH)

  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <section className="w-full max-w-xl space-y-6 rounded-xl border bg-card p-8 shadow-sm">
        <header className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">Airboard</p>
          <h1 className="text-3xl font-semibold tracking-tight">Board control</h1>
          <p className="text-sm leading-6 text-muted-foreground">
            Open the board, move its window to your display, then turn on fullscreen there.
          </p>
        </header>
        <Button onClick={openBoard}>Open board window</Button>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            if (!tooLarge) setState((previous) => ({ ...previous, contents: rows }))
          }}
        >
          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium">Message</label>
            <textarea
              id="message"
              rows={BOARD_HEIGHT}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              aria-describedby="message-help"
              aria-invalid={tooLarge}
              className="w-full resize-y rounded-md border bg-background p-3 font-mono uppercase focus-visible:outline-2 focus-visible:outline-ring"
              placeholder={'HELLO\nWORLD'}
            />
            <p id="message-help" className="text-sm text-muted-foreground">
              Up to {BOARD_HEIGHT} lines of {BOARD_WIDTH} characters. Text is centered and
              uppercased. Unsupported characters appear as spaces.
            </p>
            {tooLarge && <p role="alert" className="text-sm text-destructive">Message exceeds the board size.</p>}
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={tooLarge}>Send to board</Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setDraft('')
                setState((previous) => ({ ...previous, contents: [] }))
              }}
            >
              Clear board
            </Button>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={state.sound}
              onChange={(event) => setState((previous) => ({ ...previous, sound: event.target.checked }))}
            />
            Flip sounds
          </label>
          <p className="text-xs text-muted-foreground">
            Click or press a key in the board window once to enable audio.
          </p>
        </form>
      </section>
    </main>
  )
}

export default App
