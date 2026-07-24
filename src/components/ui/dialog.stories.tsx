import type { Meta, StoryObj } from '@storybook/react';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from './dialog';
import { Button } from './button';

/**
 * `Dialog` — hộp thoại modal. Ghép `DialogTrigger` (nút mở) + `DialogContent`
 * (khung nội dung), bên trong dùng `DialogHeader/Title/Description/Footer`.
 */
const meta = {
  title: 'UI-Components/Dialog',
  component: Dialog,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Mở hộp thoại</Button>
      </DialogTrigger>
      <DialogContent className="max-w-[400px]">
        <DialogHeader>
          <DialogTitle>Xác nhận</DialogTitle>
          <DialogDescription>
            Bạn có chắc muốn thực hiện hành động này không?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2">
          <DialogClose asChild>
            <Button outline size="sm">
              Huỷ
            </Button>
          </DialogClose>
          <Button size="sm">Đồng ý</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};
