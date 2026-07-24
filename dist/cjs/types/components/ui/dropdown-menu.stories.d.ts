/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `DropdownMenu` — menu ngữ cảnh mở từ một nút. Ghép `DropdownMenuTrigger` +
 * `DropdownMenuContent` chứa các `DropdownMenuItem` (có `Label`, `Separator`).
 */
declare const meta: {
    title: string;
    component: import("react").FC<import("@radix-ui/react-dropdown-menu").DropdownMenuProps>;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
