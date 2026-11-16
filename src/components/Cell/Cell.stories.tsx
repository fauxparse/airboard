import type { Meta, StoryObj } from '@storybook/react-vite'
import { Cell } from './index'

const meta = {
  title: 'Cell',
  component: Cell,
  parameters: { layout: 'centered' },
  args: { contents: 'A', size: 'small', sound: true },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
  },
} satisfies Meta<typeof Cell>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
