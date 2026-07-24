import type { Meta, StoryObj } from '@storybook/react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './card';
import { Button } from './button';

/**
 * `Card` — khung chứa nội dung, ghép từ các phần con:
 * `CardHeader` / `CardTitle` / `CardDescription` / `CardContent` / `CardFooter`.
 */
const meta = {
  title: 'UI-Components/Card',
  component: Card,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Ghép đầy đủ các phần của Card. */
export const Default: Story = {
  render: () => (
    <Card className="w-[340px]">
      <CardHeader>
        <CardTitle>Tiêu đề thẻ</CardTitle>
        <CardDescription>Mô tả ngắn cho nội dung bên dưới.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-600">
          Phần nội dung chính của thẻ đặt tại đây.
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm">Đồng ý</Button>
        <Button size="sm" outline>
          Huỷ
        </Button>
      </CardFooter>
    </Card>
  ),
};

/** Chỉ tiêu đề + nội dung, không footer. */
export const Simple: Story = {
  render: () => (
    <Card className="w-[340px]">
      <CardHeader>
        <CardTitle>Thẻ đơn giản</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-600">Nội dung tối giản.</p>
      </CardContent>
    </Card>
  ),
};
