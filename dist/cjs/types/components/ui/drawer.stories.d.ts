import type { StoryObj } from '@storybook/react';
/**
 * `Drawer` — ngăn kéo trượt từ cạnh dưới (vaul). Ghép `DrawerTrigger` +
 * `DrawerContent`, bên trong dùng `DrawerHeader/Title/Description/Footer`.
 */
declare const meta: {
    title: string;
    component: {
        ({ shouldScaleBackground, ...props }: import("vaul").DialogProps): import("react/jsx-runtime").JSX.Element;
        displayName: string;
    };
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
