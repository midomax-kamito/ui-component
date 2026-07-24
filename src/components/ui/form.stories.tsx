import type { Meta, StoryObj } from '@storybook/react';
import { Form, FormItem } from './form';
import { Input } from './text-input';
import { Button } from './button';

/**
 * `Form` — quản lý form (rc-field-form). Mỗi trường bọc trong `FormItem` với
 * `name` và `renderItem={({ control }) => ...}`; lấy giá trị qua
 * `Form.useForm()` / `onFinish`.
 */
const meta = {
  title: 'UI-Components/Form',
  component: Form,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [form] = Form.useForm();
    return (
      <Form
        form={form}
        onFinish={(values) => alert(JSON.stringify(values))}
        className="flex w-72 flex-col gap-3"
      >
        <FormItem
          name="username"
          renderItem={({ control }) => (
            <Input placeholder="Tên đăng nhập" {...control} />
          )}
        />
        <FormItem
          name="email"
          renderItem={({ control }) => (
            <Input placeholder="Email" {...control} />
          )}
        />
        <Button type="submit" onClick={() => form.submit()}>
          Gửi
        </Button>
      </Form>
    );
  },
};
