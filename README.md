# ui-components

Thư viện UI component nội bộ (React + TypeScript), style bằng **Tailwind CSS v4**.
Bundle CSS đã build sẵn được ship trong `dist/` — app tiêu thụ chỉ cần import, không
cần tự quét lại package bằng Tailwind.

## Cài đặt

Cài trực tiếp từ GitHub theo tag (khuyến nghị dùng tag để ổn định):

```bash
npm install "github:midomax-kamito/ui-component#v3.0.3"
```

Hoặc trong `package.json` của app:

```json
"ui-components": "github:midomax-kamito/ui-component#v3.0.3"
```

## Sử dụng (QUAN TRỌNG — đọc kỹ nếu dùng Tailwind v4)

`ui-components@3.x` là **breaking change**: consumer **bắt buộc** dùng Tailwind CSS v4.

**1. Import CSS đã build sẵn một lần ở root app** (vd `layout.tsx` / `_app.tsx` / `main.tsx`):

```ts
import 'ui-components/dist/esm/index.css';
```

**2. KHÔNG để Tailwind của app quét lại package này.** Đừng thêm
`node_modules/ui-components` vào `@source` / `content` glob của bạn — CSS đã nằm sẵn
trong dist. Quét lại sẽ emit trùng và có thể phá vỡ thứ tự cascade layer.

**3. Dùng component:**

```tsx
import { Button, Dialog, DatePicker } from 'ui-components';

export default function Example() {
  return <Button variant="primary">Xin chào</Button>;
}
```

## Đổi brand cho app của bạn (từ 3.1.0)

Mặc định library dùng navy Midomax "Athens" (`--primary-500` = `#21317F`). Không
khai gì thì giữ nguyên navy.

Muốn brand khác, khai `--brand-primary-*` ở **bất kỳ đâu** trong CSS app — bất kỳ
cascade layer nào cũng được, library đọc qua biến này chứ không tranh quyền khai:

```css
:root {
  --brand-primary-50:  255 240 240;  /* #FFF0F0 */
  --brand-primary-100: 255 224 225;  /* #FFE0E1 */
  /* ... 200 → 400 ... */
  --brand-primary-500: 236 30 36;    /* #EC1E24 — neo thương hiệu */
  --brand-primary-600: 201 24 29;    /* #C9181D */
  /* ... 700 → 950 ... */
}
```

Giá trị là **triplet kênh RGB không dấu phẩy** (`236 30 36`), không phải hex —
library bọc chúng trong `rgb()` để hỗ trợ modifier độ mờ (`bg-primary-500/50`).
Khai thiếu bậc nào thì bậc đó rơi về Athens, nên hãy khai đủ cả 11.

`--brand-red-*` hoạt động y hệt, cho thang destructive. Chỉ cần khi brand của bạn
cũng là đỏ — khi đó `red-500` gần trùng hue với `primary-500` và nút "Xoá" sẽ
không phân biệt nổi với nút "Lưu".

### Nút primary và WCAG AA

Variant `primary` đổ nền bằng `--primary-solid` (mặc định = bậc 500), chữ trắng.
Với navy thì dư sức (11.60:1), nhưng brand sáng màu hơn có thể trượt ngưỡng AA
4.5:1 ở cỡ chữ 14px của `size=md` — `#EC1E24` chẳng hạn chỉ được 4.40:1.

Khi đó dời cả bậc thang nút xuống một nấc, `--primary-500` vẫn giữ đúng màu brand:

```css
:root {
  --primary-solid:        var(--primary-600);  /* #C9181D → 5.78:1 ✔ */
  --primary-solid-hover:  var(--primary-700);
  --primary-solid-active: var(--primary-800);
}
```

## Khám phá component (Storybook)

Mỗi component có story cơ bản (biến thể + demo tương tác + mô tả). Chạy:

```bash
npm run storybook   # http://localhost:6006
```

Sidebar → chọn component → xem render, chỉnh props ở tab **Controls**, đọc mô tả ở
tab **Docs**.

## Phát triển

| Lệnh | Tác dụng |
|------|----------|
| `npm start` | Chạy trang demo (`src/App.tsx`) tại http://localhost:3000 |
| `npm run storybook` | Mở Storybook |
| `npm run build` | Build thư viện ra `dist/` (rollup) |
| `npm run rollup-dev` | Build watch mode |

> Lưu ý: dự án patch `react-scripts` (qua `patch-package`) để CRA/Storybook nhận
> diện Tailwind v4. Patch được áp tự động ngay trước `start` / `storybook` /
> `build-storybook` (script `apply-patch`) — **không** chạy lúc cài đặt, nên app
> tiêu thụ không bị ảnh hưởng.

## Changelog

Xem [CHANGELOG.md](./CHANGELOG.md).
