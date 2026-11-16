import type { Meta, StoryObj } from '@storybook/react-vite'
import { Spinner } from './spinner'

const meta = {
  title: 'UI/Spinner',
  component: Spinner,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Large: Story = { args: { className: 'size-8' } }
export const WithText: Story = {
  args: { 'aria-label': 'Updating board' },
  render: (args) => (
    <div className="flex items-center gap-2 text-sm">
      <Spinner {...args} />
      <span>Updating board</span>
    </div>
  ),
}
