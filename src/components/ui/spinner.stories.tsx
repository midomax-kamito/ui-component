import type { Meta, StoryObj } from '@storybook/react';
import { Spinner } from './spinner';

/**
 * `Spinner` — vòng quay loading. Có `variant` (primary / secondary) và `size`
 * (xs → lg).
 */
const meta = {
  title: 'UI-Components/Spinner',
  component: Spinner,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: { options: ['primary', 'secondary'], control: { type: 'select' } },
    size: { options: ['xs', 'sm', 'md', 'l', 'lg'], control: { type: 'select' } },
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { variant: 'primary', size: 'md' },
};

/** Các kích thước. */
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      {(['xs', 'sm', 'md', 'l', 'lg'] as const).map((s) => (
        <Spinner key={s} size={s} />
      ))}
    </div>
  ),
};
