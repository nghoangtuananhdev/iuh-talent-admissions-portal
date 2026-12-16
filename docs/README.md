# Tài liệu dự án

Mục lục tài liệu của **Cổng xét tuyển CNTN & KSTN — IUH**. Tài liệu được chia làm hai nhóm: tài liệu chuẩn (luôn cập nhật) và tài liệu kế hoạch (lưu lịch sử).

## 1. Tài liệu chuẩn — `docs/reference/`

| File | Nội dung | Trạng thái |
|---|---|---|
| [`PRODUCT.md`](reference/PRODUCT.md) | Brief sản phẩm: người dùng, mục tiêu, năng lực, ràng buộc, nguyên tắc | Nguồn chuẩn |
| [`DESIGN.md`](reference/DESIGN.md) | Hệ thống thiết kế: token, typography, component, quy tắc a11y | Nguồn chuẩn |
| [`NGHIEP-VU.md`](reference/NGHIEP-VU.md) | Quy tắc nghiệp vụ `Khoa → Ngành → Lớp`, phân trang, ràng buộc xoá | Nguồn chuẩn |

Tài liệu quy trình nằm ở root repository:

| File | Nội dung |
|---|---|
| [`../README.md`](../README.md) | Giới thiệu, cài đặt, chạy, test, triển khai |
| [`../CONTRIBUTING.md`](../CONTRIBUTING.md) | Mô hình nhánh, Conventional Commits, quy trình PR & review |
| [`../AGENTS.md`](../AGENTS.md) | Quy tắc an toàn bắt buộc cho AI Agent |

## 2. Tài liệu kế hoạch — `docs/planning/`

Lưu lại quá trình phân tích, thiết kế và triển khai prototype. **Đây là bản ghi lịch sử**, không phải đặc tả hiện hành: nội dung có thể phản ánh trạng thái cũ và đường dẫn bên trong có thể trỏ tới cấu trúc thư mục trước khi sắp xếp lại.

| File / thư mục | Nội dung |
|---|---|
| [`Web KSNT - Development Plan - Master Plan.md`](planning/Web%20KSNT%20-%20Development%20Plan%20-%20Master%20Plan.md) | Master Plan: yêu cầu nghiệp vụ đã chốt |
| [`UI-UX-UPGRADE-PLAN.md`](planning/UI-UX-UPGRADE-PLAN.md) | Kế hoạch nâng cấp UI/UX (bản 1) |
| [`UI-UX-UPGRADE-PLAN-V2.md`](planning/UI-UX-UPGRADE-PLAN-V2.md) | Kế hoạch nâng cấp UI/UX (bản 2) |
| [`ULTRA_FABLE_UI_UX_UPGRADE.md`](planning/ULTRA_FABLE_UI_UX_UPGRADE.md) | Đề án nâng cấp giao diện |
| [`FIX-HAU-BAO-CAO-LAN-1.md`](planning/FIX-HAU-BAO-CAO-LAN-1.md) | Danh sách lỗi cần khắc phục sau báo cáo lần 1 |
| [`coding-plan/`](planning/coding-plan/) | Kế hoạch triển khai chi tiết, hướng dẫn UAT, kịch bản demo, báo cáo từng giai đoạn |

### Công cụ trong `planning/coding-plan/`

```bash
node docs/planning/coding-plan/verify-render.mjs   # Smoke test render trang chủ
node docs/planning/coding-plan/verify-routes.mjs   # Smoke test render theo route/vai trò
```

Hai script này được gọi tự động trong `scripts/TEST.sh`.
