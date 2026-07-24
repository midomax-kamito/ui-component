import type { Meta, StoryObj } from '@storybook/react';
import { ScrollArea } from './scroll-area';

/**
 * `ScrollArea` — vùng cuộn có thanh cuộn tuỳ biến. Đặt chiều cao cố định qua
 * `className`, nội dung dài sẽ cuộn bên trong.
 */
const meta = {
  title: 'UI-Components/ScrollArea',
  component: ScrollArea,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <ScrollArea className="h-48 w-64 rounded-lg border p-3">
      <div className="flex flex-col gap-2 text-sm">
        {Array.from({ length: 30 }, (_, i) => (
          <div key={i}>Dòng nội dung số {i + 1}</div>
        ))}
      </div>
    </ScrollArea>
  ),
};
