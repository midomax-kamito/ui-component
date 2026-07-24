import type { Meta, StoryObj } from '@storybook/react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './tabs';

/**
 * `Tabs` — chuyển đổi giữa các tab nội dung. Ghép `TabsList` + `TabsTrigger`
 * (đầu tab) và `TabsContent` (nội dung mỗi tab). `defaultValue` chọn tab mặc định.
 */
const meta = {
  title: 'UI-Components/Tabs',
  component: Tabs,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="account" className="w-96">
      <TabsList>
        <TabsTrigger value="account">Tài khoản</TabsTrigger>
        <TabsTrigger value="password">Mật khẩu</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <div className="p-3 text-sm text-gray-600">Thông tin tài khoản.</div>
      </TabsContent>
      <TabsContent value="password">
        <div className="p-3 text-sm text-gray-600">Đổi mật khẩu.</div>
      </TabsContent>
    </Tabs>
  ),
};
