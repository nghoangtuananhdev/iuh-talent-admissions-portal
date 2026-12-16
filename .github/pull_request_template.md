## Mô tả thay đổi

<!-- Tóm tắt ngắn gọn: làm gì, vì sao. Nêu bối cảnh/issue nếu cần. -->

-

## Loại thay đổi

<!-- Đánh dấu [x] vào loại phù hợp -->

- [ ] `feat` — Tính năng mới
- [ ] `fix` — Sửa lỗi
- [ ] `refactor` — Tái cấu trúc, không đổi hành vi
- [ ] `docs` — Tài liệu
- [ ] `chore` — Cấu hình, build, dependency
- [ ] `test` — Bổ sung/sửa test
- [ ] `style` / `perf` — Giao diện thuần tuý / tối ưu hiệu năng
- [ ] **Breaking change** — Thay đổi không tương thích (mô tả bên dưới)

## Issue liên kết

Closes #

<!-- Ví dụ: Closes #12 -->

## Phạm vi ảnh hưởng

<!-- Vai trò / màn hình / module bị tác động -->

| Vai trò | Màn hình / module | Ảnh hưởng |
|---|---|---|
|  |  |  |

## Cách kiểm thử

<!-- Các bước để reviewer tái hiện -->

1.
2.
3.

## Ảnh chụp / Video (nếu có thay đổi UI)

<!-- Kéo thả ảnh vào đây. Nêu rõ trước/sau nếu là sửa giao diện. -->

## Checklist tự kiểm tra trước khi merge

- [ ] Nhánh được tạo từ `develop` và đặt tên đúng quy ước (`feat/<issue>-<slug>`, `fix/<issue>-<slug>`, `docs/<slug>`)
- [ ] Commit theo **Conventional Commits**, không có commit rác (`wip`, `fix again`, `test`)
- [ ] `pnpm test` chạy pass ở local
- [ ] `pnpm build` (hoặc `bash scripts/TEST.sh`) chạy pass ở local, không có warning mới
- [ ] Đã tự review diff, không còn `console.log` / code debug / comment thừa
- [ ] Không có file bí mật: `.env`, `.env.*`, key, token, chứng chỉ, dữ liệu thật của sinh viên
- [ ] Không có thay đổi ngoài phạm vi issue (không format lan man, không xoá code không liên quan)
- [ ] Tài liệu/`README.md`/`docs/reference/DESIGN.md` đã cập nhật nếu hành vi hoặc giao diện thay đổi
- [ ] Dữ liệu demo mới (nếu có) được ghi rõ là dữ liệu minh hoạ
- [ ] PR nhắm vào `develop` (không phải `main`), merge bằng **Squash and merge** (release `develop → main` dùng **Merge commit**)
- [ ] Đã nhờ thành viên còn lại review và approve

## Ghi chú cho Reviewer

<!-- Điểm cần chú ý, chỗ trade-off, việc còn để lại cho PR sau -->
