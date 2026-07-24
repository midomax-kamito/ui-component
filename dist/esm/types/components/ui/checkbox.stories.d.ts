/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `Checkbox` — ô chọn. Có `size` (sm / md / lg), hỗ trợ trạng thái
 * `checked` / `indeterminate` và `disabled`.
 */
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<Omit<import("@radix-ui/react-checkbox").CheckboxProps & import("react").RefAttributes<HTMLButtonElement>, "ref"> & import("class-variance-authority").VariantProps<(props?: ({
        size?: "sm" | "md" | "lg" | null | undefined;
    } & import("class-variance-authority/dist/types").ClassProp) | undefined) => string> & import("class-variance-authority").VariantProps<(props?: ({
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
        checked: {
            options: (string | boolean)[];
            control: {
                type: "select";
            };
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Playground: Story;
/** Các trạng thái. */
export declare const States: Story;
/** Các kích thước. */
export declare const Sizes: Story;
