import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import {
  NumberInput,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputInput,
  NumberInputScrubber,
} from './number-input'

const meta = {
  title: 'UI/NumberInput',
  component: NumberInput,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { defaultValue: 12, min: 1, max: 24, size: 'md' },
  argTypes: { size: { control: 'select', options: ['sm', 'md', 'lg'] } },
  decorators: [
    (Story) => (
      <div className="w-64 max-w-full">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <NumberInput {...args}>
      <NumberInputScrubber>Columns</NumberInputScrubber>
      <NumberInputGroup>
        <NumberInputDecrement />
        <NumberInputInput />
        <NumberInputIncrement />
      </NumberInputGroup>
    </NumberInput>
  ),
} satisfies Meta<typeof NumberInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
export const Disabled: Story = { args: { disabled: true } }
export const Invalid: Story = { args: { invalid: true } }
export const Empty: Story = { args: { defaultValue: '' } }
export const AtMinimum: Story = { args: { defaultValue: 1 } }
export const AtMaximum: Story = { args: { defaultValue: 24 } }
export const DecimalStep: Story = { args: { defaultValue: 1.5, step: 0.5, min: 0, max: 10 } }
export const Currency: Story = {
  args: {
    defaultValue: 25,
    min: 0,
    max: 1000,
    locale: 'en-US',
    formatOptions: { style: 'currency', currency: 'USD' },
  },
  render: (args) => (
    <NumberInput {...args}>
      <NumberInputScrubber>Price</NumberInputScrubber>
      <NumberInputGroup>
        <NumberInputDecrement />
        <NumberInputInput />
        <NumberInputIncrement />
      </NumberInputGroup>
    </NumberInput>
  ),
}

export const WithoutSteppers: Story = {
  render: (args) => (
    <NumberInput {...args}>
      <NumberInputScrubber>Columns</NumberInputScrubber>
      <NumberInputGroup>
        <NumberInputInput />
      </NumberInputGroup>
    </NumberInput>
  ),
}

export const Controlled: Story = {
  render: function Controlled(args) {
    const [value, setValue] = useState('12')
    return (
      <div className="grid gap-3">
        <NumberInput {...args} value={value} onValueChange={(details) => setValue(details.value)}>
          <NumberInputScrubber>Columns</NumberInputScrubber>
          <NumberInputGroup>
            <NumberInputDecrement />
            <NumberInputInput />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
        <output className="text-sm text-muted-foreground">Value: {value || 'empty'}</output>
      </div>
    )
  },
}
