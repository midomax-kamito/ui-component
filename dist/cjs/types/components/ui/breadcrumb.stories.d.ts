/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
import { type DataBreadCrumb } from './breadcrumb';
/**
 * `BreadCrumb` — đường dẫn phân cấp. Truyền mảng `data` gồm `{ title, path }`;
 * mục có `path: null` là trang hiện tại (không link). Tuỳ chỉnh `separator`.
 */
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<{
        data: DataBreadCrumb[];
        className?: string | undefined;
        separator?: import("react").ReactNode;
        linkElement?: import("react").ElementType<any, keyof import("react").JSX.IntrinsicElements> | undefined;
        onItemClick?: ((path: string) => void) | undefined;
    } & import("react").RefAttributes<HTMLDivElement>>;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
/** Đổi ký tự ngăn cách. */
export declare const CustomSeparator: Story;
