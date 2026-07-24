import type { Meta, StoryObj } from '@storybook/react';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from './collapsible';
import { Button } from './button';

/**
 * `Collapsible` — đóng/mở một vùng nội dung. Ghép `CollapsibleTrigger` (nút mở)
 * + `CollapsibleContent` (nội dung ẩn/hiện).
 */
const meta = {
  title: 'UI-Components/Collapsible',
  component: Collapsible,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof Collapsible>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Collapsible className="w-80">
      <CollapsibleTrigger asChild>
        <Button size="sm" outline>
          Bấm để mở / đóng
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="mt-2 rounded-lg border p-3 text-sm text-gray-600">
          Nội dung ẩn/hiện theo trạng thái.
        </div>
      </CollapsibleContent>
    </Collapsible>
  ),
};
