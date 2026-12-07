import type { BoardSession } from '@/lib/useBoardSession'
import { useCallback, useState } from 'react'
import { Field, FieldDescription, FieldGroup, FieldLabel } from '../ui/field'
import { Button } from '../ui/button'
import { Textarea } from '../ui/textarea'

export const Custom = ({ session }: { session: BoardSession }) => {
  const { state, setState } = session
  const boardText = state.contents.join('\n')
  const [edit, setEdit] = useState(boardText)

  const send = useCallback(
    (draft: string) => {
      setState((previous) => ({
        ...previous,
        contents: draft.split('\n'),
      }))
    },
    [setState],
  )

  return (
    <>
      <FieldGroup>
        <FieldLabel htmlFor="message">Message</FieldLabel>
        <Field>
          <Textarea
            id="message"
            rows={state.height}
            value={edit}
            onChange={(event) => setEdit(event.target.value)}
            aria-describedby="message-help"
            className="font-mono w-full"
          />
        </Field>
        <FieldDescription>
          Up to {state.height} lines of {state.width} characters. Text is centered and uppercased.
          Unsupported characters appear as spaces.
        </FieldDescription>
      </FieldGroup>
      <div className="flex flex-wrap gap-3 mt-4">
        <Button type="button" onClick={() => send(edit)}>
          Send to board
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setEdit('')
            setState((previous) => ({ ...previous, contents: [] }))
          }}
        >
          Clear board
        </Button>
      </div>
    </>
  )
}
