/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `Dialog` — hộp thoại modal. Ghép `DialogTrigger` (nút mở) + `DialogContent`
 * (khung nội dung), bên trong dùng `DialogHeader/Title/Description/Footer`.
 */
declare const meta: {
    title: string;
    component: import("react").FC<import("@radix-ui/react-dialog").DialogProps>;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
