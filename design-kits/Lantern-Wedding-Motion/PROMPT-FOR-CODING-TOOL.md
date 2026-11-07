Hãy tích hợp section ngày và địa điểm cưới theo bộ asset và animation demo đính kèm.

Đọc `ANIMATION-GUIDE.md`, `motion-config.json` và xem `lantern-demo.html` trước khi triển khai. Dùng file rời trong `source/` làm tham khảo. Giữ nguyên thiết kế và texture asset, không vẽ đèn lại bằng CSS hoặc thay bằng hình stock.

Tách 3 layer: nền sạch đứng yên, quầng sáng đi cùng đèn, PNG đèn có alpha. Nội dung ngày và địa điểm phải là HTML thật.

Animation: khi 40% section xuất hiện trong viewport, chạy một lần. Đèn bắt đầu ở tâm canvas (50% W, 45% H), rộng 88% W, rồi trôi theo đường cong nhẹ sang trái và lên trên tới (-14% W, 12% H) trong 2.8 giây. Các tọa độ này dùng tâm TOÀN BỘ canvas PNG đèn làm anchor. Không dùng tâm miệng đèn và không clamp tọa độ âm. Giữ nguyên tỷ lệ hình và kích thước đèn trong đường bay, xoay nhẹ tối đa 1.6°, không bounce. Curve control = (18% W, 24% H), easing cubic-bezier(0.37, 0, 0.22, 1).

Nội dung căn giữa tại (55% W, 54% H), rộng tối đa 78% W. Dòng dẫn, ngày, giờ, tên địa điểm và địa chỉ lần lượt fade in kết hợp dịch lên 14 px; delay 1600, 1750, 1875, 2000, 2125 ms, mỗi dòng kéo dài 800 ms. Màu chữ kem, không bóng đen, không typewriter. Thay placeholder bằng dữ liệu cưới được cung cấp, không tự bịa.

Sau reveal, đèn lơ lửng lên xuống 5 px với góc nghiêng tối đa 0.45°, chu kỳ 7.2 giây. Chữ đứng yên. Glow đi cùng đèn và không nhấp nháy. Không chuyển động toàn nền hoặc toàn section.

Không dùng ảnh `reference-final.png` làm nền vì ảnh này còn đèn. Nền thực tế là `assets/background-clean.png`. Phần đèn bị cắt ở ảnh gốc đã được vẽ bù trong `assets/lantern-complete.png`; dùng bố cục demo làm chuẩn triển khai.

Giữ canvas dọc gần 9:16 trên mobile, không stretch hoặc cover crop tùy ý làm sai vị trí. Scope CSS vào component, bỏ vỏ demo và nút preview khi tích hợp. Với framework, cleanup observer/listener/animation khi unmount. Không thêm dependency nếu Web Animations API đang đáp ứng được.

Không khóa scroll, không pin section, không replay khi scroll ngược. Reduced motion hiển thị ngay trạng thái cuối và tắt idle. Resize không tự phát lại. Bảo đảm nội dung vẫn hiện khi JavaScript bị tắt. Kiểm tra màn hình 320 px, 390 px và desktop.
