import type { Meta, StoryObj } from '@storybook/react-vite'
import { Textarea } from './textarea'

const meta = {
  title: 'UI/Textarea',
  component: Textarea,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { 'aria-label': 'Board message', placeholder: 'Enter a message for the board' },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithValue: Story = { args: { defaultValue: 'HELLO\nWORLD' } }
export const Disabled: Story = { args: { disabled: true, defaultValue: 'HELLO\nWORLD' } }
export const ReadOnly: Story = { args: { readOnly: true, defaultValue: 'HELLO\nWORLD' } }
export const Invalid: Story = {
  args: { 'aria-invalid': true, defaultValue: 'This message is too long for the board.' },
}
