/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `Progress` — thanh tiến trình. Truyền `value` (0–100) để đặt phần trăm hoàn
 * thành.
 */
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<Omit<import("@radix-ui/react-progress").ProgressProps & import("react").RefAttributes<HTMLDivElement>, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
    parameters: {
        layout: string;
    };
    tags: string[];
    argTypes: {
        value: {
            control: {
                type: "range";
                min: number;
                max: number;
                step: number;
            };
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Playground: Story;
/** Vài mức tiến trình. */
export declare const Steps: Story;
