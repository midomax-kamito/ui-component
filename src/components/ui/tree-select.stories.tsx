import type { Meta, StoryObj } from '@storybook/react';
import { TreeSelect } from './tree-select';

/**
 * `TreeSelect` — cây lựa chọn phân cấp với checkbox (chọn cha → chọn con). Truyền
 * `treeData` (đệ quy `children`) và `defaultSelectedRowKeys`.
 */
const meta = {
  title: 'UI-Components/TreeSelect',
  component: TreeSelect,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: { treeData: [] }, // story tự render; thoả prop bắt buộc
} satisfies Meta<typeof TreeSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

const treeData = [
  { value: 'view', label: 'Xem thống kê', checked: false },
  {
    value: 'invoices',
    label: 'Quản lý hóa đơn',
    checked: false,
    children: [
      { value: 'view-invoices', label: 'Xem hóa đơn', checked: false },
      { value: 'create-invoices', label: 'Tạo hóa đơn', checked: false },
      { value: 'delete-invoices', label: 'Xóa hóa đơn', checked: false },
    ],
  },
  {
    value: 'settings',
    label: 'Cài đặt tài khoản',
    checked: false,
    children: [
      { value: 'view-settings', label: 'Xem', checked: false },
      { value: 'update-settings', label: 'Cập nhật', checked: false },
    ],
  },
];

export const Default: Story = {
  render: () => (
    <div className="w-[460px]">
      <TreeSelect treeData={treeData} defaultSelectedRowKeys={['view']} />
    </div>
  ),
};
