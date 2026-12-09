import { useCallback, useEffect, useState } from 'react'
import { Board } from '@/components/Board'
import { Button } from '@/components/ui/button'
import { useBoardSession } from '@/lib/useBoardSession'

export const BoardWindow = ({ sessionId }: { sessionId: string }) => {
  const { state } = useBoardSession('board', sessionId)
  const [error, setError] = useState('')

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
      setError('')
    } catch {
      setError('Fullscreen is unavailable. Use your browser’s fullscreen command.')
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.key.toLowerCase() !== 'f'
      ) {
        return
      }

      event.preventDefault()
      void toggleFullscreen()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [toggleFullscreen])

  return (
    <main className="group relative flex min-h-svh items-center justify-center bg-board p-4">
      <Board
        className="w-full max-w-[min(100%,160svh)]"
        width={state.width}
        height={state.height}
        contents={state.contents}
        sound={state.sound}
      />
      <Button
        variant="outline"
        className="absolute right-4 top-4 opacity-0 transition-opacity hover:opacity-100"
        aria-keyshortcuts="F"
        onClick={toggleFullscreen}
      >
        Toggle fullscreen
      </Button>
      {error && (
        <p role="alert" className="absolute bottom-4 text-sm">
          {error}
        </p>
      )}
    </main>
  )
}
