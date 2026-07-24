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
