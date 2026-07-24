/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `GroupInput` — gộp nhiều control liền kề thành một khối compact (bo góc chung,
 * bỏ viền trùng). Thường ghép Input + Button.
 */
declare const meta: {
    title: string;
    component: import("react").FC<{
        children?: import("react").ReactNode;
    }>;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
