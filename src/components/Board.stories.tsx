import type { Meta, StoryObj } from '@storybook/react-vite'
import { Board } from './Board'
import { useState } from 'react'
import { Button } from './ui/button'
import { Switch } from './ui/switch'
import { Label } from './ui/label'

const meta = {
  title: 'Board',
  component: Board,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Board>

export default meta

type Story = StoryObj<typeof meta>

const Demo = () => {
  const [contents, setContents] = useState<string[]>([])
  const [sound, setSound] = useState(true)

  return (
    <div className="flex flex-col gap-4 w-full items-center">
      <Board className="w-full" width={12} height={4} contents={contents} sound={sound} />
      <Button onClick={() => setContents(contents.length ? [] : ['Hello', 'world'])}>
        Click me
      </Button>
      <div className="flex items-center gap-2">
        <Switch id="board-sound" checked={sound} onCheckedChange={setSound} />
        <Label htmlFor="board-sound">Sound</Label>
      </div>
    </div>
  )
}

export const Default: Story = {
  args: {
    width: 5,
    height: 2,
    contents: [],
  },
  render: () => <Demo />,
}
