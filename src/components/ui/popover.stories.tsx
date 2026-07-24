import type { Meta, StoryObj } from '@storybook/react';
import { Popover, PopoverTrigger, PopoverContent } from './popover';
import { Button } from './button';

/**
 * `Popover` — bong bóng nội dung nổi, mở từ `PopoverTrigger`. Nội dung đặt trong
 * `PopoverContent` (tự do: form nhỏ, mô tả, hành động...).
 */
const meta = {
  title: 'UI-Components/Popover',
  component: Popover,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button outline>Mở popover</Button>
      </PopoverTrigger>
      <PopoverContent className="w-64">
        <div className="text-sm">
          <p className="font-medium">Tiêu đề</p>
          <p className="mt-1 text-gray-600">
            Nội dung tuỳ ý hiển thị trong popover.
          </p>
        </div>
      </PopoverContent>
    </Popover>
  ),
};
