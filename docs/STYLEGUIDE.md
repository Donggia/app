# Enterprise Workspace – Style Guide & UI Kit

## Brand Foundation
- **Primary:** #145ce6 (Royal Indigo)
- **Secondary:** #1b84ff (Sky Blue)
- **Accent:** #ff8a00 (Sunrise)
- **Success:** #27ae60, **Warning:** #f2c94c, **Danger:** #eb5757
- **Typography:**
  - Display & UI: Inter, 14–20px
  - Formal Docs: Times New Roman, 14pt, line height 1.3–1.5 (theo chuẩn Việt Nam)
- **Grid system:** 12-column, 8px spacing scale (0,4,8,12,16,20,24,32)
- **Radius:** 6px (small), 10px (default), 16px (large)
- **Shadows:** 0 10px 30px rgba(0,0,0,0.08)
- **Tone of voice:** Chuyên nghiệp, rõ ràng, tiếng Việt chuẩn doanh nghiệp.

## Components
- **Buttons:** Primary (solid), Secondary (ghost), Destructive (danger). Size: 36–44px height, rounded radius 6px.
- **Forms:** Inputs with left padding 12px, label đậm 600, khoảng cách 8px.
- **Tables:** Header nền #f0f4ff, body kẻ mờ #e5e7eb, hover tăng độ sáng.
- **Cards:** Radius 10px, shadow nhẹ, padding 20px.
- **Modals:** Overlay 45% black, container 520px width, radius 10px.

## Accessibility
- Contrast tối thiểu 4.5:1 cho text chính.
- Focus ring 2px màu secondary (#1b84ff).
- Icon có thuộc tính `aria-label` khi sử dụng trong button.

## Icon Set (SVG)
Icon lưu tại `web/icons/*.svg` với stroke 2px, kích thước 24x24: activity, alert, archive, calendar, chart, check, clock, cloud, code, dollar, download, edit, flag, folder, globe, grid, heart, home, link, lock.

## Content Templates
- Tất cả văn bản hành chính tuân thủ: căn lề trái 2.5cm, phải 2.0cm, trên 2.0cm, dưới 2.0cm; font Times New Roman 14pt; dãn dòng 1.3–1.5.
- Quốc hiệu – tiêu ngữ đặt trên cùng, chữ in hoa, căn giữa, gạch ngang phân cách.

## Usage
- Sử dụng `styles.css` cho webapp; khi xuất ra Google Docs, thiết lập margin theo chuẩn và font Times New Roman.
- UI kit và icon set dùng chung cho sidebar và webapp để đảm bảo tính nhất quán.
