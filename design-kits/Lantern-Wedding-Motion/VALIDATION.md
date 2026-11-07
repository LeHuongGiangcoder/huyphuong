# Kiểm tra bản bàn giao

- PNG đèn có alpha thật, bao gồm vùng hoàn toàn trong suốt và vùng thân đèn opaque.
- Kích thước asset, tỷ lệ và đường dẫn file đã được kiểm tra.
- HTML độc lập đã embed đầy đủ hình, glow, CSS và JS; không cần network hoặc font ngoài.
- JavaScript đã qua kiểm tra cú pháp.
- Logic đã được kiểm tra với DOM và Web Animations API mô phỏng: ngưỡng 40%, chạy một lần, reveal, trạng thái cuối, idle, pause/resume, resize và reduced motion.
- Chưa kiểm tra render và chuyển động trực tiếp trên trình duyệt trong môi trường tạo file. Khi tích hợp, mở `lantern-demo.html` để xem và kiểm tra lại với ngày/địa chỉ thật.

Ảnh đèn được tái dựng phần ngoài khung. Trạng thái cuối là bố cục tương đương ảnh tham chiếu, không cam kết trùng từng pixel.
