# Changelog

Định dạng theo [Keep a Changelog](https://keepachangelog.com/); dự án dùng
[SemVer](https://semver.org/).

## [3.1.1] - 2026-08-29

### Fixed
- **Bản CJS làm consumer build đỏ với `exports is not defined in ES module scope`.**

  `@phosphor-icons/react` đóng gói sai: khai `"type": "module"` nhưng entry CJS lại đặt
  tên `dist/index.cjs.js`. Node thấy đuôi `.js` dưới `type: module` là parse như ESM rồi
  nổ ngay. Rollup của chúng ta externalize package đó, nên `dist/cjs/index.js` đi
  `require()` một package ESM-only — consumer nào resolve vào nhánh CJS là gãy.

  Next App Router lấy nhánh ESM nên qcheck không dính; Next Pages Router lấy nhánh CJS
  nên identity-kamito đỏ ngay ở bước collect page data. Đặt `transpilePackages` phía app
  cũng không cứu: webpack đổi sang báo *"ESM packages need to be imported"*.

  Nay bundle thẳng `@phosphor-icons/*` vào dist thay vì externalize, nên cái đuôi file sai
  kia không còn được phân giải lúc chạy nữa. Chỉ các icon thực dùng bị kéo theo
  (tree-shake từ nhánh ESM); dist tăng 244KB → 330KB (CJS) / 320KB (ESM). Gỡ lại được khi
  upstream đổi đuôi thành `.cjs`.

## [3.1.0] - 2026-08-29

### Added
- **Móc đổi brand `--brand-primary-*` / `--brand-red-*`**: consumer đổi được bảng
  màu chủ đạo và bảng destructive mà không phải giành quyền khai `--primary-*`
  với library.

  Trước đây library khai `--primary-500: 33 49 127` thẳng trong `@layer base`.
  App muốn đổi thì phải khai đè, mà thắng hay thua lại do thứ tự cascade layer —
  vốn phụ thuộc cách app nhúng `index.css`. Bên qcheck bundle bị bọc vào
  `@layer components` để chặn `.flex` của library đè utility responsive của app,
  hệ quả là `components.base` của library vượt `@layer base` của app; app phải
  khai palette **unlayered** mới giành lại được, tức nhân bản cả 121 biến màu rồi
  canh chúng khỏi lệch bằng một test riêng.

  Nay library khai `--primary-500: var(--brand-primary-500, 33 49 127)`. Library
  vẫn thắng cascade y như cũ, nhưng **giá trị** thì resolve qua biến của app. App
  chỉ cần khai `--brand-primary-*` ở bất kỳ layer nào — không còn cuộc đua layer
  nào để thua, và không còn gì để nhân bản.

  Chỉ hai thang mang ngữ nghĩa thương hiệu mới có móc. `gray/pink/orange/yellow/
  green/teal/sky/indigo/purple` giữ nguyên giá trị cứng.

- **Token `--primary-solid` / `-hover` / `-active`** cho nền đặc của variant
  `primary`, mặc định resolve ra đúng bậc 500/600/700 như cũ.

  Độ tương phản của nút phụ thuộc độ sáng của brand: navy `#21317F` cho chữ trắng
  11.60:1, nhưng một brand đỏ như Kamito `#EC1E24` chỉ được 4.40:1 — trượt ngưỡng
  WCAG AA 4.5:1 ở cỡ chữ 14px mà `size=md` đang dùng. Có token này thì consumer
  dời cả bậc thang nút xuống một nấc (600/700/800) để đạt AA mà `--primary-500`
  vẫn đúng là màu thương hiệu, không phải nói dối về brand.

### Changed
- `Button` variant `primary` dùng `bg-primary-solid` thay cho `bg-primary-500`
  (tương tự hover/active). **Không đổi hiển thị** với consumer không khai token —
  fallback trỏ về đúng ba bậc cũ. `tailwind-merge` v2.6 xếp `bg-primary-solid`
  cùng nhóm với `bg-primary-500`, nên nhánh `outline` vẫn ghi đè đúng như trước.

### Notes
- Không phá tương thích: consumer không khai gì thì mọi màu ra y hệt 3.0.5.
- Consumer đang khai đè `--primary-*` bằng cách unlayered (qcheck 3.0.5) vẫn chạy
  đúng — khai đè đó thắng, và nó đang đặt chính giá trị Athens. Chuyển sang
  `--brand-primary-*` được thì gọn hơn, nhưng không bắt buộc trong bản này.
- `Button` variant `danger` vẫn là `bg-red-500` + chữ trắng = 3.76:1, **trượt AA
  từ trước bản này**. Chưa sửa vì sửa là đổi hiển thị của consumer đang chạy —
  cần quyết định riêng. Consumer nào cần AA ngay thì khai `--brand-red-*` sẫm hơn.

## [3.0.5] - 2026-07-29

### Fixed
- **Số trang đang chọn của Pagination gần như không đọc được**: ô active hiển thị
  chữ `text-gray-800` trên nền `bg-primary-500` — chỉ 1.34:1.

  Nguyên nhân là thứ tự class chứ không phải màu. Trong `PaginationLink`, nhánh
  `isActive` (`text-white!`) được đặt **trước** một chuỗi `text-gray-800` vô điều
  kiện. `cn()` là `twMerge`, trong cùng một nhóm nó giữ class **đứng sau**, nên
  `text-gray-800` nuốt mất `text-white!`. Dấu `!` không cứu được: dự án dùng
  tailwind-merge v2, vốn chỉ hiểu important dạng tiền tố (`!text-white`) chứ không
  hiểu hậu tố của Tailwind v4 (`text-white!`) — nó chuẩn hoá dấu `!` đi rồi gộp
  hai class vào cùng nhóm.

  Lỗi này có từ trước 3.0.4: với thang `blue` cũ thì `text-gray-800` trên
  `#3B82F6` được 4.23:1 nên chỉ hơi khó nhìn, còn trên navy `#21317F` thì lộ hẳn.
  Nay hai nhánh active/inactive loại trừ nhau thay vì chồng đè, nên không còn phụ
  thuộc vào thứ tự merge: ô active là chữ trắng trên `primary-500` (11.60:1) và
  giữ trắng cả khi hover.

## [3.0.4] - 2026-07-29

### Changed
- **Bảng màu chủ đạo đổi sang Midomax "Athens"** (navy) thay cho thang `blue` của
  Tailwind. Neo thương hiệu là `mdx-5` `#21317F` → `--primary-500`, giữ nguyên
  chiều `500 → 600 → 700` nên logic hover/active của mọi component không đổi.
  Athens có 9 bậc trên thang 11 bậc: `500-900` dùng nguyên bản `mdx-5…mdx-9`,
  còn `50-400` được pha lại tại hue thương hiệu (~230°) — giữ đúng lightness của
  swatch Athens tương ứng nhưng nâng saturation, vì `mdx-1`/`mdx-2` (37%/28%)
  quá nhạt nên đọc ra xám cạnh thang `--gray-*` (zinc) và `hover:bg-primary-50`
  gần như vô hình. `50` và `950` không có nguồn Athens nên được nội suy.
  Khoảng cách nhỏ nhất so với sắc xám liền kề là dE76 6.2 (ngưỡng phân biệt rõ: 5).

  Kèm theo là cải thiện tương phản: chữ trắng trên `bg-primary-500` từ 3.68:1
  (**fail** WCAG AA) lên 11.60:1, `text-primary-500` trên nền trắng tương tự, và
  focus ring `ring-primary-300` từ 1.80:1 (**fail** SC 1.4.11) lên 3.45:1.

  Lưu ý: phản hồi hover yếu hơn trước — dE76 giữa `500` và `600` giảm từ 19.0
  xuống 7.8 do ba sắc navy nằm sát nhau ở vùng tối. Vẫn trên ngưỡng nhận biết,
  nhưng nếu muốn nảy như cũ thì đổi `hover:bg-primary-600` thành
  `hover:bg-primary-400` (dE76 16.7).

### Added
- **18 token semantic của shadcn/ui** vào `@theme`: `background`, `foreground`,
  `muted`, `muted-foreground`, `popover(-foreground)`, `card(-foreground)`,
  `accent(-foreground)`, `secondary(-foreground)`, `destructive(-foreground)`,
  `primary-foreground`, `border`, `input`, `ring` — map lên các thang nguyên thủy
  sẵn có.

### Fixed
- **Sheet không có nền, cùng 14 component khác thiếu bề mặt/viền/chữ mờ**: các
  component được port từ shadcn/ui dùng `bg-background`, `text-muted-foreground`,
  `bg-accent`… nhưng những tên này chưa bao giờ được định nghĩa, nên Tailwind
  không sinh ra CSS nào — 96 lượt dùng trên 15 component đều là class chết. Đã
  khắc phục bằng khối token semantic ở trên thay vì sửa từng call site.
  Component ảnh hưởng: badge, card, command, input-action, drawer, dropdown-menu,
  menubar, radio-group, select, separator, sheet, skeleton, switch, table, tabs.
- **Ô "hôm nay" của DatePicker không đọc được**: `bg-primary-200` + chữ trắng cho
  tương phản ~1.9:1. Đổi sang `bg-primary-100` + `text-primary-700` (~12:1). Ô
  được chọn vẫn là chữ trắng trên `bg-primary-500`.
- **Spinner không đổi màu theo brand**: literal `rgba(12, 72, 237, 0.83)` nay là
  `rgb(var(--primary-600) / 0.83)`, nên consumer override được. Dùng `600` vì
  literal cũ (`#0C48ED`) đậm hơn bậc thương hiệu một nấc.
- Thay các mã màu hardcode còn sót bằng token: viền cột time-panel của DatePicker
  (`#e4e4e7` → `var(--color-gray-200)`) và hai vòng tròn progress trong app demo.

### Removed
- Addon `@chromatic-com/storybook` — đã cài nhưng chưa từng đấu nối (không CI,
  không project token, không script publish). Storybook build không đổi.

## [3.0.3] - 2026-07-24

### Fixed
- **Cài đặt vẫn thất bại ở app tiêu thụ** (nối tiếp 3.0.1/3.0.2): bỏ hẳn hook
  `postinstall`. Patch `react-scripts` (dev-only, cho CRA/Storybook nhận Tailwind
  v4) nay chỉ chạy ngay trước các script dev `start` / `storybook` /
  `build-storybook` qua `apply-patch` → app tiêu thụ **không chạy bất cứ lifecycle
  script nào có thể lỗi**. `dist/` build sẵn không cần patch.

> Consumer dùng `#v3.0.3`. Các tag 3.0.1 / 3.0.2 fail khi cài — bỏ qua.

## [3.0.2] - 2026-07-24 (broken — do not use)

### Fixed (không trọn vẹn)
- Thử guard `postinstall` bằng `scripts/postinstall-patch.js`, nhưng `files:
  ["dist"]` không ship thư mục `scripts/` → consumer báo `Cannot find module
  postinstall-patch.js`. Đã thay bằng 3.0.3.

## [3.0.1] - 2026-07-24

### Fixed
- **Dev build không compile Tailwind v4**: patch `react-scripts` để nhận diện
  Tailwind v4 (CSS-first, không còn `tailwind.config.js`) và nạp
  `@tailwindcss/postcss`. Trước fix, `react-scripts start` và Storybook emit ra
  stylesheet gần như rỗng → trang trắng, mất toàn bộ utility.
- **rc-picker (DatePicker / DateRangePicker) hiện theme demo** (nền hồng, footer
  xanh lá): import CSS của rc-picker vào cascade layer `vendor` đặt trước Tailwind,
  để mọi utility v4 thắng. Ở v4, vendor CSS không-layer đè lên utility có-layer.
  Khôi phục các rule cấu trúc time-panel bị xoá nhầm khi migrate.
- **Nút disabled không mờ đi**: thay utility `bg-opacity-*` / `text-opacity-*` (bị
  gỡ ở v4) bằng `disabled:opacity-50`.

### Added
- Hook `postinstall: patch-package` để patch `react-scripts` tự áp lại sau mỗi cài đặt.
- Storybook: story cơ bản cho toàn bộ 42 component (co-location cạnh component).

## [3.0.0] - 2026-07-23

### Changed
- **BREAKING**: migrate design system sang **Tailwind CSS v4**. Consumer bắt buộc
  dùng Tailwind v4, import CSS đã build (`ui-components/dist/esm/index.css`) và
  KHÔNG quét lại package bằng Tailwind của mình.
- `@tailwind` directives → `@import 'tailwindcss'`; config chuyển sang `@theme`
  (bỏ `tailwind.config.js`).
- `tailwindcss-animate` → `tw-animate-css`.
- Đổi tên hàng loạt class v3 → v4 trên các component.
