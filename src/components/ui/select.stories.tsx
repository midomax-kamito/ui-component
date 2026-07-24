import type { Meta, StoryObj } from '@storybook/react';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
} from './select';

/**
 * `Select` — hộp chọn 1 giá trị (Radix). Ghép `SelectTrigger` + `SelectValue`
 * và `SelectContent` chứa các `SelectItem`.
 */
const meta = {
  title: 'UI-Components/Select',
  component: Select,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-56">
        <SelectValue placeholder="Chọn một mục" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Trái cây</SelectLabel>
          <SelectItem value="apple">Táo</SelectItem>
          <SelectItem value="banana">Chuối</SelectItem>
          <SelectItem value="orange">Cam</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
};
