import type { Meta, StoryObj } from '@storybook/react';
import { Separator } from './separator';

/**
 * `Separator` — đường kẻ ngăn cách nội dung, ngang (`horizontal`) hoặc dọc
 * (`vertical`).
 */
const meta = {
  title: 'UI-Components/Separator',
  component: Separator,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Kẻ ngang giữa hai khối. */
export const Horizontal: Story = {
  render: () => (
    <div className="w-64 text-sm">
      <p>Phần trên</p>
      <Separator className="my-3" />
      <p>Phần dưới</p>
    </div>
  ),
};

/** Kẻ dọc giữa các mục trên cùng hàng. */
export const Vertical: Story = {
  render: () => (
    <div className="flex h-6 items-center gap-3 text-sm">
      <span>Trang chủ</span>
      <Separator orientation="vertical" />
      <span>Giới thiệu</span>
      <Separator orientation="vertical" />
      <span>Liên hệ</span>
    </div>
  ),
};
