/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `Command` — bảng lệnh có tìm kiếm (cmdk). Ghép `CommandInput` + `CommandList`
 * chứa `CommandGroup` / `CommandItem`; `CommandEmpty` hiện khi không có kết quả.
 */
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<Omit<{
        children?: import("react").ReactNode;
    } & Pick<Pick<import("react").DetailedHTMLProps<import("react").HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "key" | keyof import("react").HTMLAttributes<HTMLDivElement>> & {
        ref?: import("react").Ref<HTMLDivElement> | undefined;
    } & {
        asChild?: boolean | undefined;
    }, "asChild" | "key" | keyof import("react").HTMLAttributes<HTMLDivElement>> & {
        label?: string | undefined;
        shouldFilter?: boolean | undefined;
        filter?: ((value: string, search: string, keywords?: string[] | undefined) => number) | undefined;
        defaultValue?: string | undefined;
        value?: string | undefined;
        onValueChange?: ((value: string) => void) | undefined;
        loop?: boolean | undefined;
        disablePointerSelection?: boolean | undefined;
        vimBindings?: boolean | undefined;
    } & import("react").RefAttributes<HTMLDivElement>, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
