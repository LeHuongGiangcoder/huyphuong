# Chiang Mai motion handoff

**Bắt đầu:** giải nén cả bộ, mở `demo-standalone.html`, bấm **Thắp sáng bầu trời**.

- `demo-standalone.html`: demo đầy đủ, tất cả ảnh nhúng sẵn, mở offline.
- `index.html` + `motion.css` + `motion.js` + `motion-config.js`: mã nguồn tách file để tích hợp.
- `assets/`: nền trời, chùa và bốn đèn PNG có alpha; kèm tấm sprite gốc.
- `ANIMATION-GUIDE.md`: timeline, layer order, vị trí, thông số và hướng dẫn.
- `CODING-TOOL-PROMPT.md`: prompt có thể đưa thẳng vào coding tool cùng thư mục này.
- `asset-manifest.json`: kích thước và alpha của mỗi ảnh.
- `previews/storyboard.jpg`: bản phối tĩnh intro / hero, không phải ảnh chụp trình duyệt.
- `VALIDATION.md`: phạm vi đã kiểm tra và giới hạn.

Tên cô dâu, chú rể được để trống có chủ ý. Vùng chữ ở giữa hero, x 18–82%, y 35–61%. Bật **Vùng đặt tên** trong demo để kiểm tra. Sửa `names` trong `motion-config.js` cho bản tách file; bản standalone có cấu hình nhúng riêng.

Nhịp mở khoảng 6,6 giây. Bầu trời có 200 sprite với bố cục cụm cố định, nhiều đèn nhỏ và ít đèn lớn, giữ vùng tên thoáng. Không có cây. Chùa giữ ở đằng xa, dưới đáy.

Đây là gói asset và code để bàn giao; chưa kết nối với website hiện có. Thử trên điện thoại thật với font và tên chính thức trước khi phát hành.
