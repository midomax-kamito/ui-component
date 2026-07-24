import type { Meta, StoryObj } from '@storybook/react';
import { InputNumber } from './number-input';

/**
 * `InputNumber` — ô nhập số. Hỗ trợ `decimal` (số chữ số thập phân), `icon`,
 * `placeholder`, và `onSubmitValue`.
 */
const meta = {
  title: 'UI-Components/InputNumber',
  component: InputNumber,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    placeholder: { control: 'text' },
    decimal: { control: { type: 'number' } },
    disabled: { control: 'boolean' },
  },
  args: { placeholder: 'Nhập số...' },
} satisfies Meta<typeof InputNumber>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <div className="w-72">
      <InputNumber {...args} />
    </div>
  ),
};

/** Cho phép 2 chữ số thập phân. */
export const Decimal: Story = {
  render: () => (
    <div className="w-72">
      <InputNumber decimal={2} placeholder="0.00" />
    </div>
  ),
};
