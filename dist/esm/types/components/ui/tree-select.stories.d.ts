/// <reference types="react" />
import type { StoryObj } from '@storybook/react';
/**
 * `TreeSelect` — cây lựa chọn phân cấp với checkbox (chọn cha → chọn con). Truyền
 * `treeData` (đệ quy `children`) và `defaultSelectedRowKeys`.
 */
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("./tree-select").TreeSelectProps & import("react").RefAttributes<HTMLDivElement>>;
    parameters: {
        layout: string;
    };
    tags: string[];
    args: {
        treeData: never[];
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
