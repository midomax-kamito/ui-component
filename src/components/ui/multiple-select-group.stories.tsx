import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { MultipleSelectGroup } from './multiple-select-group';

/**
 * `MultipleSelectGroup` — chọn nhiều giá trị dạng nhóm (kèm avatar/email/mô tả).
 * Tương tự `MultipleSelect` nhưng option giàu thông tin hơn.
 */
const meta = {
  title: 'UI-Components/MultipleSelectGroup',
  component: MultipleSelectGroup,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { options: [], searchEmpty: 'Không có kết quả' },
} satisfies Meta<typeof MultipleSelectGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
  { title: 'Nguyễn Văn A', value: '1', email: 'a@example.com' },
  { title: 'Trần Thị B', value: '2', email: 'b@example.com' },
  { title: 'Lê Văn C', value: '3', email: 'c@example.com' },
];

export const Default: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>(['1']);
    return (
      <div className="w-80">
        <MultipleSelectGroup
          options={options}
          value={value}
          placeholder="Chọn thành viên"
          searchEmpty="Không có kết quả"
          onChange={(v) => setValue((v as string[]) ?? [])}
        />
      </div>
    );
  },
};
