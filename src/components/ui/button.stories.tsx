import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowRightIcon, PlusIcon } from 'lucide-react'
import { Button, type ButtonProps } from './button'

const meta = {
  title: 'UI/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { children: 'Send to board' },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'outline', 'ghost', 'destructive', 'link'],
    },
    size: {
      control: 'select',
      options: [
        'xs',
        'sm',
        'md',
        'lg',
        'xl',
        'icon-xs',
        'icon-sm',
        'icon-md',
        'icon-lg',
        'icon-xl',
      ],
    },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true } }
export const Loading: Story = { args: { isLoading: true } }
export const Pill: Story = { args: { pill: true } }
export const WithoutClickEffect: Story = { args: { clickEffect: false } }

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {(
        ['default', 'secondary', 'outline', 'ghost', 'destructive', 'link'] satisfies NonNullable<
          ButtonProps['variant']
        >[]
      ).map((variant) => (
        <Button {...args} key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {(['xs', 'sm', 'md', 'lg', 'xl'] satisfies NonNullable<ButtonProps['size']>[]).map((size) => (
        <Button {...args} key={size} size={size}>
          {size}
        </Button>
      ))}
    </div>
  ),
}

export const IconSizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      {(
        ['icon-xs', 'icon-sm', 'icon-md', 'icon-lg', 'icon-xl'] satisfies NonNullable<
          ButtonProps['size']
        >[]
      ).map((size) => (
        <Button {...args} key={size} size={size} aria-label={`Add board (${size})`}>
          <PlusIcon />
        </Button>
      ))}
    </div>
  ),
}

export const WithIcon: Story = {
  args: {
    children: (
      <>
        Send to board <ArrowRightIcon data-icon="inline-end" />
      </>
    ),
  },
}

export const AsLink: Story = {
  args: {
    render: <a href="#board" />,
    nativeButton: false,
    variant: 'link',
    children: 'View board',
  },
}
