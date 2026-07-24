import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Alert } from './alert';

/**
 * `Alert` hiển thị thông báo ngữ cảnh (primary / warning / danger / success).
 * Component chỉ render khi `isVisible` = true, và ẩn đi qua `setIsVisible` khi
 * bấm nút đóng (cần bật `iconClose`).
 */
const meta = {
  title: 'UI-Components/Alert',
  component: Alert,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      options: ['primary', 'warning', 'danger', 'success'],
      control: { type: 'select' },
      description: 'Màu sắc / ngữ cảnh của alert',
    },
    title: { control: 'text', description: 'Tiêu đề (in đậm, tuỳ chọn)' },
    iconClose: { control: 'boolean', description: 'Hiện nút đóng' },
    isVisible: { control: 'boolean', description: 'Điều khiển hiển thị' },
  },
  args: { isVisible: true },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Nghịch thử mọi prop bằng bảng Controls bên dưới. */
export const Playground: Story = {
  args: {
    variant: 'primary',
    children: 'Đây là một thông báo mẫu.',
  },
};

/** Xem nhanh cả 4 ngữ cảnh cạnh nhau. */
export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Alert isVisible variant="primary">Thông báo chung.</Alert>
      <Alert isVisible variant="success">Thao tác thành công.</Alert>
      <Alert isVisible variant="warning">Cảnh báo cần chú ý.</Alert>
      <Alert isVisible variant="danger">Đã xảy ra lỗi.</Alert>
    </div>
  ),
};

/** Có tiêu đề + nội dung mô tả. */
export const WithTitle: Story = {
  args: {
    variant: 'success',
    title: 'Lưu thành công',
    children: 'Thay đổi của bạn đã được lưu.',
  },
};

/** Có nút đóng — bấm X để ẩn (bấm "Reset" để hiện lại). */
export const Closable: Story = {
  render: (args) => {
    const [visible, setVisible] = React.useState(true);
    return (
      <div className="flex flex-col items-start gap-3">
        <Alert
          {...args}
          iconClose
          isVisible={visible}
          setIsVisible={setVisible}
          handleClose={() => setVisible(false)}
        >
          Bấm dấu X để đóng thông báo này.
        </Alert>
        {!visible && (
          <button
            className="text-sm text-primary-600 underline"
            onClick={() => setVisible(true)}
          >
            Reset
          </button>
        )}
      </div>
    );
  },
  args: { variant: 'warning' },
};
