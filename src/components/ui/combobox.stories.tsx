import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Combobox } from './combobox';
import type { OptionItemType } from './mutiple-select';
import { MagnifyingGlass } from '@phosphor-icons/react';

/**
 * `Combobox` — chọn 1 giá trị từ danh sách có tìm kiếm. Truyền `options`
 * (`{ title, value }`), `value` + `onChange`. Tắt tìm kiếm bằng `searchable={false}`.
 */
const meta = {
  title: 'UI-Components/Combobox',
  component: Combobox,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { options: [] }, // các story tự render; chỉ cần thoả prop bắt buộc
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

const options: OptionItemType[] = [
  { title: 'Item 1', value: '1', disabled: true },
  { title: 'Item 2', value: '2' },
  { title: 'Item 3', value: '3' },
  { title: 'Item 4', value: '4' },
];

/** Có ô tìm kiếm. */
export const Default: Story = {
  render: () => {
    const [value, setValue] = React.useState('2');
    return (
      <div className="w-72">
        <Combobox
          size="sm"
          value={value}
          onChange={setValue}
          options={options}
          placeholder="Chọn mục"
          searchInputOption={{
            placeholder: 'Tìm kiếm...',
            icon: <MagnifyingGlass size={18} />,
          }}
        />
      </div>
    );
  },
};

/** Không tìm kiếm. */
export const NoSearch: Story = {
  render: () => {
    const [value, setValue] = React.useState('3');
    return (
      <div className="w-72">
        <Combobox
          size="sm"
          value={value}
          onChange={setValue}
          options={options}
          searchable={false}
          placeholder="Chọn mục"
        />
      </div>
    );
  },
};
