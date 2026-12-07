import { useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { useBoardSession } from '@/lib/useBoardSession'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Preshow } from './states/Preshow'
import { Blank } from './states/Blank'
import { CitiesTab } from './states/CitiesTab'
import { Final } from './states/Final'
import { Custom } from './states/Custom'
import { createCitiesCheckpoints } from './states/cities'

export const ControlPanel = ({ sessionId }: { sessionId: string }) => {
  const session = useBoardSession('control', sessionId)
  const [error, setError] = useState('')
  const boardWindow = useRef<Window | null>(null)
  const [progress, setProgress] = useState(0)
  const [citiesCheckpoints] = useState(createCitiesCheckpoints)

  const openBoard = () => {
    if (boardWindow.current && !boardWindow.current.closed) {
      boardWindow.current.focus()
      return
    }
    const url = new URL(window.location.href)
    url.search = new URLSearchParams({ board: sessionId }).toString()
    boardWindow.current = window.open(url, `airboard-${sessionId}`, 'popup,width=1200,height=700')
    setError(boardWindow.current ? '' : 'Allow pop-ups for this site, then open the board again.')
  }

  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <section className="w-full max-w-xl space-y-6 rounded-xl border bg-card p-8 shadow-sm">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">Board control</h1>
          <p className="text-sm leading-6 text-muted-foreground">
            Open the board, move its window to your display, then turn on fullscreen there.
          </p>
        </header>
        <Button onClick={openBoard}>Open board window</Button>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <Tabs defaultValue="blank">
          <TabsList aria-label="Board presets" className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="blank">Blank</TabsTrigger>
            <TabsTrigger value="pre-show">Pre-show</TabsTrigger>
            <TabsTrigger value="cities">Cities</TabsTrigger>
            <TabsTrigger value="final">Final</TabsTrigger>
            <TabsTrigger value="custom">Custom</TabsTrigger>
          </TabsList>
          <TabsContent value="blank">
            <Blank session={session} />
          </TabsContent>
          <TabsContent value="pre-show">
            <Preshow session={session}>
              {({ state, dispatch }) => (
                <div className="flex gap-2 items-center">
                  <Button
                    onClick={() => dispatch({ type: 'run' })}
                    disabled={state.state === 'running'}
                  >
                    {state.state === 'running' ? 'Running' : 'Run'}
                  </Button>
                  <Button variant="outline" onClick={() => dispatch({ type: 'reset' })}>
                    Reset
                  </Button>
                  <Button variant="outline" onClick={() => dispatch({ type: 'finish' })}>
                    Finish
                  </Button>
                </div>
              )}
            </Preshow>
          </TabsContent>
          <TabsContent value="cities">
            <CitiesTab
              session={session}
              checkpoints={citiesCheckpoints}
              progress={progress}
              setProgress={setProgress}
            />
          </TabsContent>
          <TabsContent value="final">
            <Final session={session} />
          </TabsContent>
          <TabsContent value="custom">
            <Custom session={session} />
          </TabsContent>
        </Tabs>
      </section>
    </main>
  )
}
