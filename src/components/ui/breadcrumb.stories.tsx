import type { Meta, StoryObj } from '@storybook/react';
import { BreadCrumb, type DataBreadCrumb } from './breadcrumb';

/**
 * `BreadCrumb` — đường dẫn phân cấp. Truyền mảng `data` gồm `{ title, path }`;
 * mục có `path: null` là trang hiện tại (không link). Tuỳ chỉnh `separator`.
 */
const meta = {
  title: 'UI-Components/BreadCrumb',
  component: BreadCrumb,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof BreadCrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

const data: DataBreadCrumb[] = [
  { title: 'Trang chủ', path: '#' },
  { title: 'Danh mục', path: '#' },
  { title: 'Sản phẩm hiện tại', path: null },
];

export const Default: Story = {
  args: { data },
};

/** Đổi ký tự ngăn cách. */
export const CustomSeparator: Story = {
  args: { data, separator: '/' },
};
