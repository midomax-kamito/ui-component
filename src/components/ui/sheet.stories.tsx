import type { Meta, StoryObj } from '@storybook/react';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from './sheet';
import { Button } from './button';

/**
 * `Sheet` — panel trượt từ cạnh màn hình. `SheetContent` nhận `side`
 * (top / right / bottom / left). Ghép với `SheetTrigger` để mở.
 */
const meta = {
  title: 'UI-Components/Sheet',
  component: Sheet,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Sheet>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Trượt từ phải (mặc định). */
export const Default: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button>Mở panel</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Tiêu đề panel</SheetTitle>
          <SheetDescription>Mô tả nội dung panel.</SheetDescription>
        </SheetHeader>
        <SheetFooter className="mt-4">
          <SheetClose asChild>
            <Button size="sm">Đóng</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
};

/** Trượt từ trái. */
export const LeftSide: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button outline>Mở từ trái</Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription>Panel phía bên trái.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  ),
};
