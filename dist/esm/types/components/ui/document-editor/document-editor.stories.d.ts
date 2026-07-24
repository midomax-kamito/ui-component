/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `DocumentEditor` — bộ control nhúng inline dùng trong trình soạn tài liệu:
 * `TextareaAutosize`, `NumberInput`, `SingleSelect`, `DatePicker`. Nhẹ, tối giản
 * viền để chèn giữa dòng văn bản.
 */
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<{
        value?: string | undefined;
        onChange?: ((value: string) => void) | undefined;
        /** Tất cả control của DocumentEditor. */
        options: import("./single-select").Options[];
    } & {
        prefixes?: import("react").ReactNode;
        suffixes?: import("react").ReactNode;
        suffixIcon?: boolean | undefined;
        disabled?: boolean | undefined;
        placeholder?: string | undefined;
        triggerClassName?: string | undefined;
        contentClassName?: string | undefined;
        header?: import("react").ReactNode;
        footer?: import("react").ReactNode;
        suffixItemLeft?: import("react").ReactNode;
        suffixItemRight?: import("react").ReactNode;
        searchable?: boolean | undefined;
        customValue?: ((value: string, options: import("./single-select").Options[]) => import("react").ReactNode) | undefined;
        allowClear?: boolean | undefined;
        sideOffset?: number | undefined;
        align?: "center" | "end" | "start" | undefined;
        alignOffset?: number | undefined;
        contentScroll?: string | undefined;
        modalPopover?: boolean | undefined;
        textEmpty?: string | import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>> | undefined;
        readOnly?: boolean | undefined;
        allowAddOptions?: boolean | undefined;
        optionsContextValue?: import("./components/single-select-context").SingleSelectContextType | undefined;
        onOptionsChange?: ((options: import("./single-select").Options[]) => void) | undefined;
    } & import("react").RefAttributes<HTMLDivElement>>;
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
/** Tất cả control của DocumentEditor. */
export declare const AllControls: Story;
