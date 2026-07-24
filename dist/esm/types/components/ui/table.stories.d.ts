import type { StoryObj } from '@storybook/react';
import { Table } from './table';
/**
 * `Table` — bảng dữ liệu (rc-table). Truyền `columns` (`{ title, dataIndex }`)
 * và `data`. Hỗ trợ `striped`, `checkable`, `pagination`.
 */
declare const meta: {
    title: string;
    component: typeof Table;
    parameters: {
        layout: string;
    };
    tags: string[];
    args: {
        columns: never[];
        data: never[];
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
/** Bảng có sọc xen kẽ. */
export declare const Striped: Story;
