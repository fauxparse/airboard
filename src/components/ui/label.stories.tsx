import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from './checkbox'
import { Input } from './input'
import { Label } from './label'

const meta = {
  title: 'UI/Label',
  component: Label,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { children: 'Board name', htmlFor: 'board-name' },
  render: (args) => (
    <div className="grid w-80 max-w-full gap-2">
      <Label {...args} />
      <Input id={args.htmlFor} placeholder="Departure board" />
    </div>
  ),
} satisfies Meta<typeof Label>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithCheckbox: Story = {
  args: { children: 'Enable sound', htmlFor: 'sound' },
  render: (args) => (
    <div className="flex items-center gap-2">
      <Checkbox id={args.htmlFor} />
      <Label {...args} />
    </div>
  ),
}
export const Disabled: Story = {
  args: { children: 'Enable sound', htmlFor: 'disabled-sound' },
  render: (args) => (
    <div className="flex items-center gap-2">
      <Checkbox id={args.htmlFor} disabled />
      <Label {...args} />
    </div>
  ),
}
