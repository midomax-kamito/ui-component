import type { Meta, StoryObj } from '@storybook/react';
import { GroupInput } from './group-compact';
import { Input } from './text-input';
import { Button } from './button';

/**
 * `GroupInput` — gộp nhiều control liền kề thành một khối compact (bo góc chung,
 * bỏ viền trùng). Thường ghép Input + Button.
 */
const meta = {
  title: 'UI-Components/GroupInput',
  component: GroupInput,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof GroupInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <GroupInput>
      <Input placeholder="Tìm kiếm..." />
      <Button>Tìm</Button>
    </GroupInput>
  ),
};
