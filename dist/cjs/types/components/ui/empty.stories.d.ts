/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `Empty` — trạng thái rỗng "không có dữ liệu". Tuỳ chỉnh `description`, ảnh
 * (`image`, hoặc `Empty.PRESENTED_IMAGE_SIMPLE`) và nội dung con (nút hành động).
 */
declare const meta: {
    title: string;
    component: import("react").FC<{
        children?: import("react").ReactNode;
    } & {
        image?: import("react").ReactNode;
        description?: import("react").ReactNode;
        imageStyle?: import("react").CSSProperties | undefined;
        className?: string | undefined;
    }> & {
        PRESENTED_IMAGE_DEFAULT: import("react").ReactNode;
        PRESENTED_IMAGE_SIMPLE: import("react").ReactNode;
    };
    parameters: {
        layout: string;
    };
    tags: string[];
    argTypes: {
        description: {
            control: "text";
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
/** Ảnh rút gọn (`PRESENTED_IMAGE_SIMPLE`). */
export declare const SimpleImage: Story;
/** Kèm nút hành động. */
export declare const WithAction: Story;
