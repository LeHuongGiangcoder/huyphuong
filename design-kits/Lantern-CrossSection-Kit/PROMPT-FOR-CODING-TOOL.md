Hãy sửa chuyển tiếp giữa section Time & Venue và section “MỌI THỨ BẮT ĐẦU TỪ MỘT ĐIỀU ƯỚC” bằng bộ file này. Hiện chỗ nối đang lộ đường ngang và artwork bị cụt. Đọc `ANIMATION-GUIDE.md`, xem `cross-section-demo.html`, rồi tích hợp vào website hiện tại. Giữ nội dung, ngày, địa chỉ và link đang có.

Giải quyết cả 2 nguyên nhân: discontinuity của background và clipping của lantern. Tạo một wrapper chung cho 2 section. Bên trong có một background layer và một lantern overlay absolute dùng chung, overlay nằm ngoài từng section. Hai section có background transparent và overflow visible. Chỉ wrapper ngoài cùng được clip artwork tại mép ngoài, không clip theo đường nối giữa section. Kiểm tra ancestor có overflow hidden/clip, clip-path, mask hoặc contain:paint. Tăng z-index không sửa được ancestor clipping.

Thay background cũ có đèn bằng 2 plate sạch trong assets. Không dùng ảnh reference làm nền và không giữ đèn baked bên dưới PNG động. Nền trên kéo dài qua ranh giới B px. Nền dưới bắt đầu trước ranh giới B px và fade từ alpha 0 lên 1 trong khoảng 2B, với B=clamp(88px,W*0.32,160px). Chỉ mask nền dưới trên nền trên opaque; không fade đồng thời hai lớp xuống nền đen. Dùng CSS mask với -webkit-mask tương ứng như source. Không thêm dải đen để che mối nối.

Dùng 4 PNG near/mid/far-a/far-b và glow SVG. PNG có khoảng trống transparent; source markup đã chuẩn hóa kích thước thân bằng bodyBounds. Giữ normalization, không đặt width 24% trực tiếp lên PNG nguyên canvas. Tham khảo `motion-config.json`.

Vị trí ban đầu, tính từ section dưới: near x73%,y25%, rộng24%W; mid x36%,y33.5%, rộng12%W; far-a x55%,y44%, rộng6%W; far-b x75%,y52%, rộng8%W. Anchor là tâm phần thân nhìn thấy.

Scroll progress bắt đầu khi ranh giới ở 88% viewport và kết thúc ở 20%. Dùng smoothstep và smoothing 140ms như source. Near trôi lên 40%H2 và sang phải14%W; mid lên44%H2 và sang trái13%W. Hai đèn này đi xuyên lên section trên. Far-a lên22%H2, sang phải3.5%W; far-b lên29%H2, sang phải6%W. Không đổi scale hoặc fade theo ranh giới.

Các đèn idle riêng chu kỳ7.2/9.6/12/10.8s, biên độ dọc5/4/2/3px. Góc xoay thêm tối đa±0.55°. Giữ phase khác nhau, không random từng frame. Glow đi cùng đúng đèn. Chữ và toàn background đứng yên. Không pulse ánh sáng hoặc thêm hạt bay.

Tính H1/H2 từ layout thực, không hardcode ranh giới ở100vh. Không scroll lock, không pin, không reset khi scroll ngược. Reduced motion giữ vị trí tĩnh và tắt RAF. Pause khi tab ẩn/offscreen. Cleanup observers/listeners/RAF khi unmount.

Nếu website đã có đèn lớn ở Time & Venue, giữ animation cũ và không thêm bản sao. Demo có đèn đó để minh họa ngữ cảnh; phần này là optional. Mỗi transform chỉ do một component quản lý.

Bỏ toolbar chẩn đoán và style vỏ demo khi tích hợp. Kiểm tra khi lantern đi qua đúng ranh giới, cuộn ngược, viewport320/390px, desktop và nội dung địa chỉ dài. Giữ nguyên texture watercolor, độ nhoè và bảng màu gốc. Không thay hình đèn bằng CSS hoặc ảnh stock.
