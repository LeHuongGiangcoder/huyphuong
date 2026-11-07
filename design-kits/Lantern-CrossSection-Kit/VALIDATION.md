# Validation

- Các PNG đèn đã được kiểm tra alpha thật, khoảng trong suốt và body bounds.
- Nền sạch là file riêng, không sử dụng background có đèn để chạy animation.
- Đường dẫn asset rời và dữ liệu nhúng trong HTML độc lập được kiểm tra bằng script.
- JavaScript được kiểm tra cú pháp; công thức vị trí được kiểm tra ở đầu/cuối tiến trình, gồm tình huống hai section khác chiều cao.
- Bản ZIP được kiểm tra integrity.
- Chưa kiểm tra render trực tiếp trên trình duyệt hoặc trên source website thật. Khi tích hợp cần xem lại độ hòa nền, đường bay sau khi có nội dung thật, và clipping của ancestor trong DOM thực tế.

Asset là bản minh hoạ lại dựa trên ảnh tham chiếu, không phải extraction giống từng pixel. Bokeh xa và mây vẫn ở nền, chỉ bốn thân đèn đã được tách thành layer động.
