/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `ScrollArea` — vùng cuộn có thanh cuộn tuỳ biến. Đặt chiều cao cố định qua
 * `className`, nội dung dài sẽ cuộn bên trong.
 */
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<Omit<import("@radix-ui/react-scroll-area").ScrollAreaProps & import("react").RefAttributes<HTMLDivElement>, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
