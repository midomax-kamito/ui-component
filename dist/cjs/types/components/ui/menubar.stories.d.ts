/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `Menubar` — thanh menu ngang kiểu ứng dụng desktop (File / Edit...). Mỗi
 * `MenubarMenu` gồm `MenubarTrigger` + `MenubarContent` chứa các `MenubarItem`.
 */
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<Omit<import("@radix-ui/react-menubar").MenubarProps & import("react").RefAttributes<HTMLDivElement>, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
