import type { Meta, StoryObj } from '@storybook/react';
import { Table, type ColumnsType } from './table';

/**
 * `Table` — bảng dữ liệu (rc-table). Truyền `columns` (`{ title, dataIndex }`)
 * và `data`. Hỗ trợ `striped`, `checkable`, `pagination`.
 */
const meta = {
  title: 'UI-Components/Table',
  component: Table,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: { columns: [], data: [] }, // story tự render; thoả prop bắt buộc
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

type Row = { key: string; name: string; role: string; age: number };

const columns: ColumnsType<Row> = [
  { title: 'Tên', dataIndex: 'name', key: 'name' },
  { title: 'Vai trò', dataIndex: 'role', key: 'role' },
  { title: 'Tuổi', dataIndex: 'age', key: 'age' },
];

const data: Row[] = [
  { key: '1', name: 'Nguyễn Văn A', role: 'Admin', age: 30 },
  { key: '2', name: 'Trần Thị B', role: 'Editor', age: 25 },
  { key: '3', name: 'Lê Văn C', role: 'Viewer', age: 28 },
];

export const Default: Story = {
  render: () => <Table columns={columns} data={data} />,
};

/** Bảng có sọc xen kẽ. */
export const Striped: Story = {
  render: () => <Table columns={columns} data={data} striped />,
};
