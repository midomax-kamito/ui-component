/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `Select` — hộp chọn 1 giá trị (Radix). Ghép `SelectTrigger` + `SelectValue`
 * và `SelectContent` chứa các `SelectItem`.
 */
declare const meta: {
    title: string;
    component: import("react").FC<import("@radix-ui/react-select").SelectProps>;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
