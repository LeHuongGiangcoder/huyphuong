# Validation

- Đã kiểm tra alpha PNG của 3 mẫu đèn và 2 lớp mây, cùng body bounds dùng để chuẩn hóa hiển thị.
- Đã kiểm tra đường dẫn asset rời, dữ liệu nhúng trong HTML độc lập và ZIP integrity.
- JavaScript được kiểm tra cú pháp, thông số so với config, chuyển động bay lên, chu kỳ mây và điểm wrap ngoài khung ở canvas dọc tham chiếu.
- Chưa xác minh render/chuyển động trực tiếp trên trình duyệt trong môi trường tạo file. Cần mở demo và xem ở kích thước màn hình thực khi tích hợp.
- Chưa có source website thật, nên đây là asset kit và implementation tham khảo.

Đèn/mây được minh hoạ lại từ ảnh gốc; các phần trước đó bị crop ở cạnh đã được tái dựng. Ba mẫu đèn được tái sử dụng cho mười vị trí, không phải mười PNG riêng biệt. Phần haze lớn và bokeh nền vẫn đứng yên.
