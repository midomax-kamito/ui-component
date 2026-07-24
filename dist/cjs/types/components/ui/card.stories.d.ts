/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `Card` — khung chứa nội dung, ghép từ các phần con:
 * `CardHeader` / `CardTitle` / `CardDescription` / `CardContent` / `CardFooter`.
 */
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("react").HTMLAttributes<HTMLDivElement> & import("react").RefAttributes<HTMLDivElement>>;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
/** Ghép đầy đủ các phần của Card. */
export declare const Default: Story;
/** Chỉ tiêu đề + nội dung, không footer. */
export declare const Simple: Story;
