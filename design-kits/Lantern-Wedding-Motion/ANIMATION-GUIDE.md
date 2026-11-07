# Animation guide: Lantern nhường chỗ cho wedding details

## Ý đồ chuyển động

Đèn xuất hiện đầy đủ ở giữa section. Đèn trôi chậm sang trái và hơi lên trên theo một đường cong thoải. Khi khoảng giữa mở ra, thông tin ngày và địa điểm cưới hiện lần lượt. Cuối chuyển động, đèn nằm ngoài cạnh trái một phần, tương tự ảnh tham chiếu, rồi tiếp tục lơ lửng nhẹ. Nội dung đứng yên để đọc.

Giữ nền tím trầm, ánh vàng ấm và vân giấy watercolor. Không làm hình nét căng, không thêm viền, ngôi sao, đốm sáng hay hạt bay.

## 1. Layer và thứ tự

| Z-order | Layer | Ghi chú |
|---|---|---|
| 0 | `background-clean.png` | Đứng yên, phủ hết section |
| 1a | `lantern-glow.svg` | Nằm trong cùng wrapper với đèn, ở phía sau thân đèn |
| 1b | `lantern-complete.png` | Alpha thật, không nền đen hoặc ô checkerboard |
| 2 | `.content` | Chữ HTML, không raster hoá vào ảnh |

Không sử dụng `reference-final.png` làm background vì ảnh còn chứa đèn. Nếu dùng, sẽ có một đèn đứng yên bên dưới và một đèn chuyển động bên trên.

Nền hiện tại đã bao gồm mây. Giữ chúng đứng yên; không dịch chuyển nguyên nền theo đèn. Không cần tách thêm mây cho chuyển động này.

## 2. Hệ tọa độ, anchor và tỷ lệ

Demo giữ canvas 941 × 1672, gần 9:16. Vị trí tính theo section, không theo viewport hoặc toàn trang. Chỉ section chứa artwork được `overflow: hidden`.

**Anchor trong bộ code là tâm toàn bộ canvas PNG của đèn.** Các số dưới đây đã thay cho cách đo tâm miệng đèn ở brief trước. Không trộn hai hệ anchor.

| Thuộc tính | Đầu | Cuối |
|---|---:|---:|
| Tâm canvas đèn X | 50% W | -14% W |
| Tâm canvas đèn Y | 45% H | 12% H |
| Chiều rộng đèn | 88% W | 88% W |
| Tỷ lệ hình đèn | 1086:1448 | Giữ nguyên |
| Góc xoay | 0° | 0° |

Tọa độ âm ở trạng thái cuối là có chủ ý, để phần lớn đèn nằm ngoài cạnh trái và phần thân phía trên nằm ngoài cạnh trên. Không clamp X về 0.

Đèn không thu nhỏ trong quá trình di chuyển. Wrapper ngoài giữ vị trí tâm. Wrapper tiếp theo dịch `translate(-50%, -50%)`. Wrapper trong cùng dành riêng cho chuyển động lơ lửng.

## 3. Timeline

| Mốc | Hành vi |
|---|---|
| 0 ms | Đèn ở giữa, chữ opacity 0 |
| 0–2800 ms | Đèn trôi theo đường cong sang trái, hơi lên trên |
| 1600–2400 ms | Dòng dẫn xuất hiện |
| 1750–2550 ms | Ngày cưới xuất hiện |
| 1875–2675 ms | Giờ đón khách xuất hiện |
| 2000–2800 ms | Tên địa điểm xuất hiện |
| 2125–2925 ms | Địa chỉ xuất hiện |
| Sau 2925 ms | Chữ đứng yên, đèn bắt đầu lơ lửng liên tục |

Đường bay là quadratic Bezier:

- P0 = (0.50 W, 0.45 H)
- P1 = (0.18 W, 0.24 H)
- P2 = (-0.14 W, 0.12 H)
- Easing toàn đường: `cubic-bezier(0.37, 0, 0.22, 1)`.
- Góc xoay trên đường: `-1.6 × sin(πt)` độ, trong đó t là tiến trình đường bay sau easing. Hai đầu trở về 0°.

Code lấy mẫu 41 điểm đường cong và chạy Web Animations API. Không cần GSAP. Nếu tool chuyển sang GSAP hoặc Motion, giữ đường đi và timing tương đương.

Không bounce, overshoot hoặc rung khi dừng. Không kéo đèn lên cao thêm sau khi đã tới điểm cuối.

## 4. Reveal nội dung

Mỗi dòng chuyển từ opacity 0 sang 1, dịch từ Y +14 px về 0 trong 800 ms, `ease-out`. Không dùng typewriter, xoay chữ, zoom hoặc blur.

Vị trí khối nội dung:

- Tâm X = 55% W, tâm Y = 54% H.
- Chiều rộng tối đa = 78% W, text-align center.
- Màu chữ kem `#f0e3cc`, không đổ bóng đen.
- Giữ ngày và địa điểm là cấp thông tin chính; giờ và địa chỉ nhỏ hơn.
- Có thể thay font theo bộ nhận diện của website. Demo dùng font hệ thống để chạy offline.

Nội dung HTML có 5 phần: dòng dẫn, ngày, giờ, tên địa điểm, địa chỉ. Không tự tạo ngày hoặc địa chỉ thật. Khi địa chỉ dài, cho phép xuống dòng và kiểm tra lại vị trí khối chữ, đặc biệt ở màn hình 320 px.

