import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Accordion } from '.';

/**
 * `Accordion` — panel gập/mở. Là component **controlled**: tự quản `open` và
 * truyền vào; ghép `Accordion.Header` + `Accordion.Body`.
 */
const meta = {
  title: 'UI-Components/Accordion',
  component: Accordion,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  // Accordion yêu cầu `open`/`children`; các story dưới tự render nên chỉ cần
  // giá trị mặc định để thoả kiểu.
  args: { open: false, children: null },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Bấm header để gập/mở. */
export const Default: Story = {
  render: () => {
    const [open, setOpen] = React.useState(true);
    return (
      <div className="w-96">
        <Accordion open={open} icon>
          <Accordion.Header onClick={() => setOpen((o) => !o)}>
            Câu hỏi thường gặp
          </Accordion.Header>
          <Accordion.Body>
            <div className="p-3 text-sm font-normal text-gray-600">
              Nội dung trả lời hiển thị khi panel mở.
            </div>
          </Accordion.Body>
        </Accordion>
      </div>
    );
  },
};

/** Trạng thái vô hiệu hoá. */
export const Disabled: Story = {
  render: () => (
    <div className="w-96">
      <Accordion open={false} icon disabled>
        <Accordion.Header>Không thể mở</Accordion.Header>
        <Accordion.Body>
          <div className="p-3 text-sm font-normal">Nội dung</div>
        </Accordion.Body>
      </Accordion>
    </div>
  ),
};
