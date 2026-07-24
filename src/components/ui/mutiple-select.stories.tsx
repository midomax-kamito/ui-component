import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { MultipleSelect, type OptionItemType } from './mutiple-select';

/**
 * `MultipleSelect` — chọn nhiều giá trị, hiển thị dạng tag. `maxTagCount` giới
 * hạn số tag hiện, phần dư gộp thành `+N`.
 */
const meta = {
  title: 'UI-Components/MultipleSelect',
  component: MultipleSelect,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { options: [] }, // story tự render; thoả prop bắt buộc
} satisfies Meta<typeof MultipleSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

const options: OptionItemType[] = [
  { title: 'Item 1', value: '1' },
  { title: 'Item 2', value: '2' },
  { title: 'Item 3', value: '3' },
  { title: 'Item 4', value: '4' },
];

export const Default: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>(['1', '2']);
    return (
      <div className="w-72">
        <MultipleSelect
          options={options}
          value={value}
          maxTagCount={1}
          placeholder="Chọn nhiều mục"
          onChange={(v) => setValue((v as string[]) ?? [])}
        />
      </div>
    );
  },
};
