# Lộ trình BA cho Backend Developer — Mức 2: Tech Lead / Architect (28 Tuần)

Trang web tài liệu & tracker tương tác được xây dựng từ file **`Lo_Trinh_BA_Muc2_TechLead_28_Tuan.xlsx`** theo phong cách **Docusaurus (3-column Docs) + Tailwind CSS / shadcn/ui (Zinc + Emerald)**.

> **Zero-build • 100% Static • Sẵn sàng chạy ngay trên GitHub Pages** — không cần cài Node.js hay chạy `npm run build`.

---

## Tính năng chính

- **Giao diện Docusaurus + shadcn/ui:** Top navbar mờ kính, sidebar trái thu gọn theo 5 giai đoạn, mục lục phải *"Trong trang này"*, nút phân trang *Trước / Tiếp*, chế độ **Sáng / Tối** (Dark Mode) tự nhớ cấu hình.
- **Đầy đủ 100% dữ liệu từ 6 sheet Excel:**
  1. `Dashboard_Tracker` — Đổi ngày bắt đầu & giờ học mỗi phiên → tự động dịch chuyển toàn bộ **56 phiên, 28 tuần & deadline 7 artifacts**.
  2. `Lo_Trinh_28_Tuan` — Bảng tổng hợp 28 tuần + **28 trang tài liệu riêng từng tuần** (`#/week/1` … `#/week/28`).
  3. `Ke_Hoach_56_Phien` — Theo dõi trạng thái, tick BT1/BT2, nhập giờ thực tế, dời ngày cục bộ, ghi chú link Git/Notion.
  4. `Bai_Tap_Tuan_84` — Bộ lọc theo Giai đoạn, 6 Mảng kiến thức, 4 Độ khó, Trạng thái + đổi chế độ xem **Thẻ / Bảng**.
  5. `Du_An_Artifact_Capstone` — Timeline trực quan 7 mốc (`MP-01`, `PM-01..04`, `MP-02`, `CAP-01`) kèm Rubric nghiệm thu & deadline tự động.
  6. `Tai_Lieu_10_Sach` — Danh mục 10 sách O'Reilly (5 Core / 5 Reference), link tìm kiếm trực tiếp và liên kết chéo đến tuần áp dụng.
- **Tìm kiếm nhanh (`Ctrl + K` / `⌘ + K`):** Command Palette tìm xuyên suốt tuần học, phiên, bài tập, artifact & sách.
- **Sao lưu & Tiện ích:** Lưu tiến độ tự động bằng `localStorage`, xuất/nhập file backup **JSON**, xuất **CSV tiến độ**, và xuất **lịch `.ics`** (56 phiên học) để import vào Google Calendar / Apple Calendar.

---

## Cấu trúc thư mục

```text
.
├── index.html                        # Ứng dụng chính
├── 404.html                          # Fallback điều hướng cho GitHub Pages
├── .nojekyll                         # Tắt Jekyll để phục vụ file tĩnh nguyên bản
├── .github/
│   └── workflows/
│       └── deploy-pages.yml          # Workflow GitHub Actions (tùy chọn)
├── assets/
│   ├── css/styles.css                # Hệ thống style Tailwind/shadcn/ui + Docusaurus
│   └── js/
│       ├── data.js                   # Dữ liệu chuyển đổi đầy đủ từ file Excel
│       └── app.js                    # Engine router, search, tracker & export
└── README.md
```

---

## Cách xuất bản lên GitHub Pages (2 phút)

### Cách 1: Deploy trực tiếp từ nhánh `main` (Đơn giản nhất)

1. Tạo repository mới trên GitHub (ví dụ: `ba-techlead-roadmap`).
2. Giải nén file zip và đẩy **toàn bộ nội dung bên trong thư mục** lên nhánh `main` (đảm bảo `index.html` nằm ngay thư mục gốc repo):

```bash
git init
git add .
git commit -m "Initial publish: BA Tech Lead Roadmap"
git branch -M main
git remote add origin https://github.com/<USERNAME>/<REPO_NAME>.git
git push -u origin main
```

3. Trên GitHub, vào **Settings → Pages**.
4. Tại mục **Build and deployment**, chọn Source: **Deploy from a branch**.
5. Chọn Branch: `main`, Folder: `/ (root)` → bấm **Save**.
6. Chờ 30–60 giây để GitHub cấp URL dạng `https://<USERNAME>.github.io/<REPO_NAME>/`.

### Cách 2: Deploy tự động qua GitHub Actions

File `.github/workflows/deploy-pages.yml` đã được đính kèm sẵn. Trong **Settings → Pages**, chọn Source là **GitHub Actions** — mỗi lần bạn `git push` lên `main`, trang web sẽ tự cập nhật.

---

## Xem trước trên máy cá nhân

Bạn có thể **mở trực tiếp `index.html`** bằng trình duyệt (dữ liệu đã nhúng qua `data.js` nên không bị lỗi CORS), hoặc chạy web server cục bộ bất kỳ:

```bash
python -m http.server 8080
# Mở http://localhost:8080
```
