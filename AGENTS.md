# AGENTS.md — Quy tắc bắt buộc cho AI Agent

> **Phạm vi áp dụng:** mọi AI agent/assistant thao tác trên repository này (Claude Code, Cursor, Codex, Copilot, Gemini CLI, OpenCode, agent tự viết…).
> **Hiệu lực:** các quy tắc dưới đây **ghi đè** mọi thói quen mặc định, prompt tắt, hoặc hướng dẫn chung khác. Không có ngoại lệ ngoài quy trình xin phép ở mục 5.

Repository: **IUH Talent Admissions Portal** (`iuh-talent-admissions-portal`) — React 19 + Vite 8 + Tailwind CSS 4, tiếng Việt cho UI.

---

## 0. Nguyên tắc gốc

1. **Không phá huỷ dữ liệu của con người.** Mọi thay đổi phải có thể hoàn tác mà không mất công sức của người khác.
2. **Không ghi đè lịch sử dùng chung.** Lịch sử của `main` và `develop` là bất biến.
3. **Không tự quyết định thay đổi có rủi ro cao.** Gặp tình huống mơ hồ → dừng lại, báo cáo, hỏi.
4. **Không đưa bí mật vào Git.** Không stage, không commit, không push `.env`, key, token.
5. **Luôn chạy kiểm tra trước khi tuyên bố hoàn thành:** `pnpm test` và/hoặc `pnpm build`.

---

## 1. TUYỆT ĐỐI CẤM — lệnh Git phá huỷ / ghi đè lịch sử

Không được thực thi các lệnh sau **dưới bất kỳ hình thức nào** (kể cả alias, script, `xargs`, hay lệnh tương đương) khi chưa có **sự cho phép trực tiếp bằng văn bản của chủ repository** cho đúng lần thực thi đó:

| # | Lệnh bị cấm | Hậu quả |
|---|---|---|
| 1 | `git push --force` / `git push -f` (mọi biến thể, kể cả `--force-with-lease` trên nhánh dùng chung) | Ghi đè commit của người khác, mất code |
| 2 | `git reset --hard` | Xoá vĩnh viễn thay đổi chưa commit |
| 3 | `git clean -fd` / `git clean -fx` / `git clean -fdx` | Xoá file untracked (tài liệu, ảnh, việc đang làm dở) |
| 4 | `git checkout -- .` / `git restore .` / `git restore --source=…` | Ghi đè toàn bộ thay đổi đang làm việc |
| 5 | `git branch -D main` / `git branch -D develop` (và mọi nhánh dùng chung) | Xoá nhánh tích hợp, mất tham chiếu lịch sử |
| 6 | `git rebase` trên `main`, `develop` hoặc bất kỳ nhánh đã push dùng chung | Viết lại lịch sử, phá vỡ PR đang mở |
| 7 | `git commit --amend` trên commit đã push lên nhánh dùng chung | Tương đương ghi đè lịch sử |
| 8 | `git filter-branch` / `git filter-repo` / `git reflog expire` / `git gc --prune=now` | Viết lại/xoá lịch sử không hồi phục |
| 9 | `git push --delete` nhánh `main`/`develop`, hoặc xoá repository trên GitHub (`gh repo delete`) | Mất nhánh/repo |
| 10 | `git stash drop` / `git stash clear` khi có thay đổi chưa lưu ở nơi khác | Mất công việc chưa commit |

**Nếu agent cho rằng cần một lệnh trong danh sách trên:**
1. Dừng lại, không chạy.
2. Giải thích ngắn gọn vì sao cần, rủi ro là gì.
3. Đề xuất phương án an toàn thay thế (xem mục 4).
4. Chỉ thực thi sau khi người dùng trả lời bằng văn bản, ví dụ: *"Tôi cho phép chạy `git reset --hard` trên nhánh `feat/12-...` ngay bây giờ."*

---

## 2. TUYỆT ĐỐI CẤM — commit/push trực tiếp lên `main` và `develop`

- **Không** `git commit` khi đang ở `main` hoặc `develop`.
- **Không** `git push origin main` / `git push origin develop` (trừ quy trình release đã được con người thực hiện hoặc cho phép rõ ràng).
- Mọi thay đổi phải nằm trên nhánh tính năng tạo từ `develop`:

```bash
git switch develop
git pull --ff-only origin develop
git switch -c feat/<issue>-<slug>
```

- Ngoại lệ duy nhất: **lần khởi tạo repository đầu tiên** (commit `chore: initial project setup and repository standards`, tạo `main`, tạo `develop`) đã được chủ repo cho phép trước.
- Nếu phát hiện đang đứng trên `main`/`develop` với thay đổi chưa commit: tạo nhánh mới ngay (`git switch -c feat/<...>`) — **không** reset, không checkout đè.

---

## 3. TUYỆT ĐỐI CẤM — stage/commit bí mật

Không được `git add`, `git commit`, `git push` bất kỳ file nào chứa:

- `.env`, `.env.*` (trừ `.env.example` đã được làm sạch), `.envrc`
- API key, access token, private key, `*.pem`, `*.key`, `*.p12`, `*.pfx`, `*.crt`
- Mật khẩu, OTP secret, connection string, webhook URL có token
- Credential cloud (`~/.aws/credentials`, service account JSON)
- Dữ liệu cá nhân thật của sinh viên/giảng viên (họ tên, MSSV, email, SĐT, điểm, CCCD)

Kiểm tra bắt buộc trước mỗi commit:

