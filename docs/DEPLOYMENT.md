# Hướng dẫn triển khai & DevOps

## Chuẩn bị
1. Cài đặt `clasp` và đăng nhập tài khoản Google Apps Script.
2. Bật API Google Drive, Sheets, Docs nếu cần.
3. Tạo Spreadsheet trống và gán script bằng `clasp push` với thư mục `apps-script`.

## Quy trình CI/CD (GitHub Actions)
- Workflow `.github/workflows/ci.yml` chạy lint và unit test.
- Có thể mở rộng thêm bước `clasp push` khi có secret `ACCESS_TOKEN`.

## Kiểm thử tự động
- `npm test` dùng Jest để test utilities thuần JS.
- Tích hợp test Apps Script thông qua clasp + `google-apps-script-mock` (có thể thêm sau).

## Triển khai WebApp
1. Vào Apps Script > Deploy > New Deployment > Web app.
2. Chọn `doGet` làm entrypoint, quyền truy cập phù hợp (internal).
3. Cập nhật URL web app vào tài liệu hướng dẫn người dùng.

## Backup & Rollback
- Lưu version trong Apps Script (File > Manage Versions).
- Script `npm run lint && npm test` trước khi tag.
- Sao lưu dữ liệu Sheets bằng export CSV (xem thư mục `data/`).

## Bảo mật & Quyền
- Hạn chế quyền chỉnh sửa project cho nhóm DevOps.
- Sử dụng PropertiesService để lưu API keys cho AI (không commit).

## Mở rộng
- Kết nối Vertex AI/PaLM qua UrlFetchApp.
- Thêm test integration bằng headless browser với Playwright nếu cần.
