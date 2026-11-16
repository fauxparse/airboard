import type { Meta, StoryObj } from '@storybook/react-vite'
import { Board } from './Board'
import { useState } from 'react'
import { Button } from './ui/button'

const meta = {
  title: 'Board',
  component: Board,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Board>

export default meta

type Story = StoryObj<typeof meta>

const Demo = () => {
  const [contents, setContents] = useState<string[]>([])

  return (
    <div className="flex flex-col gap-4 w-full items-center">
      <Board className="w-full" width={12} height={4} contents={contents} />
      <Button onClick={() => setContents(contents.length ? [] : ['Hello', 'world'])}>
        Click me
      </Button>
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
