import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState, type ComponentProps } from 'react'
import { Flap } from './Flap'
import { Root } from './Root'

type StoryArgs = ComponentProps<typeof Flap> & Pick<ComponentProps<typeof Root>, 'size'>

const meta = {
  title: 'Flap',
  component: Flap,
  parameters: { layout: 'centered' },
  args: { children: 'A', flap: 'top', size: 'small' },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    flap: {
      control: 'select',
      options: ['top', 'bottom', 'top-stationary', 'bottom-stationary'],
    },
  },
} satisfies Meta<StoryArgs>

type DemoArgs = Omit<StoryArgs, 'children'> & {
  children: (args: StoryArgs & { rotate: number }) => React.ReactNode
}

const Demo = ({ children, className, size, ...args }: DemoArgs) => {
  const [rotate, setRotate] = useState(0)

  return (
    <div className="flex flex-col gap-2 items-center perspective-distant transform-3d">
      <Root size={size} className={className}>
        {children({ ...args, rotate })}
      </Root>
      <input
        type="range"
        min="0"
        max="180"
        value={rotate}
        onChange={(e) => setRotate(Number(e.target.value))}
      />
    </div>
  )
}

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: ({ children, ...args }) => (
    <Demo {...args}>
      {({ rotate, flap }) => (
        <Flap flap={flap} rotate={rotate}>
          {children}
        </Flap>
      )}
    </Demo>
  ),
}

export const Four: Story = {
  render: ({ children, ...args }) => (
    <Demo {...args}>
      {({ rotate }) => (
        <>
          <Flap flap="top-stationary" rotate={rotate}>
            B
          </Flap>
          <Flap flap="bottom-stationary" rotate={rotate}>
            {children}
          </Flap>
          <Flap flap="top" rotate={rotate}>
            {children}
          </Flap>
          <Flap flap="bottom" rotate={rotate}>
            B
          </Flap>
        </>
      )}
    </Demo>
  ),
}

export const Animated: Story = {
  render: ({ children, size }: StoryArgs) => (
    <div className="flex flex-col gap-2 items-center perspective-distant transform-3d">
      <Root size={size}>
        <Flap flap="top-stationary">B</Flap>
        <Flap flap="bottom-stationary">{children}</Flap>
        <Flap flap="top" animate>
          {children}
        </Flap>
        <Flap flap="bottom" animate>
          B
        </Flap>
      </Root>
    </div>
  ),
}
