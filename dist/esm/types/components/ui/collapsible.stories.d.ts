/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `Collapsible` — đóng/mở một vùng nội dung. Ghép `CollapsibleTrigger` (nút mở)
 * + `CollapsibleContent` (nội dung ẩn/hiện).
 */
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("@radix-ui/react-collapsible").CollapsibleProps & import("react").RefAttributes<HTMLDivElement>>;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
