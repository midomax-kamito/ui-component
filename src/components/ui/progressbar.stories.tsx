import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from './progressbar';

/**
 * `Progress` — thanh tiến trình. Truyền `value` (0–100) để đặt phần trăm hoàn
 * thành.
 */
const meta = {
  title: 'UI-Components/Progress',
  component: Progress,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
  },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { value: 60 },
  render: (args) => (
    <div className="w-72">
      <Progress {...args} />
    </div>
  ),
};

/** Vài mức tiến trình. */
export const Steps: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-3">
      {[0, 25, 50, 75, 100].map((v) => (
        <Progress key={v} value={v} />
      ))}
    </div>
  ),
};
