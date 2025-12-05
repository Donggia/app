# Enterprise Workspace for Google Apps Script

Bộ giải pháp end-to-end gồm Apps Script, WebApp, UI Kit, template Docs và mẫu dữ liệu cho doanh nghiệp Việt Nam.

## Thành phần chính
- **Apps Script** (`apps-script/`): Code backend (Code.gs, WebApp.gs, SheetsService.gs, DocsService.gs, AIService.gs, Utils.gs).
- **Web** (`web/`): Giao diện HTML/CSS/JS, sidebar, form, preview, AI panel.
- **Templates** (`docs/templates/`): 4 mẫu văn bản chuẩn Việt Nam: Hợp đồng, Bàn giao, Nghiệm thu, Đề nghị thanh toán.
- **Data** (`data/`): CSV/JSON mẫu cho Customers, Projects, Deliverables, PaymentRequests, Logs.
- **Style Guide** (`docs/STYLEGUIDE.md`): UI kit, icon set (20 SVG), quy tắc brand và accessibility.
- **DevOps** (`.github/workflows/ci.yml`, `docs/DEPLOYMENT.md`): CI lint + test, hướng dẫn triển khai, backup, rollback.
- **Hướng dẫn từng bước** (`docs/HUONGDAN_TUNG_BUOC.md`): Quy trình chi tiết bằng tiếng Việt để khởi động từ con số 0.

## Chạy thử local
```bash
npm install
npm run lint
npm test
```

## Triển khai Apps Script
1. Cài `clasp` và đăng nhập Google.
2. `clasp create --type sheets --title "Enterprise Workspace"` rồi `clasp push` nội dung `apps-script/`.
3. Mở spreadsheet, menu **Enterprise Suite** > **Khởi tạo Sheets mẫu**.
4. Deploy web app từ Apps Script với hàm `doGet`.

## AI & Automation
- Hàm `AIService.generateScopeOfWork`, `generateAcceptanceCriteria`, `generateRiskList` cung cấp gợi ý nội dung.
- `DocsService.generateDocument` xuất Google Docs theo template chuẩn căn lề, font Times New Roman.
