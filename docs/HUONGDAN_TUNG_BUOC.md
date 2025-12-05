# Hướng dẫn cụ thể từng bước (Tiếng Việt)

Tài liệu này giúp bạn khởi động toàn bộ hệ thống (Apps Script + WebApp + Sheets + Docs) từ con số 0, theo từng bước rõ ràng.

## 1) Chuẩn bị máy và tài khoản
1. Cài **Node.js 18+** và **npm** (bỏ qua nếu đã có). Nếu không cài được, có thể dùng Codespaces/Cloud Shell.
2. Cài **clasp** toàn cục: `npm install -g @google/clasp` và chạy `clasp login`.
3. Đăng nhập tài khoản Google có quyền tạo Google Sheets/Docs/Drive.
4. Bật API Google Drive, Sheets, Docs (trong Google Cloud Console hoặc khi Apps Script yêu cầu).

## 2) Clone và kiểm tra mã nguồn
```bash
git clone <repo-url>
cd app
npm install   # cài devDependencies (bỏ qua nếu môi trường không có npm)
npm run lint  # kiểm tra cú pháp
npm test      # chạy unit test utils
```
> Nếu môi trường không có npm, vẫn có thể tiếp tục triển khai Apps Script; chỉ cần bỏ qua các lệnh trên.

## 3) Tạo project Apps Script gắn với Google Sheets
1. Tạo một Google Spreadsheet trống (ví dụ: "Enterprise Workspace").
2. Từ thư mục `apps-script/`, chạy:
   ```bash
   clasp create --type sheets --title "Enterprise Workspace" --rootDir ./apps-script
   clasp push
   ```
3. Mở Spreadsheet vừa tạo, vào **Extensions > Apps Script** để kiểm tra mã đã được đồng bộ.

## 4) Khởi tạo dữ liệu Sheets mẫu
1. Trong Apps Script, vào **Run** chạy hàm `onOpen()` một lần (hoặc reload Spreadsheet) để hiện menu **Enterprise Suite**.
2. Chọn **Enterprise Suite > Khởi tạo Sheets mẫu** để tự động tạo 5 sheet: Customers, Projects, Deliverables, PaymentRequests, Logs.
3. Nếu muốn import dữ liệu mẫu, dùng các file CSV trong `data/` (ví dụ `data/customers.csv`).

## 5) Thử WebApp nội bộ
1. Trong Apps Script, vào **Deploy > New deployment > Web app**.
2. Chọn **Entry point** là `doGet`, cấp quyền "Only myself" (nội bộ) hoặc "Anyone with Google account" nếu cần chia sẻ.
3. Nhấn **Deploy** và lưu lại URL web app; mở URL để xem giao diện web (dashboard, modal thanh toán, AI panel).

## 6) Sinh văn bản chuẩn Việt Nam
1. Từ Apps Script, gọi `DocsService.generateDocument(templateName, data)` với `templateName` thuộc một trong: `contract`, `handover`, `acceptance`, `payment_request`.
2. Điền `data` theo trường trong template; tài liệu được tạo trong Drive với căn lề 2.5/2/2/2 cm, font Times New Roman cỡ 14, dãn dòng 1.3–1.5 và đầy đủ quốc hiệu.
3. Có thể tạo nút trong UI (hoặc menu) gọi các hàm này nếu cần.

## 7) Dùng AI để gợi ý nội dung
1. Thiết lập API key AI (ví dụ Vertex AI/PaLM) trong **PropertiesService** thay vì commit thẳng vào mã.
2. Gọi các hàm `AIService.generateScopeOfWork`, `generateAcceptanceCriteria`, `generateRiskList` để sinh nội dung gợi ý; nhận kết quả trong giao diện AI panel của web app.

## 8) Thiết lập CI/CD
1. Kiểm tra workflow `.github/workflows/ci.yml` (lint + test). Thêm secret nếu muốn tự động `clasp push`.
2. Khi tạo PR, đảm bảo pass lint/test; dùng nhánh riêng cho từng tính năng.
3. Đặt tag và tạo version trong Apps Script trước khi phát hành.

## 9) Backup & Rollback
- Xuất dữ liệu Sheets thành CSV định kỳ (có sẵn cấu trúc trong `data/`).
- Trong Apps Script, tạo version và ghi chú trước mỗi lần deploy.
- Lưu bản sao Google Docs output nếu cần khôi phục.

## 10) Mở rộng và bảo trì
- Thêm test integration bằng `google-apps-script-mock` hoặc Playwright (headless) cho web UI.
- Kết nối thêm API nội bộ qua `UrlFetchApp` với token lưu trong PropertiesService.
- Cập nhật `docs/STYLEGUIDE.md` khi thay đổi UI kit hoặc icon set.
