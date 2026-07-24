/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `Sheet` — panel trượt từ cạnh màn hình. `SheetContent` nhận `side`
 * (top / right / bottom / left). Ghép với `SheetTrigger` để mở.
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
/** Trượt từ phải (mặc định). */
export declare const Default: Story;
/** Trượt từ trái. */
export declare const LeftSide: Story;
