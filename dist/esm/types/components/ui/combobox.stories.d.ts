import type { StoryObj } from '@storybook/react';
import React from 'react';
import type { OptionItemType } from './mutiple-select';
/**
 * `Combobox` — chọn 1 giá trị từ danh sách có tìm kiếm. Truyền `options`
 * (`{ title, value }`), `value` + `onChange`. Tắt tìm kiếm bằng `searchable={false}`.
 */
declare const meta: {
    title: string;
    component: React.ForwardRefExoticComponent<import("class-variance-authority").VariantProps<(props?: ({
        variant?: "default" | "success" | "error" | null | undefined;
        size?: "sm" | "md" | "lg" | null | undefined;
    } & import("class-variance-authority/dist/types").ClassProp) | undefined) => string> & {
        value?: string | undefined;
        onChange?: ((value: string) => void) | undefined;
        options: OptionItemType[];
    } & {
        prefixes?: React.ReactNode;
        suffixes?: React.ReactNode;
        disabled?: boolean | undefined;
        placeholder?: string | undefined;
        triggerClassName?: string | undefined;
        contentClassName?: string | undefined;
        itemClassName?: string | undefined;
        header?: React.ReactNode;
        footer?: React.ReactNode;
        searchInputOption?: {
            icon?: React.ReactNode;
            /** Không tìm kiếm. */
            placeholder?: string | undefined;
        } | undefined;
        suffixItemLeft?: React.ReactNode;
        suffixItemRight?: React.ReactNode;
        searchable?: boolean | undefined;
        customValue?: ((value: string, options: OptionItemType[]) => React.ReactNode) | undefined;
        allowClear?: boolean | undefined;
        sideOffset?: number | undefined;
        align?: "center" | "end" | "start" | undefined;
        alignOffset?: number | undefined;
        contentScroll?: string | undefined;
        modalPopover?: boolean | undefined;
        customOption?: ((option: OptionItemType) => React.ReactNode) | undefined;
        emptyText?: React.ReactNode;
        textEmpty?: React.ReactNode;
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
/** Có ô tìm kiếm. */
export declare const Default: Story;
/** Không tìm kiếm. */
export declare const NoSearch: Story;
