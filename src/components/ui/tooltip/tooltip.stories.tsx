import type { Meta, StoryObj } from '@storybook/react';
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from '.';
import { Button } from '../button';

/**
 * `Tooltip` — chú thích hiện khi hover. Bọc trong `TooltipProvider`, ghép
 * `TooltipTrigger` + `TooltipContent`.
 */
const meta = {
  title: 'UI-Components/Tooltip',
  component: Tooltip,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button size="sm" outline>
            Di chuột vào đây
          </Button>
        </TooltipTrigger>
        <TooltipContent>Nội dung chú thích</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};
