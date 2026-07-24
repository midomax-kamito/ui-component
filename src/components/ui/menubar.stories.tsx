import type { Meta, StoryObj } from '@storybook/react';
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarShortcut,
} from './menubar';

/**
 * `Menubar` — thanh menu ngang kiểu ứng dụng desktop (File / Edit...). Mỗi
 * `MenubarMenu` gồm `MenubarTrigger` + `MenubarContent` chứa các `MenubarItem`.
 */
const meta = {
  title: 'UI-Components/Menubar',
  component: Menubar,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Menubar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Tệp</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Mới <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>Mở</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Lưu</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Sửa</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Hoàn tác</MenubarItem>
          <MenubarItem>Làm lại</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
};
