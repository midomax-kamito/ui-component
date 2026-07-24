import type { StoryObj } from '@storybook/react';
import React from 'react';
import { type OptionItemType } from './mutiple-select';
/**
 * `MultipleSelect` — chọn nhiều giá trị, hiển thị dạng tag. `maxTagCount` giới
 * hạn số tag hiện, phần dư gộp thành `+N`.
 */
declare const meta: {
    title: string;
    component: React.ForwardRefExoticComponent<import("class-variance-authority").VariantProps<(props?: ({
        variant?: "default" | "success" | "error" | null | undefined;
        size?: "sm" | "md" | "lg" | null | undefined;
    } & import("class-variance-authority/dist/types").ClassProp) | undefined) => string> & {
        value?: string[] | undefined;
        onChange?: ((value?: string | string[] | undefined) => void) | undefined;
        options: OptionItemType[];
        maxTagCount?: number | undefined;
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
        type?: string | undefined;
        container?: HTMLElement | undefined;
        sideOffset?: number | undefined;
        alignOffset?: number | undefined;
        align?: "center" | "end" | "start" | undefined;
        isSearchable?: boolean | undefined;
        modalPopover?: boolean | undefined;
        badgePropsItem?: import("./badge").BadgeProps | undefined;
        textEmpty?: React.ReactNode;
        customValue?: ((value: string[], options: OptionItemType[], handleRemove: (value: string) => void) => React.ReactNode) | undefined;
        contentClassName?: string | undefined;
        triggerClassName?: string | undefined;
        itemClassName?: string | undefined;
    } & React.RefAttributes<HTMLDivElement>>;
    parameters: {
        layout: string;
    };
    tags: string[];
    args: {
        options: never[];
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
