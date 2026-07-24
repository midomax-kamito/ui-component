import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './badge';

/**
 * `Badge` — nhãn nhỏ hiển thị trạng thái / phân loại. Có sẵn nhiều `variant`
 * màu và `radius` bo góc; hoặc tự đặt màu qua `color` / `bgColor`.
 */
const meta = {
  title: 'UI-Components/Badge',
  component: Badge,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      options: ['default', 'secondary', 'error', 'warning', 'success', 'outline'],
      control: { type: 'select' },
    },
    radius: {
      options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
      control: { type: 'select' },
    },
    children: { control: 'text' },
  },
  args: { children: 'Badge' },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { variant: 'default', radius: 'md' },
};

/** Tất cả variant màu. */
export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="error">Error</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
};

/** Các mức bo góc. */
export const Radius: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      {(['none', 'sm', 'md', 'lg', 'full'] as const).map((r) => (
        <Badge key={r} radius={r}>
          {r}
        </Badge>
      ))}
    </div>
  ),
};

/** Tự đặt màu chữ / nền. */
export const CustomColor: Story = {
  args: { color: '#fff', bgColor: '#7c3aed', children: 'Custom' },
};
