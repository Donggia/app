# Kiến trúc tổng thể

## Phân tích yêu cầu
- Quản lý khách hàng, dự án, deliverable, đề nghị thanh toán, log truy vết trên Google Sheets.
- Sinh tài liệu hành chính chuẩn Việt Nam (hợp đồng, bàn giao, nghiệm thu, đề nghị thanh toán).
- Web dashboard và sidebar trong Google Sheets để thao tác nhanh, có AI gợi ý nội dung.
- DevOps: lint + test, hướng dẫn triển khai clasp, backup dữ liệu.

## Thiết kế
- **Apps Script layer**: quản lý dữ liệu Sheets (SheetsService), sinh Docs (DocsService), AI gợi ý (AIService), endpoint WebApp (WebApp.gs), utility chung (Utils).
- **Presentation**: HTML/CSS/JS trong `web/` với UI kit, modal tạo payment, bảng dữ liệu, panel AI.
- **Data model**: 5 sheet Customers, Projects, Deliverables, PaymentRequests, Logs với hàm `createInitialSheets()` tạo mẫu.
- **Templates**: Lưu trong `docs/templates/` và được tái sử dụng bởi Apps Script khi generate Docs.
- **CI/CD**: GitHub Actions chạy lint & test; tài liệu triển khai trong `docs/DEPLOYMENT.md`.

## luồng hoạt động
1. Người dùng mở Spreadsheet, menu **Enterprise Suite** > **Khởi tạo Sheets mẫu** để tạo dữ liệu khởi đầu.
2. `doGet` phục vụ web dashboard; `getDashboardData` đọc dữ liệu từ các sheet.
3. Người dùng tạo Payment Request qua modal → `createPaymentRequest` lưu vào sheet và log audit.
4. AI Panel gọi `generateAiSuggestions` để gợi ý Scope of Work.
5. `generateDocumentFromTemplate` sinh Google Docs theo template và context.

## Bảo trì & mở rộng
- Thêm trường mới: cập nhật `getSheetDefinitions` và UI render bảng.
- Tích hợp AI thực: bổ sung UrlFetchApp trong `AIService` và lưu API key vào PropertiesService.
- Thêm test: tạo file trong `tests/` và mô phỏng Apps Script bằng vm hoặc thư viện mock.
