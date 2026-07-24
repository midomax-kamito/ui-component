/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `Input` — ô nhập văn bản. Có `variant` (default / success / error), `size`
 * (sm / md / lg), hỗ trợ `prefix` / `suffix`, `clearable`, `onPressEnter`.
 */
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("./text-input").InputProps & import("react").RefAttributes<HTMLInputElement>>;
    parameters: {
        layout: string;
    };
    tags: string[];
    argTypes: {
        variant: {
            options: string[];
            control: {
                type: "select";
            };
        };
        size: {
            options: string[];
            control: {
                type: "select";
            };
        };
        placeholder: {
            control: "text";
        };
        clearable: {
            control: "boolean";
        };
        disabled: {
            control: "boolean";
        };
    };
    args: {
        placeholder: string;
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Playground: Story;
/** Các trạng thái variant. */
export declare const Variants: Story;
