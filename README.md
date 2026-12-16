# Cổng xét tuyển CNTN & KSTN — IUH

> Cổng thông tin xét tuyển **Cử nhân tài năng (CNTN)** và **Kỹ sư tài năng (KSTN)** — Trường Đại học Công nghiệp TP.HCM (IUH).
> Ứng dụng web phân quyền theo vai trò, bao phủ toàn bộ vòng đời xét tuyển: công bố đợt xét tuyển → sinh viên nộp hồ sơ → duyệt và phê duyệt nhiều cấp → công bố kết quả và quản lý lớp.

[![Stack](https://img.shields.io/badge/React-19-149eca)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff)](https://vite.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)](https://tailwindcss.com)
[![Tests](https://img.shields.io/badge/tests-node%3A%3Atest-3fb950)](https://nodejs.org/api/test.html)

---

## Mục lục

- [Tổng quan](#tổng-quan)
- [Tính năng nổi bật](#tính-năng-nổi-bật)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Yêu cầu hệ thống](#yêu-cầu-hệ-thống)
- [Cài đặt](#cài-đặt)
- [Biến môi trường](#biến-môi-trường)
- [Chạy dự án](#chạy-dự-án)
- [Tài khoản demo](#tài-khoản-demo)
- [Kiểm thử & xác minh](#kiểm-thử--xác-minh)
- [Build & triển khai](#build--triển-khai)
- [Quy trình Git & quy ước](#quy-trình-git--quy-ước)
- [Tài liệu dự án](#tài-liệu-dự-án)
- [Bản quyền & dữ liệu](#bản-quyền--dữ-liệu)

---

## Tổng quan

Dự án mô phỏng đúng cấu trúc học vụ thực tế `Khoa → Ngành → Lớp` cùng chuỗi phê duyệt của nhà trường, thay vì một trang quản trị CRUD chung chung. Mọi màn hình đều bị giới hạn theo vai trò và phạm vi tổ chức của người đăng nhập.

**Trạng thái hiện tại:** prototype frontend. Toàn bộ dữ liệu nằm trong backend giả lập chạy trong bộ nhớ và được lưu vào `localStorage` (`iuh_talent_v3_db`). Chưa có server, chưa có xác thực thật, chưa tích hợp dịch vụ ngoài.

### Tính năng nổi bật

| Khu vực | Chức năng |
|---|---|
| Trang công khai | Trang chủ, danh sách đợt xét tuyển đang mở, thông tin điều kiện dự tuyển, đăng nhập / đăng ký / quên mật khẩu |
| Sinh viên | Wizard nộp hồ sơ kèm tải tài liệu minh chứng, lưu nháp & nộp, bổ sung hồ sơ theo yêu cầu, hồ sơ duy trì điều kiện, thông tin cá nhân, thông báo |
| Giảng viên | Tổng quan lớp, duyệt hồ sơ, tra cứu bộ tiêu chí, báo cáo lớp, đặt lại mật khẩu sinh viên |
| Trưởng ngành | Tổng quan ngành, quản lý lớp CN/KSTN, nhập danh sách sinh viên, hàng đợi duyệt hồ sơ, xác nhận danh sách, phân quyền giảng viên theo ngành |
| Lãnh đạo khoa | Tổng quan khoa, quản lý ngành & lớp, bộ tiêu chí, phê duyệt cấp khoa, báo cáo |
| Phòng Đào tạo | Tổng quan toàn trường, tra cứu hồ sơ/lớp, phê duyệt cuối & công bố kết quả, báo cáo, nhật ký |
| Quản trị viên | Danh mục Khoa/Ngành, lớp, tài khoản giảng viên & sinh viên, phân quyền, đợt xét tuyển, cấu hình hệ thống, nhật ký, hàng đợi email |
| Xuyên suốt | Phân quyền theo vai trò & phạm vi, máy trạng thái cho hồ sơ và đợt xét tuyển, tính điểm & xếp hạng, thông báo, nhật ký thao tác, xuất dữ liệu, luồng phê duyệt nhiều cấp |

---

## Công nghệ sử dụng

| Thành phần | Công nghệ |
|---|---|
| Thư viện UI | React 19.2 (`react`, `react-dom`) |
| Build tool | Vite 8 (`@vitejs/plugin-react`), build đa trang với 7 entry HTML |
| Styling | Tailwind CSS 4 qua `@tailwindcss/vite` + design token của dự án (`src/styles.css`, `DESIGN.md`) |
| Icon | `lucide-react` |
| Animation | `motion` |
| Đồ hoạ 3D / hero | `three` |
| State & dữ liệu | React context + lớp service giả lập (`src/mock`) |
| Kiểm thử | Node.js built-in test runner (`node --test`) |
| Quản lý package | pnpm 11 (lockfile được commit) |
| Runtime | Node.js ≥ 20 (khuyến nghị Node 22 LTS) |
| CI/CD | GitHub Actions → GitHub Pages (`.github/workflows/deploy-pages.yml`) |

---

## Cấu trúc thư mục

```
.
├── index.html                      # Entry công khai (trang chủ, đăng nhập, đăng ký)
├── quan-tri-vien.html              # Workspace quản trị viên
├── dai-dien-phong-dao-tao.html     # Workspace Phòng Đào tạo
├── ban-lanh-dao-khoa.html          # Workspace lãnh đạo khoa
├── chu-nhiem-nganh.html            # Workspace trưởng ngành
├── giang-vien-phu-trach.html       # Workspace giảng viên
├── sinh-vien.html                  # Workspace sinh viên
├── vite.config.js                  # Cấu hình build đa trang + dev server
├── scripts/                        # Script khởi chạy & kiểm tra (bash / Windows)
│   ├── run.sh / RUN.bat            # Khởi chạy dev server ở local
│   └── TEST.sh / TESTING.bat       # Chạy toàn bộ kiểm tra
├── src/
│   ├── main.jsx                    # Khởi tạo React, đọc vai trò từ <body data-role>
│   ├── App.jsx                     # Ghép provider + router
│   ├── app/                        # Router, bảng route, menu, AuthGate, khung workspace
│   ├── components/                 # UI dùng chung: layout, primitive (Button, Panel…), bảng
│   ├── domain/                     # Logic nghiệp vụ thuần + unit test
│   │   ├── application-machine.js  # Máy trạng thái hồ sơ
│   │   ├── round-machine.js        # Vòng đời đợt xét tuyển
│   │   ├── permissions.js          # Phân giải vai trò & phạm vi
│   │   ├── scoring.js / ranking.js # Tính điểm, xếp hạng, quy tắc công bố
│   │   └── *.test.js
│   ├── features/                   # Module chức năng theo vai trò/nghiệp vụ
│   ├── hooks/                      # Hook React dùng lại
│   ├── mock/                       # Backend giả lập
│   │   ├── schema.js               # Cấu trúc DB + phiên bản schema
│   │   ├── seed/                   # Dữ liệu demo (tài khoản, lớp, hồ sơ…)
│   │   ├── services/               # Các service phía sau mock client
│   │   ├── persistence.js          # Lưu trữ localStorage
│   │   └── client.js               # Facade async cho UI
│   ├── styles.css                  # Tailwind layers + design token
│   └── dev/Gallery.jsx             # Gallery component (?gallery, chỉ ở dev)
├── assets/                         # Nhận diện IUH, font, hình ảnh
├── docs/
│   ├── README.md                   # Mục lục tài liệu dự án
│   ├── reference/                  # Tài liệu chuẩn: sản phẩm, thiết kế, nghiệp vụ
│   └── planning/                   # Kế hoạch triển khai, UAT, báo cáo (lưu lịch sử)
└── .github/
    ├── pull_request_template.md
    └── workflows/deploy-pages.yml
```

---

## Yêu cầu hệ thống

| Yêu cầu | Phiên bản | Ghi chú |
|---|---|---|
| Node.js | ≥ 20 (khuyến nghị 22 LTS) | Kiểm tra bằng `node --version` |
| pnpm | 11.x | `corepack enable` rồi `corepack prepare pnpm@11.9.0 --activate` |
| Git | bản gần đây | |

> `npm` cũng dùng được (`npm install`, `npm run dev`), nhưng `pnpm-lock.yaml` là lockfile được commit — nên dùng pnpm để môi trường local khớp với CI.

---

## Cài đặt

```bash
# 1. Clone dự án
git clone https://github.com/nghoangtuananhdev/iuh-talent-admissions-portal.git
cd iuh-talent-admissions-portal

# 2. Cài dependency
corepack enable
pnpm install
```

---

## Biến môi trường

Prototype **không cần biến môi trường** — backend giả lập và toàn bộ cấu hình đã được đóng gói sẵn. Mã nguồn chỉ đọc cờ `DEV` có sẵn của Vite qua `import.meta.env`.

Biến tuỳ chọn cho script khởi chạy:

| Biến | Mặc định | Ý nghĩa |
|---|---|---|
| `KSTN_PORT` | `5173` | Cổng dùng bởi `scripts/run.sh` / `scripts/RUN.bat` |

Khi bổ sung backend thật, tạo `.env.local` (đã được git-ignore) và ghi lại đầy đủ mọi biến mới tại đây. Tuyệt đối không commit `.env`, `.env.*`, key hoặc token.

---

## Chạy dự án

```bash
pnpm dev          # Vite dev server → http://127.0.0.1:5173/
```

Hoặc dùng script khởi chạy (tự kiểm tra Node.js và cổng trước khi chạy Vite):

```bash
bash scripts/run.sh               # Linux / macOS
scripts/RUN.bat                   # Windows (nháy đúp)
KSTN_PORT=5174 bash scripts/run.sh
```

### Các entry point

| Vai trò | Đường dẫn |
|---|---|
| Công khai | `http://127.0.0.1:5173/` |
| Quản trị viên | `/quan-tri-vien.html` |
| Phòng Đào tạo | `/dai-dien-phong-dao-tao.html` |
| Lãnh đạo khoa | `/ban-lanh-dao-khoa.html` |
| Trưởng ngành | `/chu-nhiem-nganh.html` |
| Giảng viên | `/giang-vien-phu-trach.html` |
| Sinh viên | `/sinh-vien.html` |
| Gallery component (chỉ dev) | `http://127.0.0.1:5173/?gallery` |

---

## Tài khoản demo

Tất cả tài khoản seed dùng chung mật khẩu `demo1234`.

| Tên đăng nhập | Vai trò | Phạm vi |
|---|---|---|
| `quantri` | Quản trị viên | toàn hệ thống |
| `GV900` | Phòng Đào tạo | toàn trường |
| `GV004` | Lãnh đạo khoa | Khoa Công nghệ thông tin |
| `GV005` | Trưởng ngành | Ngành Kỹ thuật phần mềm |
| `GV001` | Giảng viên | Lớp KTPM K20 |
| `21094501` | Sinh viên | sinh viên demo |

Dữ liệu lưu trong `localStorage` với khoá `iuh_talent_v3_db`. Muốn reset dữ liệu demo: xoá site data của `127.0.0.1:5173` rồi tải lại trang.

---

## Kiểm thử & xác minh

```bash
pnpm test                    # Unit test (node --test src/**/*.test.js)
pnpm verify                  # Test + build production
bash scripts/TEST.sh         # Kiểm tra toàn bộ (test, xác minh route/render, build tách biệt)
scripts/TESTING.bat          # Bản tương đương cho Windows
```

`scripts/TEST.sh` không đụng vào `dist/`; nó build vào thư mục tạm.

---

## Build & triển khai

```bash
pnpm build        # → dist/ (đa trang, base "./")
pnpm preview      # Chạy thử bản production ở local
```

`.github/workflows/deploy-pages.yml` dùng pnpm để build và deploy `dist/` lên GitHub Pages mỗi khi push vào `main` (và khi chạy thủ công), với Pages build type là `workflow`.

- **Site đang chạy:** https://nghoangtuananhdev.github.io/iuh-talent-admissions-portal/
- `vite.config.js` đặt `base: "./"`, nên bản build chạy được từ mọi thư mục con mà không cần cấu hình thêm.
- Toàn bộ dữ liệu demo nằm trong `localStorage` của người truy cập; site deploy chỉ là bundle tĩnh.

---

## Quy trình Git & quy ước

Dự án dùng mô hình hai nhánh, nhánh được bảo vệ và mọi thay đổi phải đi qua Pull Request có review.

```
main      ← production, luôn deploy được, được bảo vệ
  └── develop ← nhánh tích hợp chung, được bảo vệ
        └── feat/12-application-wizard
        └── fix/27-ranking-order
        └── docs/git-workflow
```

| Quy ước | Nội dung |
|---|---|
| Nhánh gốc | Luôn tạo từ `develop`: `git switch -c feat/<issue>-<slug> develop` |
| Tên nhánh | `feat/<issue>-<slug>`, `fix/<issue>-<slug>`, `docs/<slug>`, `refactor/<issue>-<slug>`, `chore/<slug>` |
| Commit | [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `test:`, `style:`, `perf:` — thể mệnh lệnh, tiêu đề ≤ 72 ký tự |
| Pull Request | Nhắm vào `develop`, điền `.github/pull_request_template.md`, liên kết issue bằng `Closes #<n>` |
| Review | Tối thiểu **1 approving review** từ thành viên còn lại trước khi merge |
| Merge | PR vào `develop`: **Squash and merge**, xoá nhánh nguồn sau khi merge |
| Push trực tiếp | Cấm trên `main` và `develop` (được enforce bằng repository ruleset) |
| Phát hành | PR `develop → main`: **Merge commit** (không squash), sau đó tạo tag `vX.Y.Z` |

Quy định đầy đủ: [`CONTRIBUTING.md`](CONTRIBUTING.md). Quy tắc cho AI Agent: [`AGENTS.md`](AGENTS.md).

---

## Tài liệu dự án

| File | Nội dung |
|---|---|
| [`docs/README.md`](docs/README.md) | Mục lục toàn bộ tài liệu dự án |
| [`docs/reference/PRODUCT.md`](docs/reference/PRODUCT.md) | Brief sản phẩm: người dùng, mục tiêu, năng lực, ràng buộc |
| [`docs/reference/DESIGN.md`](docs/reference/DESIGN.md) | Hệ thống thiết kế: token, typography, quy tắc component |
| [`docs/reference/NGHIEP-VU.md`](docs/reference/NGHIEP-VU.md) | Quy tắc nghiệp vụ `Khoa → Ngành → Lớp` |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Mô hình nhánh, commit, quy trình PR và review |
| [`AGENTS.md`](AGENTS.md) | Quy tắc an toàn bắt buộc cho AI Agent |
| [`docs/planning/`](docs/planning/) | Kế hoạch triển khai, hướng dẫn UAT, kịch bản demo, báo cáo (lưu lịch sử) |

---

## Bản quyền & dữ liệu

Dự án học thuật nội bộ của Khoa Công nghệ thông tin — Trường Đại học Công nghiệp TP.HCM. Toàn bộ họ tên, điểm số, ngày tháng và hồ sơ hiển thị trong ứng dụng là **dữ liệu minh hoạ**, không phải thông tin thực tế của nhà trường.
