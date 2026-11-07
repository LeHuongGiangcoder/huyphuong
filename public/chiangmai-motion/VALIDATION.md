# Validation

## Đã thực hiện

- Kiểm tra ảnh đọc được, kích thước, alpha thật của bốn sprite và chùa.
- Kiểm tra JavaScript bằng Node VM với DOM/Canvas mock: khởi tạo, tải sprite, idle → igniting → revealing → hero, chống click chồng, intro ẩn khi hoàn tất, replay, 200 sprite.
- Kiểm tra hình học vùng chữ ở 7, 20, 60, 300 và 900 giây: không có bounding box đèn giao với vùng tên trong các mẫu này.
- Kiểm tra reduced-motion tới hero sau khoảng 0,85 giây và không chờ hết timeline mặc định.
- Kiểm tra standalone nhúng dữ liệu ảnh JPEG/PNG, không còn tham chiếu asset hoặc script ngoài.
- Xem bản phối tĩnh intro / hero để kiểm tra chất liệu, tương phản, chùa và vùng chữ trống.

## Chưa nghiệm thu trực tiếp

Không chạy được Chromium trong môi trường bàn giao: không có browser binary và nguồn tải browser trả về tệp không hợp lệ. Vì vậy chưa xác nhận hành vi render/CSS/timing trên trình duyệt thực, Safari iPhone hoặc Chrome Android. DOM mock không thay thế browser test. Ảnh trong `previews` là bản phối tĩnh bằng code, không phải screenshot của HTML.

Khi tích hợp, cần mở demo bằng trình duyệt và thử trên thiết bị mục tiêu, đặc biệt kiểm tra mép đèn khi crossfade, safe area khi đổi tên/font, browser toolbar và kích thước màn hình khác 9:16.
