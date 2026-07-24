# Changelog

Định dạng theo [Keep a Changelog](https://keepachangelog.com/); dự án dùng
[SemVer](https://semver.org/).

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
