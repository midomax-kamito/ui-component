import type { Meta, StoryObj } from '@storybook/react';
import { Empty } from './empty';
import { Button } from './button';

/**
 * `Empty` — trạng thái rỗng "không có dữ liệu". Tuỳ chỉnh `description`, ảnh
 * (`image`, hoặc `Empty.PRESENTED_IMAGE_SIMPLE`) và nội dung con (nút hành động).
 */
const meta = {
  title: 'UI-Components/Empty',
  component: Empty,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    description: { control: 'text' },
  },
} satisfies Meta<typeof Empty>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { description: 'Không có dữ liệu' },
};

/** Ảnh rút gọn (`PRESENTED_IMAGE_SIMPLE`). */
export const SimpleImage: Story = {
  render: () => (
    <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Danh sách trống" />
  ),
};

/** Kèm nút hành động. */
export const WithAction: Story = {
  render: () => (
    <Empty description="Chưa có mục nào">
      <div className="mt-3 text-center">
        <Button size="sm">Thêm mới</Button>
      </div>
    </Empty>
  ),
};
