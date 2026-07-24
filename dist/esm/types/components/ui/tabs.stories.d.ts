import type { StoryObj } from '@storybook/react';
import { Tabs } from './tabs';
/**
 * `Tabs` — chuyển đổi giữa các tab nội dung. Ghép `TabsList` + `TabsTrigger`
 * (đầu tab) và `TabsContent` (nội dung mỗi tab). `defaultValue` chọn tab mặc định.
 */
declare const meta: {
    title: string;
    component: typeof Tabs;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
