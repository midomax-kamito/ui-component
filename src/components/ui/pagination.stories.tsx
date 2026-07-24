import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Pagination } from './pagination';

/**
 * `Pagination` — phân trang. Là component **controlled**: truyền `pageIndex`,
 * `pageSize`, `total` và cập nhật qua `onChange`. `delta` điều chỉnh số trang
 * hiển thị quanh trang hiện tại.
 */
const meta = {
  title: 'UI-Components/Pagination',
  component: Pagination,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: { pageIndex: 1, pageSize: 10, total: 100 },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [pageIndex, setPageIndex] = React.useState(1);
    return (
      <Pagination
        {...args}
        pageIndex={pageIndex}
        onChange={({ pageIndex }) => setPageIndex(pageIndex)}
      />
    );
  },
};
