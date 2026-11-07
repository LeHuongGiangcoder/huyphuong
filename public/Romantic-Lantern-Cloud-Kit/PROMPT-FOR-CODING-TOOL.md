Hãy tích hợp animation bầu trời đèn theo bộ asset này. Xem `romantic-lantern-demo.html`, đọc `ANIMATION-GUIDE.md` và `motion-config.json`. Giữ nét watercolor, vân giấy, ánh vàng ấm và nền tím trầm. Không thay đèn bằng CSS, hình stock hoặc vector.

Dùng `sky-clean.png` làm background đứng yên. Hai PNG mây là layer riêng phía sau. Dùng 3 mẫu PNG đèn thành 10 instance theo vị trí trong source/config. Không dùng `reference-original.png` làm nền vì sẽ bị hình đôi. PNG có khoảng trống alpha, giữ CSS bodyBounds normalization trong source để kích thước thân hiển thị đúng.

Đèn tự bay lên liên tục theo thời gian, không phụ thuộc scroll. Hero tốc độ 0.0055H/giây; các đèn trung 0.0030–0.0046H/giây; xa 0.0016–0.0018H/giây. Giữ tốc độ chính đều, không yoyo và không alternate trục bay. Thêm sway ngang 1–3px, bob dọc nhỏ và góc chao tối đa±0.7°, mỗi đèn có period/phase riêng. Không thay scale hoặc opacity liên tục.

Lặp bằng modulo từ Y=-26%H ra Y=126%H, chỉ khi thân và glow đã ở ngoài khung. Không reset giữa vùng nhìn thấy, không fade đèn giữa trời để che loop. Giữ canvas dọc gần941:1672. Nếu thay sang tỷ lệ ngang phải tính lại overscan theo toàn bộ kích thước thân+glow.

Mây chính tâm(56%W,21%H), rộng65%W, opacity0.38, trôi ngang±12px/26s, dọc±4px/19s. Mây mỏng tâm(70%W,29%H), rộng72%W, opacity0.30, trôi ngang±16px/34s, dọc±5px/23s. Góc xoay mây thêm tối đa±0.15°. Hai lớp khác phase. Không pulse opacity, không morph và không kéo background cùng mây.

Glow đi theo từng đèn, không nhấp nháy. Giữ blur rất nhẹ theo source để không mất texture. Không thêm halo trắng, bóng đen, sao hoặc particles.

Dùng một RAF chung, đợi ảnh decode, pause khi tab ẩn/offscreen, tiếp tục từ thời gian cũ. Resize không reset cảnh. Reduced motion hiển thị tĩnh và tắt RAF. Cleanup qua destroy khi unmount. Không vừa auto-init source vừa mount một instance nữa trong framework.

Bỏ toolbar và style vỏ demo khi tích hợp. Nếu thêm nội dung, giữ HTML riêng trên layer z-index3, không để artwork chặn click. Nếu cần xuyên qua các section, dùng một wrapper chung như bộ CrossSection, tránh clip tại ranh giới nội bộ.

Kiểm tra ít nhất10–15giây ở tốc độ thật. Nút “Xem +30s” chỉ là chức năng thử, không dùng để tạo chuyển động trên trang. Chuyển động phải chậm, nhẹ, liên tục, không thấy điểm bật lặp và không làm mất nét watercolor.
