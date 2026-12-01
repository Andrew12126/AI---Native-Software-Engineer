# AI-Native SWE Career Hub

Sản phẩm số thuộc đồ án cuối kỳ học phần **Nhập môn Công nghệ Thông tin (111106)** — Khoa Công nghệ Thông tin, Trường Đại học Lạc Hồng (Khóa CNTT 2026).

- **Loại đề tài:** Tìm hiểu ngành nghề CNTT — **Chủ đề 02: AI-Native Software Engineer (Kỹ sư Phần mềm Tích hợp AI)**.
- **Đối tượng phục vụ:** Sinh viên năm nhất và năm hai ngành CNTT cần hiểu đúng bản chất nghề, đối chiếu 5 trụ cột CTĐT chuẩn ABET và tự đánh giá năng lực.

---

## Tính năng chính

1. **So sánh Traditional SWE vs AI-Native SWE**: Lọc theo khía cạnh (*Quy trình*, *Kỹ thuật*, *Chất lượng*) + hệ sinh thái công cụ cốt lõi.
2. **Số liệu thị trường 2025–2026 đã kiểm chứng**: Trích dẫn nguồn gốc trực tiếp từ GitHub Octoverse 2026, Báo cáo Lương ITviec 2025–2026 và GitHub Blog (Eirini Kalliamvakou, Cassidy Williams).
3. **Lộ trình 4 năm & Ma trận 5 trụ cột CTĐT CNTT LHU (150 TC)**: Chuyển tab theo Năm 1–4, lọc theo trụ cột `PLO1–PLO5`, kèm phân tích 3 **Khoảng trống kỹ năng (Skill Gap)** cần tự bổ trợ.
4. **Checklist tự đánh giá kỹ năng (12 mục)**: Tính phần trăm sẵn sàng theo thời gian thực và tự động lưu tiến độ trên trình duyệt (`localStorage`).
5. **Mini-Quiz 5 câu có kiểm tra dữ liệu biên**: Cảnh báo cụ thể các câu chưa chọn nếu nộp thiếu, chấm điểm 3 mức độ sẵn sàng và gợi ý 3 hành động cho học kỳ tới.
6. **FAQ tương tác có tìm kiếm tiếng Việt không dấu**: Mở/đóng từng câu hỏi và tìm kiếm nhanh theo từ khóa (VD: `luong`, `toan`, `ABET`).
7. **Giao diện Trắng & Xanh Navy nhạt tối giản**: Hỗ trợ chuyển đổi **Chế độ sáng / Chế độ tối** (mặc định sáng để chiếu rõ trên máy chiếu phòng học).

---

## Cấu trúc thư mục

```text
AI---Native-Software-Engineer/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa, hỗ trợ truy cập (ARIA)
├── styles.css          # Thiết kế tối giản Trắng & Xanh Navy nhạt (Light/Dark Mode)
├── data.js             # Toàn bộ dữ liệu nghề, số liệu, CTĐT LHU, Quiz & FAQ (dễ cập nhật)
├── logic.js            # Các hàm xử lý thuần (pure functions) tách riêng khỏi DOM
├── app.js              # Điều khiển giao diện, sự kiện & lưu trạng thái trình duyệt
├── tests/
│   └── logic.test.js   # Bộ kiểm thử đơn vị (Node.js built-in test runner)
└── README.md           # Hướng dẫn sử dụng và triển khai GitHub Pages
```

---

## Cách chạy cục bộ & Kiểm thử

### 1. Chạy Website trực tiếp (không cần cài đặt)
Mở thẳng file `index.html` bằng trình duyệt (Chrome, Edge, Firefox) — hoạt động 100% kể cả khi ngoại tuyến.

### 2. Chạy kiểm thử tự động (Unit Tests)
Yêu cầu Node.js >= 18:

```bash
node --test
```

---

## Hướng dẫn đẩy lên GitHub & Bật GitHub Pages (2 bước)

1. **Đẩy toàn bộ 5 commit lên kho GitHub:**
   ```bash
   git push -u origin main
   ```
2. **Bật GitHub Pages:**
   - Truy cập kho [AI---Native-Software-Engineer](https://github.com/Andrew12126/AI---Native-Software-Engineer) → **Settings** → **Pages**.
   - Ở mục **Build and deployment** → Source chọn **Deploy from a branch** → Branch chọn **`main`** / **`/(root)`** → nhấn **Save**.
   - Sau 1–2 phút, website sẽ hoạt động tại: `https://andrew12126.github.io/AI---Native-Software-Engineer/`

---

## Cách cập nhật nhanh Quiz 5 câu & FAQ

Mở file `data.js`, tìm hai mục `quizQuestions` và `faqs` để thay đổi câu hỏi, đáp án hoặc phần giải đáp mà không cần chỉnh sửa `index.html` hay `app.js`. Sau khi sửa, chạy lại `node --test` để xác nhận dữ liệu hợp lệ.
