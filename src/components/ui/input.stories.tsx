import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from './input'

const meta = {
  title: 'UI/Input',
  component: Input,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { 'aria-label': 'Board name', placeholder: 'Departure board' },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithValue: Story = { args: { defaultValue: 'Departure board' } }
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Departure board' } }
export const ReadOnly: Story = { args: { readOnly: true, defaultValue: 'Departure board' } }
export const Invalid: Story = { args: { 'aria-invalid': true, defaultValue: 'Name already taken' } }
export const Password: Story = {
  args: { type: 'password', 'aria-label': 'Password', placeholder: 'Enter password' },
}
export const File: Story = {
  args: { type: 'file', 'aria-label': 'Import board', placeholder: undefined },
}
