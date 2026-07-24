/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `Spinner` — vòng quay loading. Có `variant` (primary / secondary) và `size`
 * (xs → lg).
 */
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("./spinner").SpinnerProps & import("react").RefAttributes<HTMLDivElement>>;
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
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Playground: Story;
/** Các kích thước. */
export declare const Sizes: Story;
