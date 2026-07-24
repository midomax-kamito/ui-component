/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `IDatePicker` / `IDateRangePicker` — chọn ngày (giờ) và khoảng ngày (rc-picker).
 * Tuỳ chỉnh `format`, `showTime`, và nhãn qua `localeConfig`.
 */
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<Omit<import("./DatePicker").IDatePickerProp, "ref"> & import("react").RefAttributes<unknown>>;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
/** Chọn ngày + giờ. */
export declare const DateTime: Story;
/** Chọn khoảng ngày. */
export declare const RangePicker: Story;
