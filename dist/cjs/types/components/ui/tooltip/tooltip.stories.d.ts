/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `Tooltip` — chú thích hiện khi hover. Bọc trong `TooltipProvider`, ghép
 * `TooltipTrigger` + `TooltipContent`.
 */
declare const meta: {
    title: string;
    component: import("react").FC<import("@radix-ui/react-tooltip").TooltipProps>;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
