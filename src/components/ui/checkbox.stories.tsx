import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from './checkbox';

/**
 * `Checkbox` — ô chọn. Có `size` (sm / md / lg), hỗ trợ trạng thái
 * `checked` / `indeterminate` và `disabled`.
 */
const meta = {
  title: 'UI-Components/Checkbox',
  component: Checkbox,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { options: ['sm', 'md', 'lg'], control: { type: 'select' } },
    disabled: { control: 'boolean' },
    checked: {
      options: [true, false, 'indeterminate'],
      control: { type: 'select' },
    },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { size: 'md', defaultChecked: true },
};

/** Các trạng thái. */
export const States: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Checkbox />
      <Checkbox defaultChecked />
      <Checkbox checked="indeterminate" />
      <Checkbox disabled />
    </div>
  ),
};

/** Các kích thước. */
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Checkbox size="sm" defaultChecked />
      <Checkbox size="md" defaultChecked />
      <Checkbox size="lg" defaultChecked />
    </div>
  ),
};
