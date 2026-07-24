import type { Meta, StoryObj } from '@storybook/react';
import { RadioGroup, RadioGroupItem } from './radio-group';

/**
 * `RadioGroup` — nhóm nút chọn 1-trong-nhiều. Mỗi lựa chọn là một
 * `RadioGroupItem` với `value` riêng; `defaultValue` chọn mục mặc định.
 */
const meta = {
  title: 'UI-Components/RadioGroup',
  component: RadioGroup,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="a" className="flex flex-col gap-2">
      {[
        { value: 'a', label: 'Lựa chọn A' },
        { value: 'b', label: 'Lựa chọn B' },
        { value: 'c', label: 'Lựa chọn C' },
      ].map(({ value, label }) => (
        <label key={value} className="flex items-center gap-2 text-sm">
          <RadioGroupItem value={value} /> {label}
        </label>
      ))}
    </RadioGroup>
  ),
};
