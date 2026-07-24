# Changelog

Định dạng theo [Keep a Changelog](https://keepachangelog.com/); dự án dùng
[SemVer](https://semver.org/).

## [3.0.2] - 2026-07-24

### Fixed
- **Cài đặt thất bại ở app tiêu thụ** (`'patch-package' is not recognized`): hook
  `postinstall` ở 3.0.1 chạy `patch-package` — vốn là devDependency, không có ở
  máy consumer → npm install lỗi (code 1). Nay `postinstall` gọi
  `scripts/postinstall-patch.js`, tự bỏ qua khi không tìm thấy `patch-package`
  (tức đang ở app tiêu thụ). Dist build sẵn không cần patch.

> Consumer nên dùng `#v3.0.2` thay cho `#v3.0.1`.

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
