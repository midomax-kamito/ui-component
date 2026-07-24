import type { Meta, StoryObj } from '@storybook/react';
import { AspectRatio } from './aspect-ratio';

/**
 * `AspectRatio` — giữ nội dung con theo tỉ lệ khung hình cố định (`ratio`), ví
 * dụ 16/9, 1/1, 4/3.
 */
const meta = {
  title: 'UI-Components/AspectRatio',
  component: AspectRatio,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof AspectRatio>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Khung 16/9. */
export const Ratio16x9: Story = {
  render: () => (
    <div className="w-80">
      <AspectRatio ratio={16 / 9}>
        <div className="flex h-full w-full items-center justify-center rounded-lg bg-primary-100 text-sm text-primary-700">
          16 / 9
        </div>
      </AspectRatio>
    </div>
  ),
};

/** Khung vuông 1/1. */
export const Square: Story = {
  render: () => (
    <div className="w-56">
      <AspectRatio ratio={1}>
        <div className="flex h-full w-full items-center justify-center rounded-lg bg-gray-100 text-sm text-gray-600">
          1 / 1
        </div>
      </AspectRatio>
    </div>
  ),
};
