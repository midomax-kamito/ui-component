import type { Meta, StoryObj } from '@storybook/react';
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from './drawer';
import { Button } from './button';

/**
 * `Drawer` — ngăn kéo trượt từ cạnh dưới (vaul). Ghép `DrawerTrigger` +
 * `DrawerContent`, bên trong dùng `DrawerHeader/Title/Description/Footer`.
 */
const meta = {
  title: 'UI-Components/Drawer',
  component: Drawer,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button>Mở ngăn kéo</Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-md">
          <DrawerHeader>
            <DrawerTitle>Tiêu đề ngăn kéo</DrawerTitle>
            <DrawerDescription>Mô tả nội dung ngăn kéo.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter>
            <Button size="sm">Xác nhận</Button>
            <DrawerClose asChild>
              <Button size="sm" outline>
                Đóng
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  ),
};
