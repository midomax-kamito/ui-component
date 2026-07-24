import type { Meta, StoryObj } from '@storybook/react';
import dayjs from 'dayjs';
import { TextareaAutosize, NumberInput, SingleSelect, DatePicker } from '.';

/**
 * `DocumentEditor` — bộ control nhúng inline dùng trong trình soạn tài liệu:
 * `TextareaAutosize`, `NumberInput`, `SingleSelect`, `DatePicker`. Nhẹ, tối giản
 * viền để chèn giữa dòng văn bản.
 */
const meta = {
  title: 'UI-Components/DocumentEditor',
  component: SingleSelect,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: { options: [] }, // story tự render; thoả prop bắt buộc của SingleSelect
} satisfies Meta<typeof SingleSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
  { title: 'Năm', value: 'year' },
  { title: 'Quý', value: 'quarter' },
  { title: 'Tháng', value: 'month' },
];

/** Tất cả control của DocumentEditor. */
export const AllControls: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-3">
      <TextareaAutosize placeholder="Nhập văn bản..." />
      <NumberInput placeholder="Nhập số..." suffix="năm" stringMode />
      <SingleSelect options={options} allowClear placeholder="Chọn một mục" />
      <DatePicker picker="date" value={dayjs()} showNow />
    </div>
  ),
};
