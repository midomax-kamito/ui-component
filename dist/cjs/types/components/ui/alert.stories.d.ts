import type { StoryObj } from '@storybook/react';
import React from 'react';
/**
 * `Alert` hiển thị thông báo ngữ cảnh (primary / warning / danger / success).
 * Component chỉ render khi `isVisible` = true, và ẩn đi qua `setIsVisible` khi
 * bấm nút đóng (cần bật `iconClose`).
 */
declare const meta: {
    title: string;
    component: React.ForwardRefExoticComponent<Omit<React.HTMLAttributes<HTMLDivElement> & import("class-variance-authority").VariantProps<(props?: ({
        variant?: "success" | "primary" | "warning" | "danger" | null | undefined;
    } & import("class-variance-authority/dist/types").ClassProp) | undefined) => string>, "children" | "title" | "iconClose"> & {
        title?: string | undefined;
        children?: React.ReactNode;
        icon?: JSX.Element | undefined;
        iconClose?: boolean | undefined;
        handleClose?: (() => void) | undefined;
        isVisible?: boolean | undefined; /** Nghịch thử mọi prop bằng bảng Controls bên dưới. */
        setIsVisible?: React.Dispatch<React.SetStateAction<boolean>> | undefined;
    } & React.RefAttributes<HTMLDivElement>>;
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
            description: string;
        };
        title: {
            control: "text";
            description: string;
        };
        iconClose: {
            control: "boolean";
            description: string;
        };
        isVisible: {
            control: "boolean";
            description: string;
        };
    };
    args: {
        isVisible: true;
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
/** Nghịch thử mọi prop bằng bảng Controls bên dưới. */
export declare const Playground: Story;
/** Xem nhanh cả 4 ngữ cảnh cạnh nhau. */
export declare const Variants: Story;
/** Có tiêu đề + nội dung mô tả. */
export declare const WithTitle: Story;
/** Có nút đóng — bấm X để ẩn (bấm "Reset" để hiện lại). */
export declare const Closable: Story;
