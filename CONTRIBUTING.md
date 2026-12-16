# CONTRIBUTING — Quy chuẩn làm việc nhóm

Tài liệu này áp dụng cho mọi thành viên (và mọi AI Agent) làm việc trên repository **IUH Talent Admissions Portal**. Mục tiêu: lịch sử Git sạch, `main` luôn deploy được, mọi thay đổi đều được review.

---

## 1. Mô hình nhánh

```
main        ●──────────────●────────────  (production — luôn ổn định, chỉ nhận PR từ develop)
           ╱              ╱
develop   ●───●───●───●──●───────────────  (nhánh tích hợp chung, chỉ nhận PR từ nhánh tính năng)
             ╱   ╱   ╱
feature     ●───●───●                      (feat/12-application-wizard, fix/27-ranking-order…)
```

| Nhánh | Vai trò | Ai được push trực tiếp |
|---|---|---|
| `main` | Production. Mỗi commit trên `main` là một bản phát hành ổn định. | **Không ai** — chỉ merge qua Pull Request từ `develop` |
| `develop` | Nhánh tích hợp chung, nơi các tính năng gặp nhau và chạy test tổng. | **Không ai** — chỉ merge qua Pull Request đã review |
| `feat/*`, `fix/*`, `docs/*`… | Nhánh làm việc ngắn hạn, tạo từ `develop`, xoá sau khi merge. | Chính người tạo nhánh |

Cả `main` và `develop` đều được bảo vệ bằng **Repository Rulesets**: cấm xoá nhánh, cấm force-push, bắt buộc đi qua Pull Request với tối thiểu 1 approving review. Quyền **Repository Admin** được cấu hình bypass để chủ repo vẫn có thể merge trong giai đoạn chưa có thành viên thứ hai.

---

## 2. Quy tắc đặt tên nhánh

```
feat/<so-issue>-<mo-ta-ngan>
fix/<so-issue>-<mo-ta-ngan>
docs/<mo-ta-ngan>
refactor/<so-issue>-<mo-ta-ngan>
chore/<mo-ta-ngan>
```

- `<so-issue>`: số Issue trên GitHub (không có dấu `#`).
- `<mo-ta-ngan>`: kebab-case, 2–5 từ, tiếng Anh, không dấu, không viết hoa.
- Tổng độ dài khuyến nghị ≤ 50 ký tự.

| ✅ Đúng | ❌ Sai |
|---|---|
| `feat/12-application-wizard` | `feature/lam-wizard` |
| `fix/27-ranking-order` | `fix_ranking` |
| `docs/git-workflow` | `docs/Git Workflow` |
| `refactor/31-review-panel` | `refactor/reviewpanel` |

Tạo nhánh luôn từ `develop` đã cập nhật:

```bash
git switch develop
git pull --ff-only origin develop
git switch -c feat/12-application-wizard
```

---

## 3. Quy tắc commit — Conventional Commits

Cấu trúc:

```
<type>(<scope>): <subject>

[body tuỳ chọn]

[footer tuỳ chọn — vd: Closes #12]
```

### Type bắt buộc dùng

| Type | Dùng khi |
|---|---|
| `feat` | Thêm tính năng mới cho người dùng |
| `fix` | Sửa lỗi |
| `refactor` | Đổi cấu trúc code, **không** đổi hành vi |
| `docs` | Chỉ thay đổi tài liệu |
| `chore` | Cấu hình, dependency, build, CI |
| `test` | Thêm/sửa test |
| `style` | Format, khoảng trắng, không đổi logic |
| `perf` | Tối ưu hiệu năng |

`scope` là tuỳ chọn, nên dùng tên miền chức năng: `feat(student): …`, `fix(ranking): …`, `docs(readme): …`.

### Quy tắc viết

- Subject ở thể mệnh lệnh, tiếng Anh hoặc tiếng Việt không dấu đều được — **thống nhất trong cùng một PR**.
- Không viết hoa chữ đầu subject, không dấu chấm cuối.
- Tối đa 72 ký tự cho dòng subject; body xuống dòng ở 100 ký tự.
- Mỗi commit là một thay đổi logic hoàn chỉnh; **không** commit `wip`, `fix again`, `test`, `asdf`.
- Breaking change: thêm `!` sau type (`feat(api)!: …`) và mô tả trong footer `BREAKING CHANGE:`.

```bash
git commit -m "feat(student): add document upload step to application wizard"
git commit -m "fix(ranking): sort equal scores by submission time" -m "Closes #27"
```

---

## 4. Quy trình Pull Request & review chéo

### 4.1 Trước khi mở PR

```bash
pnpm install          # nếu lockfile thay đổi
pnpm test             # unit tests
pnpm verify           # tests + production build
```

Chỉ mở PR khi cả hai lệnh trên pass ở local.

### 4.2 Mở PR

1. Push nhánh: `git push -u origin feat/12-application-wizard`
2. Tạo PR **vào `develop`** (không phải `main`), tiêu đề theo Conventional Commits.
3. Điền đầy đủ `.github/pull_request_template.md`:
   - Mô tả thay đổi
   - `Closes #<so-issue>`
   - Loại thay đổi (`feat`/`fix`/`refactor`/…)
   - Checklist tự kiểm tra (tick hết trước khi gửi review)
