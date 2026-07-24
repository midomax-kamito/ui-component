import type { StoryObj } from '@storybook/react';
import { Skeleton } from './skeleton';
/**
 * `Skeleton` — khối placeholder nhấp nháy khi đang tải dữ liệu. Chỉnh kích
 * thước / bo góc qua `className`.
 */
declare const meta: {
    title: string;
    component: typeof Skeleton;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
/** Ghép thành khung tải của một card. */
export declare const CardLoading: Story;
