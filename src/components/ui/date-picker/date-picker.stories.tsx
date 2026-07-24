import type { Meta, StoryObj } from '@storybook/react';
import dayjs from 'dayjs';
import { IDatePicker, IDateRangePicker } from '.';

/**
 * `IDatePicker` / `IDateRangePicker` — chọn ngày (giờ) và khoảng ngày (rc-picker).
 * Tuỳ chỉnh `format`, `showTime`, và nhãn qua `localeConfig`.
 */
const meta = {
  title: 'UI-Components/DatePicker',
  component: IDatePicker,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof IDatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

const localeConfig = { today: 'Hiện tại', ok: 'Áp dụng', now: 'Hiện tại' };

/** Chọn ngày + giờ. */
export const DateTime: Story = {
  render: () => (
    <div className="w-64">
      <IDatePicker
        picker="date"
        value={dayjs()}
        showTime={{ showSecond: false }}
        format="DD/MM/YYYY HH:mm"
        localeConfig={localeConfig}
      />
    </div>
  ),
};

/** Chọn khoảng ngày. */
export const RangePicker: Story = {
  render: () => (
    <div className="w-72">
      <IDateRangePicker format="DD/MM/YYYY" localeConfig={localeConfig} />
    </div>
  ),
};