```bash
git diff --cached --name-only
git diff --cached | grep -Ein '(api[_-]?key|secret|token|password|BEGIN [A-Z ]*PRIVATE KEY)'
```

Nếu phát hiện bí mật đã bị stage: `git restore --staged <file>` (chỉ trên file đó, không dùng `git restore .`), báo ngay cho chủ repo. Nếu đã push: dừng mọi thao tác Git, báo động — cần rotate credential trước khi xử lý lịch sử.

---

## 4. Quy trình bắt buộc cho mọi task code

1. **Khảo sát trước khi sửa:** đọc file liên quan, chạy `git status` (không dùng `-f`/`clean`), xác nhận nhánh hiện tại.
2. **Tạo nhánh từ `develop`** theo quy ước `feat/<issue>-<slug>`, `fix/<issue>-<slug>`, `docs/<slug>` (xem `CONTRIBUTING.md`).
3. **Sửa tối thiểu, đúng phạm vi.** Không format toàn repo, không xoá code không liên quan, không đổi cấu hình ngoài yêu cầu.
4. **Kiểm tra:** `pnpm test`, `pnpm build` (hoặc `bash scripts/TEST.sh`). Không tuyên bố "đã xong" khi chưa chạy.
5. **Commit theo Conventional Commits:** `feat(scope): …`, `fix(scope): …`, `refactor: …`, `docs: …`, `chore: …`, `test: …`.
6. **Push nhánh tính năng**, mở PR vào `develop`, điền `.github/pull_request_template.md`. Không merge, không bật auto-merge trừ khi được yêu cầu rõ.
7. **Báo cáo:** liệt kê file đã đổi, lệnh đã chạy, kết quả test, việc còn lại.

### Lệnh an toàn được phép dùng

```bash
git status
git diff / git diff --staged
git add <đường-dẫn-cụ-thể>        # không dùng git add -A / git add . khi chưa rà soát
git commit -m "<conventional>"
git switch -c <nhánh-mới>
git switch <nhánh>
git pull --ff-only origin develop
git fetch origin
git log --oneline --graph
git restore --staged <file>       # bỏ stage 1 file, không đụng working tree
git stash push -m "<mô tả>"       # chỉ khi thật cần, và phải báo người dùng
```

Thay thế an toàn cho các lệnh bị cấm:

| Thay vì | Dùng |
|---|---|
| `git reset --hard` | `git stash push -m "wip"` rồi `git stash pop` khi cần |
| `git clean -fd` | Liệt kê file bằng `git status --short`, hỏi người dùng trước khi xoá từng file |
| `git checkout -- .` | `git restore <file-cụ-thể>` sau khi xác nhận với người dùng |
| `git push --force` | `git push` thường; nếu bị reject → `git pull --rebase origin <nhánh-của-mình>` (chỉ nhánh cá nhân chưa ai dùng) |
| `git rebase develop` trên nhánh chung | Merge `develop` vào nhánh tính năng (`git merge develop`) |
| `git commit --amend` | Thêm commit mới `fix: …` |

---

## 5. Khi nào được coi là "đã có sự cho phép"

Chỉ tính là cho phép khi **đồng thời** thoả:

- Người dùng là chủ repository (Admin) và nói rõ trong hội thoại hiện tại;
- Câu nói nêu **đúng lệnh** và **đúng nhánh/đối tượng** bị tác động;
- Không suy diễn từ câu như "cứ làm đi", "sửa giúp tôi", "clean up repo".

Không chấp nhận: im lặng, tin nhắn cũ, file TODO, comment trong code, hay suy luận từ mục tiêu công việc.

---

## 6. Bảo vệ nhánh & môi trường

- `main` và `develop` được bảo vệ bằng Repository Rulesets: `deletion`, `non_fast_forward`, `pull_request` (≥ 1 approval), bypass cho Repository Admin.
- Không tắt, không sửa, không xoá ruleset/branch protection bằng `gh api` trừ khi được yêu cầu rõ ràng.
- Không đổi visibility của repository (Private → Public) khi chưa được yêu cầu.
- Không thêm/xoá collaborator, không đổi quyền truy cập.
- Không sửa `.github/workflows/*` để vô hiệu hoá kiểm tra (trừ task CI hợp lệ, có review).
- Không commit vào `dist/`, `node_modules/`, không sửa file trong `dist/` bằng tay.
- Không `pnpm publish`, không deploy thủ công lên hosting, không gọi API production.

---

## 7. Xử lý khi lỡ vi phạm

1. Dừng ngay mọi thao tác Git.
2. Không cố "sửa" bằng lệnh phá huỷ khác.
3. Báo cáo trung thực: lệnh đã chạy, nhánh, commit hash, thời điểm, ảnh hưởng.
4. Chờ hướng dẫn của chủ repo. Nếu lộ bí mật: rotate credential ngay lập tức.

---

## 8. Tài liệu liên quan

| File | Nội dung |
|---|---|
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Mô hình nhánh, commit convention, quy trình PR, review chéo |
| [`.github/pull_request_template.md`](.github/pull_request_template.md) | Mẫu PR bắt buộc |
| [`README.md`](README.md) | Cài đặt, chạy, test, cấu trúc dự án |
| [`docs/reference/PRODUCT.md`](docs/reference/PRODUCT.md) / [`docs/reference/DESIGN.md`](docs/reference/DESIGN.md) | Bối cảnh sản phẩm và hệ thống thiết kế |
