import type { StoryObj } from '@storybook/react';
import { Badge } from './badge';
/**
 * `Badge` — nhãn nhỏ hiển thị trạng thái / phân loại. Có sẵn nhiều `variant`
 * màu và `radius` bo góc; hoặc tự đặt màu qua `color` / `bgColor`.
 */
declare const meta: {
    title: string;
    component: typeof Badge;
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
        };
        radius: {
            options: string[];
            control: {
                type: "select";
            };
        };
        children: {
            control: "text";
        };
    };
    args: {
        children: string;
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Playground: Story;
/** Tất cả variant màu. */
export declare const Variants: Story;
/** Các mức bo góc. */
export declare const Radius: Story;
/** Tự đặt màu chữ / nền. */
export declare const CustomColor: Story;
