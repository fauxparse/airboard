import type { Meta, StoryObj } from '@storybook/react-vite'
import { Separator } from './separator'

const meta = {
  title: 'UI/Separator',
  component: Separator,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { orientation: 'horizontal' },
  argTypes: { orientation: { control: 'select', options: ['horizontal', 'vertical'] } },
  render: (args) =>
    args.orientation === 'vertical' ? (
      <div className="flex h-8 items-center gap-4 text-sm">
        <span>Board</span>
        <Separator {...args} />
        <span>Settings</span>
      </div>
    ) : (
      <div className="grid w-80 max-w-full gap-4 text-sm">
        <span>Board settings</span>
        <Separator {...args} />
        <span>Sound and display</span>
      </div>
    ),
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

export const Horizontal: Story = {}
export const Vertical: Story = { args: { orientation: 'vertical' } }
