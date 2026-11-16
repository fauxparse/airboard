import { useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { useBoardSession } from '@/lib/useBoardSession'
import { Textarea } from './ui/textarea'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from './ui/field'
import { Checkbox } from './ui/checkbox'
import {
  NumberInput,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputInput,
} from './ui/number-input'

export const ControlPanel = ({ sessionId }: { sessionId: string }) => {
  const { state, setState } = useBoardSession('control', sessionId)
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')
  const boardWindow = useRef<Window | null>(null)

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

  const rows = draft.split('\n')
  const tooLarge = rows.length > state.height || rows.some((row) => row.length > state.width)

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
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            if (!tooLarge) setState((previous) => ({ ...previous, contents: rows }))
          }}
        >
          <FieldGroup className="grid grid-cols-2 grid-rows-2 gap-x-10 gap-y-1 grid-flow-col-dense">
            <FieldLabel>Rows</FieldLabel>
            <Field>
              <NumberInput
                id="rows"
                name="rows"
                value={state.height}
                min={1}
                max={20}
                onValueChange={({ value }) => {
                  setState((previous) => ({ ...previous, height: Number(value) }))
                }}
              >
                <NumberInputGroup>
                  <NumberInputDecrement />
                  <NumberInputInput value={state.height} />
                  <NumberInputIncrement />
                </NumberInputGroup>
              </NumberInput>
            </Field>
            <FieldLabel>Columns</FieldLabel>
            <Field>
              <NumberInput
                id="columns"
                name="columns"
                value={state.width}
                min={1}
                max={50}
                onValueChange={({ value }) => {
                  setState((previous) => ({ ...previous, width: Number(value) }))
                }}
              >
                <NumberInputGroup>
                  <NumberInputDecrement />
                  <NumberInputInput value={state.width} />
                  <NumberInputIncrement />
                </NumberInputGroup>
              </NumberInput>
            </Field>
          </FieldGroup>
          <FieldGroup>
            <FieldLabel htmlFor="message">Message</FieldLabel>
            <Field>
              <Textarea
                id="message"
                rows={state.height}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                aria-describedby="message-help"
                aria-invalid={tooLarge}
                className="font-mono w-full"
                placeholder={'HELLO\nWORLD'}
              />
            </Field>
            <FieldDescription>
              Up to {state.height} lines of {state.width} characters. Text is centered and
              uppercased. Unsupported characters appear as spaces.
            </FieldDescription>
            {tooLarge && <FieldError>Message exceeds the board size.</FieldError>}
          </FieldGroup>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={tooLarge}>
              Send to board
            </Button>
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
          <FieldGroup className="w-fit whitespace-nowrap">
            <Field orientation="horizontal">
              <Checkbox
                id="terms"
                name="sound"
                checked={state.sound}
                onCheckedChange={(sound) => setState((previous) => ({ ...previous, sound }))}
              />
              <FieldLabel htmlFor="terms">Flip sounds</FieldLabel>
            </Field>
            <FieldDescription>
              Click or press a key in the board window once to enable audio.
            </FieldDescription>
          </FieldGroup>
        </form>
      </section>
    </main>
  )
}
