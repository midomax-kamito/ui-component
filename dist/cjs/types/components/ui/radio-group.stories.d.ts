/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `RadioGroup` — nhóm nút chọn 1-trong-nhiều. Mỗi lựa chọn là một
 * `RadioGroupItem` với `value` riêng; `defaultValue` chọn mục mặc định.
 */
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<Omit<import("@radix-ui/react-radio-group").RadioGroupProps & import("react").RefAttributes<HTMLDivElement>, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
