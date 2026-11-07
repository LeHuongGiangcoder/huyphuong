# Lantern Cross-Section Kit

Bộ này nối section **Time & Venue** với section **Mọi thứ bắt đầu từ một điều ước**, dựa trên hai ảnh bạn cung cấp.

## Mở nhanh

1. Giải nén bộ file.
2. Mở `cross-section-demo.html` trong trình duyệt. File chạy offline và chứa sẵn toàn bộ ảnh.
3. Bấm **Xem chỗ nối** để tới vùng chuyển tiếp. Bấm **Đường nối** để đánh dấu ranh giới thật của hai section.
4. Cuộn lên xuống hoặc kéo thanh tiến trình để xem đèn đi xuyên ranh giới. Bấm **Theo cuộn** để trả về chế độ tự động theo scroll.
5. Upload bộ file vào coding tool, copy `PROMPT-FOR-CODING-TOOL.md`.

## File cần dùng

| File | Vai trò |
|---|---|
| `assets/lantern-near.png` | Đèn lớn, gần, bên phải |
| `assets/lantern-mid.png` | Đèn trung, bên trái |
| `assets/lantern-far-a.png` | Đèn xa nhỏ ở giữa |
| `assets/lantern-far-b.png` | Đèn xa nhỏ bên phải |
| `assets/sky-wishes-clean.png` | Nền section sau, đã bỏ bốn đèn cố định |
| `assets/sky-time-venue-clean.png` | Nền sạch của section Time & Venue từ bộ trước |
| `assets/lantern-time-venue.png` | Đèn lớn của bộ trước, đưa vào demo để có ngữ cảnh; không cần tạo thêm nếu website đã có layer này |
| `assets/glow.svg` | Quầng sáng vàng có alpha, không có thân đèn |
| `assets/seam-alpha-mask.svg` | Mask alpha chuyển tiếp tham khảo; demo dùng CSS mask động theo chiều cao thật |
| `source/index.html` | Demo dùng các file asset rời |
| `source/styles.css` | Bố cục, thứ tự layer, hòa nền và chuẩn hóa khoảng trống PNG |
| `source/motion.js` | Chuyển động xuyên section và idle theo từng đèn |
| `motion-config.json` | Vị trí, kích thước, đường đi, canvas và body bounds |
| `ANIMATION-GUIDE.md` | Hướng dẫn triển khai và cách xử lý nguyên nhân bị cắt |

Hai ảnh `reference-*.png` chỉ dùng đối chiếu, không đặt làm background cho demo animation.

**Điểm cần giữ khi tích hợp:** bốn đèn thuộc một overlay dùng chung cho cả hai section. Mỗi section có nền trong suốt và không tự clip đèn. Hai background sạch chồng lên nhau qua một vùng mask mềm.

Đèn được minh hoạ lại dựa trên ảnh để có alpha sạch; đây không phải bản extraction trùng từng pixel. Ngày và địa điểm trong demo đang là placeholder. Chưa xác minh render trực tiếp trên trình duyệt trong môi trường tạo bộ file; xem `VALIDATION.md`.
