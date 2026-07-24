import type { StoryObj } from '@storybook/react';
import React from 'react';
/**
 * `Pagination` — phân trang. Là component **controlled**: truyền `pageIndex`,
 * `pageSize`, `total` và cập nhật qua `onChange`. `delta` điều chỉnh số trang
 * hiển thị quanh trang hiện tại.
 */
declare const meta: {
    title: string;
    component: React.FC<import("./pagination").PaginationProps>;
    parameters: {
        layout: string;
    };
    tags: string[];
    args: {
        pageIndex: number;
        pageSize: number;
        total: number;
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
