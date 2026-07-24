/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `AlertDialog` — hộp thoại xác nhận hành động quan trọng (xoá, huỷ...). Bắt
 * buộc người dùng chọn `Action` hoặc `Cancel`.
 */
declare const meta: {
    title: string;
    component: import("react").FC<import("@radix-ui/react-alert-dialog").AlertDialogProps>;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
