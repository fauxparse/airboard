import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Switch } from './switch'
import { Label } from './label'

const meta = {
  title: 'UI/Switch',
  component: Switch,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { id: 'switch-sound', size: 'default' },
  argTypes: { size: { control: 'select', options: ['sm', 'default'] } },
  decorators: [
    (Story, context) => (
      <div className="flex items-center gap-2">
        <Story />
        <Label htmlFor={context.args.id}>Enable sound</Label>
      </div>
    ),
  ],
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Checked: Story = { args: { id: 'checked-switch', defaultChecked: true } }
export const Small: Story = { args: { id: 'small-switch', size: 'sm' } }
export const SmallChecked: Story = {
  args: { id: 'small-checked-switch', size: 'sm', defaultChecked: true },
}
export const Disabled: Story = { args: { id: 'disabled-switch', disabled: true } }
export const DisabledChecked: Story = {
  args: { id: 'disabled-checked-switch', disabled: true, defaultChecked: true },
}
export const Invalid: Story = { args: { id: 'invalid-switch', 'aria-invalid': true } }

export const Controlled: Story = {
  args: { id: 'controlled-switch' },
  render: function Controlled(args) {
    const [checked, setChecked] = useState(false)
    return <Switch {...args} checked={checked} onCheckedChange={setChecked} />
  },
}
