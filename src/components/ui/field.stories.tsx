import type { Meta, StoryObj } from '@storybook/react-vite'
import { useId } from 'react'
import { Checkbox } from './checkbox'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from './field'
import { Input } from './input'
import { Textarea } from './textarea'

const meta = {
  title: 'UI/Field',
  component: Field,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { orientation: 'vertical' },
  argTypes: {
    orientation: { control: 'select', options: ['vertical', 'horizontal', 'responsive'] },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg p-4 sm:w-lg">
        <Story />
      </div>
    ),
  ],
  render: function Render(args) {
    const id = useId()
    return (
      <FieldGroup>
        <Field {...args}>
          <FieldLabel htmlFor={id}>Board name</FieldLabel>
          <Input id={id} placeholder="Departure board" />
          <FieldDescription>A name to identify this display.</FieldDescription>
        </Field>
      </FieldGroup>
    )
  },
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Horizontal: Story = { args: { orientation: 'horizontal' } }
export const Responsive: Story = { args: { orientation: 'responsive' } }

export const Invalid: Story = {
  args: { invalid: true },
  render: (args) => (
    <Field {...args}>
      <FieldLabel htmlFor="invalid-name">Board name</FieldLabel>
      <Input id="invalid-name" defaultValue="Departures" aria-describedby="name-error" />
      <FieldDescription>Choose a unique name for this display.</FieldDescription>
      <FieldError id="name-error">A board with this name already exists.</FieldError>
    </Field>
  ),
}

export const MultipleErrors: Story = {
  args: { invalid: true },
  render: (args) => (
    <Field {...args}>
      <FieldLabel htmlFor="password">Password</FieldLabel>
      <Input
        id="password"
        type="password"
        defaultValue="short"
        aria-describedby="password-errors"
      />
      <FieldError
        id="password-errors"
        errors={[
          { message: 'Use at least 12 characters.' },
          { message: 'Include at least one number.' },
          { message: 'Use at least 12 characters.' },
        ]}
      />
    </Field>
  ),
}

export const Disabled: Story = {
  render: (args) => (
    <Field {...args} data-disabled="true">
      <FieldLabel htmlFor="disabled-name">Board name</FieldLabel>
      <Input id="disabled-name" disabled defaultValue="Departure board" />
      <FieldDescription>You do not have permission to rename this board.</FieldDescription>
    </Field>
  ),
}

export const WithTextarea: Story = {
  render: (args) => (
    <Field {...args}>
      <FieldLabel htmlFor="message">Message</FieldLabel>
      <Textarea id="message" placeholder="HELLO WORLD" />
      <FieldDescription>Up to four lines of twelve characters.</FieldDescription>
    </Field>
  ),
}

export const WithCheckbox: Story = {
  args: { orientation: 'horizontal' },
  render: (args) => (
    <Field {...args}>
      <Checkbox id="sound" defaultChecked />
      <FieldContent>
        <FieldLabel htmlFor="sound">Enable sound</FieldLabel>
        <FieldDescription>Play a shuffle as each character changes.</FieldDescription>
      </FieldContent>
    </Field>
  ),
}

export const ChoiceCard: Story = {
  args: { orientation: 'horizontal' },
  render: (args) => (
    <FieldLabel>
      <Field {...args}>
        <FieldContent>
          <FieldTitle>Enable sound</FieldTitle>
          <FieldDescription>Play a shuffle as each character changes.</FieldDescription>
        </FieldContent>
        <Checkbox defaultChecked />
      </Field>
    </FieldLabel>
  ),
}

export const Grouped: Story = {
  render: (args) => (
    <FieldSet>
      <FieldLegend>Board settings</FieldLegend>
      <FieldDescription>Configure the display and its playback.</FieldDescription>
      <FieldGroup>
        <Field {...args}>
          <FieldLabel htmlFor="group-name">Board name</FieldLabel>
          <Input id="group-name" defaultValue="Departure board" />
        </Field>
        <FieldSeparator>Playback</FieldSeparator>
        <Field {...args} orientation="horizontal">
          <Checkbox id="group-sound" defaultChecked />
          <FieldContent>
            <FieldLabel htmlFor="group-sound">Enable sound</FieldLabel>
            <FieldDescription>Play character flip sounds.</FieldDescription>
          </FieldContent>
        </Field>
        <FieldSeparator />
        <Field {...args}>
          <FieldLabel htmlFor="group-message">Message</FieldLabel>
          <Textarea id="group-message" placeholder="HELLO WORLD" />
        </Field>
      </FieldGroup>
    </FieldSet>
  ),
}
