/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `Spin` — phủ lớp loading lên trên nội dung con khi `loading` = true. Dùng bọc
 * quanh vùng đang tải dữ liệu; `fullScreen` để phủ toàn màn hình.
 */
declare const meta: {
    title: string;
    component: ({ loading, className, children, fullScreen, size, }: {
        loading?: boolean | undefined;
        className?: string | undefined;
        fullScreen?: boolean | undefined;
        size?: "sm" | "md" | "lg" | "l" | "xs" | null | undefined;
    } & {
        children?: import("react").ReactNode;
    }) => import("react/jsx-runtime").JSX.Element;
    parameters: {
        layout: string;
    };
    tags: string[];
    argTypes: {
        loading: {
            control: "boolean";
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
/** Bật/tắt `loading` trong Controls để xem lớp phủ. */
export declare const Playground: Story;
