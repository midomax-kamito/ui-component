import type { Meta, StoryObj } from '@storybook/react';
import { Spin } from './spin';

/**
 * `Spin` — phủ lớp loading lên trên nội dung con khi `loading` = true. Dùng bọc
 * quanh vùng đang tải dữ liệu; `fullScreen` để phủ toàn màn hình.
 */
const meta = {
  title: 'UI-Components/Spin',
  component: Spin,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    loading: { control: 'boolean' },
    size: { options: ['xs', 'sm', 'md', 'l', 'lg'], control: { type: 'select' } },
  },
} satisfies Meta<typeof Spin>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Bật/tắt `loading` trong Controls để xem lớp phủ. */
export const Playground: Story = {
  args: { loading: true, size: 'md' },
  render: (args) => (
    <Spin {...args} className="h-40 w-64">
      <div className="flex h-40 w-64 items-center justify-center rounded-lg border bg-gray-50 text-sm text-gray-600">
        Nội dung phía sau lớp loading
      </div>
    </Spin>
  ),
};
