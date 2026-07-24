import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './text-input';

/**
 * `Input` — ô nhập văn bản. Có `variant` (default / success / error), `size`
 * (sm / md / lg), hỗ trợ `prefix` / `suffix`, `clearable`, `onPressEnter`.
 */
const meta = {
  title: 'UI-Components/Input',
  component: Input,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      options: ['default', 'success', 'error'],
      control: { type: 'select' },
    },
    size: { options: ['sm', 'md', 'lg'], control: { type: 'select' } },
    placeholder: { control: 'text' },
    clearable: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: { placeholder: 'Nhập nội dung...' },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { variant: 'default', size: 'md' },
  render: (args) => (
    <div className="w-72">
      <Input {...args} />
    </div>
  ),
};

/** Các trạng thái variant. */
export const Variants: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-3">
      <Input variant="default" placeholder="Mặc định" />
      <Input variant="success" placeholder="Hợp lệ" />
      <Input variant="error" placeholder="Lỗi" />
      <Input disabled placeholder="Vô hiệu" />
    </div>
  ),
};
