import type { Meta, StoryObj } from '@storybook/react';
import { Switch } from './switch';

/**
 * `Switch` — công tắc bật/tắt. Có `size` (sm / md / lg), hỗ trợ `disabled` và
 * `defaultChecked`.
 */
const meta = {
  title: 'UI-Components/Switch',
  component: Switch,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { options: ['sm', 'md', 'lg'], control: { type: 'select' } },
    disabled: { control: 'boolean' },
    defaultChecked: { control: 'boolean' },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { size: 'md', defaultChecked: true },
};

/** Các kích thước. */
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Switch size="sm" defaultChecked />
      <Switch size="md" defaultChecked />
      <Switch size="lg" defaultChecked />
    </div>
  ),
};

/** Trạng thái tắt / bật / vô hiệu. */
export const States: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Switch />
      <Switch defaultChecked />
      <Switch disabled />
      <Switch disabled defaultChecked />
    </div>
  ),
};
