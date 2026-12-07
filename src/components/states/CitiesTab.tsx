import type { BoardSession } from '@/lib/useBoardSession'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { CitiesDisplay } from './CitiesDisplay'
import type { City } from './cities'

type CitiesTabProps = {
  session: BoardSession
  checkpoints: readonly (readonly City[])[]
  progress: number
  setProgress: (progress: number) => void
}

export const CitiesTab = ({ session, checkpoints, progress, setProgress }: CitiesTabProps) => {
  return (
    <>
      <CitiesDisplay session={session} cities={checkpoints[progress]} />
      <div className="flex items-center justify-between">
        <div>Checkpoint</div>
        <ToggleGroup
          aria-label="Cities progress"
          className="max-w-full flex-wrap"
          size="sm"
          spacing={1}
          variant="outline"
          value={[String(progress)]}
          onValueChange={([value]) => {
            if (value !== undefined) setProgress(Number(value))
          }}
        >
          {checkpoints.map((_, index) => (
            <ToggleGroupItem key={index} value={String(index)}>
              {index}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    </>
  )
}
