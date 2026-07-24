import type { StoryObj } from '@storybook/react';
import React from 'react';
/**
 * `MultipleSelectGroup` — chọn nhiều giá trị dạng nhóm (kèm avatar/email/mô tả).
 * Tương tự `MultipleSelect` nhưng option giàu thông tin hơn.
 */
declare const meta: {
    title: string;
    component: React.ForwardRefExoticComponent<import("class-variance-authority").VariantProps<(props?: ({
        variant?: "default" | "success" | "error" | null | undefined;
        size?: "sm" | "md" | "lg" | null | undefined;
    } & import("class-variance-authority/dist/types").ClassProp) | undefined) => string> & {
        value?: string[] | undefined;
        onChange?: ((value?: string | string[] | undefined) => void) | undefined;
        options: import("./multiple-select-group").OptionItemSelectGroupType[];
        placeholder?: string | undefined;
    } & {
        prefixes?: React.ReactNode;
        suffixes?: React.ReactNode;
        disabled?: boolean | undefined;
        header?: React.ReactNode;
        footer?: React.ReactNode;
        searchInputOption?: {
            icon?: React.ReactNode;
            placeholderSearch?: string | undefined;
        } | undefined;
        suffixItemLeft?: React.ReactNode;
        suffixItemRight?: React.ReactNode;
        customValue?: ((value: {
            id: string;
            email?: string | undefined;
            avatar?: string | undefined;
        }, options: import("./multiple-select-group").OptionItemSelectGroupType[]) => React.ReactNode) | undefined;
        type?: string | undefined;
        container?: HTMLElement | undefined;
        sideOffset?: number | undefined;
        alignOffset?: number | undefined;
        align?: "center" | "end" | "start" | undefined;
        isSearchable?: boolean | undefined;
        modalPopover?: boolean | undefined;
        textEmpty?: string | undefined;
        dataEmpty?: {
            imageEmpty?: string | undefined;
            title?: React.ReactNode;
            description?: React.ReactNode;
        } | undefined;
        searchEmpty: React.ReactNode;
    } & React.RefAttributes<HTMLDivElement>>;
    parameters: {
        layout: string;
    };
    tags: string[];
    args: {
        options: never[];
        searchEmpty: string;
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
