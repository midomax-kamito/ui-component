/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `InputNumber` — ô nhập số. Hỗ trợ `decimal` (số chữ số thập phân), `icon`,
 * `placeholder`, và `onSubmitValue`.
 */
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("./number-input").InputNumberProps & import("react").RefAttributes<HTMLInputElement>>;
    parameters: {
        layout: string;
    };
    tags: string[];
    argTypes: {
        placeholder: {
            control: "text";
        };
        decimal: {
            control: {
                type: "number";
            };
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
/** Cho phép 2 chữ số thập phân. */
export declare const Decimal: Story;
