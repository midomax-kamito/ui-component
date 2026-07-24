/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `Popover` — bong bóng nội dung nổi, mở từ `PopoverTrigger`. Nội dung đặt trong
 * `PopoverContent` (tự do: form nhỏ, mô tả, hành động...).
 */
declare const meta: {
    title: string;
    component: import("react").FC<import("@radix-ui/react-popover").PopoverProps>;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
