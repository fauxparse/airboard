import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Checkbox } from './checkbox'
import { Label } from './label'

const meta = {
  title: 'UI/Checkbox',
  component: Checkbox,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { id: 'sound' },
  decorators: [
    (Story, context) => (
      <div className="flex items-center gap-2">
        <Story />
        <Label htmlFor={context.args.id}>Enable sound</Label>
      </div>
    ),
  ],
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Checked: Story = { args: { id: 'checked-sound', defaultChecked: true } }
export const Indeterminate: Story = { args: { id: 'indeterminate-sound', indeterminate: true } }
export const Disabled: Story = { args: { id: 'disabled-sound', disabled: true } }
export const DisabledChecked: Story = {
  args: { id: 'disabled-checked-sound', disabled: true, defaultChecked: true },
}
export const Invalid: Story = { args: { id: 'invalid-sound', 'aria-invalid': true } }

export const Controlled: Story = {
  args: { id: 'controlled-sound' },
  render: function Controlled(args) {
    const [checked, setChecked] = useState(false)
    return <Checkbox {...args} checked={checked} onCheckedChange={setChecked} />
  },
}
