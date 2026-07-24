/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `Switch` — công tắc bật/tắt. Có `size` (sm / md / lg), hỗ trợ `disabled` và
 * `defaultChecked`.
 */
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<Omit<import("@radix-ui/react-switch").SwitchProps & import("react").RefAttributes<HTMLButtonElement>, "ref"> & import("class-variance-authority").VariantProps<(props?: ({
        size?: "sm" | "md" | "lg" | null | undefined;
    } & import("class-variance-authority/dist/types").ClassProp) | undefined) => string> & import("react").RefAttributes<HTMLButtonElement>>;
    parameters: {
        layout: string;
    };
    tags: string[];
    argTypes: {
        size: {
            options: string[];
            control: {
                type: "select";
            };
        };
        disabled: {
            control: "boolean";
        };
        defaultChecked: {
            control: "boolean";
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Playground: Story;
/** Các kích thước. */
export declare const Sizes: Story;
/** Trạng thái tắt / bật / vô hiệu. */
export declare const States: Story;
