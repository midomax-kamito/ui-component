import type { Meta, StoryObj } from '@storybook/react';
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from './command';

/**
 * `Command` — bảng lệnh có tìm kiếm (cmdk). Ghép `CommandInput` + `CommandList`
 * chứa `CommandGroup` / `CommandItem`; `CommandEmpty` hiện khi không có kết quả.
 */
const meta = {
  title: 'UI-Components/Command',
  component: Command,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Command>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Command className="w-72 rounded-lg border">
      <CommandInput placeholder="Gõ lệnh hoặc tìm kiếm..." />
      <CommandList>
        <CommandEmpty>Không tìm thấy.</CommandEmpty>
        <CommandGroup heading="Gợi ý">
          <CommandItem>Lịch</CommandItem>
          <CommandItem>Biểu tượng cảm xúc</CommandItem>
          <CommandItem>Máy tính</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
};