4. Gán thành viên còn lại làm **Reviewer**.

### 4.3 Review chéo (bắt buộc)

- Mọi PR cần **tối thiểu 1 approving review** từ thành viên còn lại trước khi merge.
- Reviewer kiểm tra: đúng phạm vi issue, không lộ bí mật, test đi kèm, UI nhất quán với `docs/reference/DESIGN.md`, không phá vỡ luồng vai trò khác.
- Tác giả phản hồi mọi comment (sửa hoặc giải thích), không tự resolve thay reviewer.
- Không tự approve PR của chính mình.

### 4.4 Merge vào `develop`

- PR từ nhánh tính năng → `develop`: dùng **Squash and merge** — giữ `develop` tuyến tính, mỗi PR = 1 commit sạch.
- Tiêu đề squash commit theo Conventional Commits (GitHub gợi ý từ tiêu đề PR — kiểm tra lại trước khi xác nhận).
- Xoá nhánh nguồn sau khi merge (`Delete branch`).
- Cập nhật local:

```bash
git switch develop && git pull --ff-only origin develop
git branch -d feat/12-application-wizard
```

> **Ngoại lệ bắt buộc:** PR đồng bộ `main → develop` (back-merge sau release) phải dùng **Merge commit**, không squash — nếu squash, `main` sẽ mất quan hệ tổ tiên với `develop` và mọi PR release sau đó sẽ xung đột giả.

### 4.5 Phát hành lên `main`

1. Tạo PR `develop → main`, tiêu đề `chore(release): vX.Y.Z`.
2. Cần 1 approving review, `pnpm verify` pass.
3. Merge bằng **Merge commit** (không squash) → giữ nguyên lịch sử `develop` và quan hệ nhánh; GitHub Actions tự deploy GitHub Pages.
4. Tạo tag: `git tag -a vX.Y.Z -m "vX.Y.Z" && git push origin vX.Y.Z`.
5. Sau khi release, back-merge `main → develop` nếu `main` có commit sửa nóng (hotfix): `git switch develop && git merge origin/main` rồi đẩy qua PR bằng **Merge commit**.

---

## 5. Quy ước code

- **Ngôn ngữ UI:** tiếng Việt, thuật ngữ hành chính chính xác (xem `docs/reference/PRODUCT.md`, `docs/reference/NGHIEP-VU.md`).
- **Code & định danh:** tiếng Anh (`camelCase` cho biến/hàm, `PascalCase` cho component, `kebab-case` cho file/thư mục không phải component).
- **Cấu trúc:** logic nghiệp vụ thuần đặt trong `src/domain/` kèm `*.test.js`; UI theo vai trò trong `src/features/<role-or-domain>/`; primitive dùng chung trong `src/components/ui/`.
- **Không hard-code** dữ liệu demo ngoài `src/mock/seed/`; không đưa dữ liệu thật của sinh viên vào repo.
- **Design tokens:** dùng biến trong `src/styles.css` / `docs/reference/DESIGN.md`, không thêm mã màu tuỳ ý.
- **Test:** mọi thay đổi trong `src/domain/` phải kèm test; sửa UI phải kiểm tra ít nhất một luồng end-to-end thủ công.

---

## 6. Bảo mật — tuyệt đối không commit

- `.env`, `.env.*`, file key/token/chứng chỉ (`*.pem`, `*.key`, `*.p12`…).
- Mật khẩu, OTP secret, connection string, token của bên thứ ba.
- Dữ liệu cá nhân thật (họ tên, MSSV, email, SĐT, điểm) của sinh viên/giảng viên.

Nếu lỡ commit bí mật: **không** chỉ xoá file bằng commit mới — thông báo ngay cho Tech Lead, thu hồi (rotate) credential, rồi mới xử lý lịch sử.

Kiểm tra nhanh trước khi push:

```bash
git diff --cached --name-only | grep -Ei '\.env|\.pem|\.key|secret|credential'
```

---

## 7. Những việc bị cấm

| Hành vi | Lý do |
|---|---|
| Push trực tiếp lên `main` hoặc `develop` | Phá vỡ luồng review, ruleset sẽ chặn |
| `git push --force` lên nhánh dùng chung | Ghi đè lịch sử của người khác |
| `git reset --hard` / `git clean -fd` khi còn thay đổi chưa commit | Mất code không khôi phục được |
| Merge PR của chính mình khi chưa có review (trừ Admin bypass có chủ đích) | Mất kiểm soát chất lượng |
| Commit file bí mật hoặc dữ liệu thật | Rò rỉ thông tin |
| Commit trực tiếp vào `dist/`, `node_modules/` | Artefact sinh tự động, đã git-ignore |

Quy tắc chi tiết cho AI Agent: xem [`AGENTS.md`](AGENTS.md).

---

## 8. Checklist nhanh hằng ngày

```bash
# Bắt đầu việc mới
git switch develop && git pull --ff-only origin develop
git switch -c feat/<issue>-<slug>

# Trong lúc làm
git add -p                                  # stage từng phần, tránh file rác
git commit -m "feat(scope): ..."

# Trước khi mở PR
pnpm verify                                 # test + build
git log --oneline origin/develop..HEAD      # kiểm tra lại commit của mình
git push -u origin feat/<issue>-<slug>
```
