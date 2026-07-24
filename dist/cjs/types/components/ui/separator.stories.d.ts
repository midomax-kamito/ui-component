/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `Separator` — đường kẻ ngăn cách nội dung, ngang (`horizontal`) hoặc dọc
 * (`vertical`).
 */
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<Omit<import("@radix-ui/react-separator").SeparatorProps & import("react").RefAttributes<HTMLDivElement>, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
/** Kẻ ngang giữa hai khối. */
export declare const Horizontal: Story;
/** Kẻ dọc giữa các mục trên cùng hàng. */
export declare const Vertical: Story;
