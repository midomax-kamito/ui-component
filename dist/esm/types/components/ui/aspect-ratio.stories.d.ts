import type { StoryObj } from '@storybook/react';
import { AspectRatio } from './aspect-ratio';
/**
 * `AspectRatio` — giữ nội dung con theo tỉ lệ khung hình cố định (`ratio`), ví
 * dụ 16/9, 1/1, 4/3.
 */
declare const meta: {
    title: string;
    component: typeof AspectRatio;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
/** Khung 16/9. */
export declare const Ratio16x9: Story;
/** Khung vuông 1/1. */
export declare const Square: Story;