## 5. Glow và chuyển động nền

Quầng sáng SVG là gradient có alpha, không phải hình minh hoạ thay cho PNG đèn. Đặt nó phía sau đèn với width/height 170% kích thước wrapper đèn; left/top -35%; opacity 0.85. Glow di chuyển cùng đèn, không để một quầng sáng cố định ở giữa.

Không cộng thêm nhiều drop-shadow vàng. Thân PNG đã có màu sáng. Tránh làm cháy sáng texture giấy.

Trong demo, `blur(.35px)` nhẹ trên PNG giúp mép đèn hòa với nền. Không dùng sharpen hoặc blur đủ lớn để xoá vân giấy.

Sau reveal:

- Lên xuống 0 → -5 px → 0.
- Góc xoay 0 → -0.45° → 0.
- Chu kỳ 7200 ms, ease-in-out, lặp vô hạn.
- Glow đi theo cùng wrapper; không tự pulse.
- Chỉ đèn lơ lửng, chữ và toàn bộ section đứng yên.

## 6. Trigger và khả năng truy cập

- Đợi ảnh decode trước khi chạy.
- `IntersectionObserver` threshold 0.4, chạy tự động một lần khi section vào vùng nhìn.
- Cuộn ngược không phát lại. Không pin, không khóa scroll và không gắn tiến trình animation với từng pixel scroll.
- Hai nút trong demo chỉ để kiểm tra; bỏ chúng khi tích hợp website.
- Khi `prefers-reduced-motion: reduce`, hiển thị ngay trạng thái cuối, tắt lơ lửng.
- Khi tab ẩn, tạm dừng animation; khi trở lại, tiếp tục.
- Khi resize trong lúc chạy, ổn định về trạng thái cuối, không phát lại tự động.
- Artwork là trang trí (`alt=""`, wrapper `aria-hidden="true"`), chữ là HTML thật.
- Không áp `aria-hidden` lên nội dung cưới. Không cần live-region cho chữ xuất hiện.
- Nếu JavaScript không chạy, CSS mặc định hiển thị bố cục cuối và chữ để người xem vẫn đọc được.

## 7. Tích hợp vào website

1. Copy asset vào thư mục public/assets tương ứng.
2. Lấy markup bên trong section từ `source/index.html`.
3. Scope CSS vào component để tránh tác động body, main, button của website. Bỏ style `body`, `main`, `.tools` của vỏ demo.
4. Đổi các đường dẫn `../assets/` theo project thật.
5. Giữ section gần tỷ lệ 941:1672 trên mobile. Bản desktop có thể đặt canvas này ở giữa hoặc trong cột riêng. Không stretch thành nền ngang 16:9.
6. Dùng code trong `source/animation.js` hoặc chuyển thành component của framework hiện tại.
7. Nếu dùng React/Vue, cleanup IntersectionObserver, ResizeObserver, media-query listener, visibility listener và toàn bộ animation khi component unmount. Demo HTML chạy một lần nên không có lifecycle unmount.
8. Nếu có nhiều section, scope nút và cấu hình theo từng instance; demo chỉ có một instance.

Không đưa file HTML base64 vào production nếu project đã hỗ trợ asset rời. File đó dành cho preview và mở nhanh.

## 8. Tinh chỉnh đúng chỗ

| Muốn đổi | Thông số |
|---|---|
| Đèn sang trái nhiều/ít hơn | `CONFIG.end.x` trong JS |
| Đèn cao/thấp hơn | `CONFIG.end.y` trong JS |
| Đèn to/nhỏ hơn | `.carrier { width: 88%; }` trong CSS |
| Đi chậm/nhanh hơn | `CONFIG.duration`; chỉnh text reveal nếu thay nhiều |
| Nội dung hiện sớm/muộn | `CONFIG.reveal` |
| Nội dung sang phải/trái | `.content { left: 55%; }` |
| Nội dung cao/thấp | `.content { top: 54%; }` |
| Lơ lửng nhiều/ít | `CONFIG.idleAmplitude` |
| Giảm ánh vàng ngoài thân | `.glow { opacity: .85; }` |

`motion-config.json` là tài liệu thông số, demo không fetch file này để vẫn chạy offline. Khi sửa, cập nhật source JS/CSS rồi đồng bộ tài liệu; HTML demo đã embed là snapshot của phiên bản bàn giao.

## 9. Kiểm tra bằng mắt

- Đèn ở giữa lúc đầu, không xuất hiện sẵn một đèn thứ hai ở góc trái.
- Đèn trôi theo đường cong nhẹ, không giật hoặc bật ngược khi dừng.
- Nội dung chỉ hiện khi đèn đã bắt đầu nhường khoảng trống.
- Sau chuyển động, điểm nhìn nằm ở ngày và địa điểm.
- Không có ô đen, checkerboard, viền sắc hoặc seam hình chữ nhật quanh PNG.
- Texture thân đèn vẫn rõ vừa đủ, tổng thể giữ độ nhoè watercolor.
- Cuộn ngược không làm chữ biến mất. Resize và reduced-motion vẫn có đủ nội dung.

## Ghi chú asset

Nền và phần đèn đầy đủ được tạo bằng chỉnh sửa ảnh tham chiếu. Phần đèn nằm ngoài khung gốc phải được minh hoạ bù nên silhouette đầy đủ là tái dựng, không phải extraction nguyên vẹn. Ảnh gốc được giữ trong thư mục để đối chiếu bố cục.
