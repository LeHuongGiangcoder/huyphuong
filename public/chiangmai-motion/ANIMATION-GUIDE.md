# Chiang Mai · Lantern reveal

Bộ handoff cho hai trạng thái toàn màn hình mobile: intro thắp đèn và hero tên cô dâu chú rể. Canvas thiết kế 1080 × 1920, tỉ lệ 9:16. Đây là một cảnh liên tục đổi trạng thái, không tải lại trang, nên không có nháy đen giữa hai màn hình.

## Mở và sử dụng

1. Mở `demo-standalone.html` bằng trình duyệt để xem ngay, không cần cài thư viện hay chạy server.
2. Bấm **Thắp sáng bầu trời** để chạy toàn bộ motion. Bấm **Xem lại** để trở về đầu.
3. Bật **Vùng đặt tên** để xem khung chữ an toàn. Đây là công cụ kiểm tra, bỏ `.demo-tools` khi tích hợp vào website.
4. Đưa cả thư mục này vào coding tool. Cho tool đọc `CODING-TOOL-PROMPT.md` trước, sau đó dùng bản tách file `index.html`, `motion.css`, `motion.js`, `motion-config.js` và thư mục `assets` làm nguồn.
5. Bản demo cố tình chưa có tên. Điền tên trong `names` ở `motion-config.js` hoặc tự dựng nội dung trong `#couple-names`. Bản standalone đã nhúng cấu hình riêng; nếu sửa bản tách file cần xuất lại standalone.

## Ý đồ chuyển động

Đèn lớn là điểm nhìn chính ở màn mở. Giấy đèn ban đầu chỉ nhận ánh sáng môi trường rất yếu, không có lửa bên trong. Sau khi chạm nút, ánh sáng ấm lan dần trong giấy. Đèn nhích lên khi đã đủ sáng, tiếp tục thu nhỏ và bay ra khỏi mép trên. Trong lúc đó, những nhóm đèn phía xa lần lượt sáng lên thành bầu trời lễ hội. Cảnh mở rộng nhẹ và vùng giữa được dọn thoáng để dành cho tên. Không dùng chớp trắng hoặc một cú zoom đột ngột.

## Timeline, tính từ lúc bấm nút

| Mốc | Hành động | Thông số |
|---|---|---|
| Chờ bấm | Đèn lớn tắt, nền đêm tối; đèn trời và chùa chưa hiện | Đèn rộng 68% viewport; đung đưa ±1,2°, chu kỳ 6,8 giây |
| 0–0,6 giây | Khóa nút, ẩn lời dẫn | Chỉ nhận một click, không khởi động chồng |
| 0,1–1,85 giây | Crossfade giấy tắt sang giấy sáng | Giữ chung khung 600 × 800; glow mềm, không flash |
| 1,2–4,5 giây | Nền, chùa và các cụm đèn hiện dần | Mỗi đèn có delay theo độ cao và jitter cố định; fade 1,5 giây |
| 1,65–5,05 giây | Đèn lớn bay lên và thu nhỏ | Lên 95% chiều cao viewport; scale 1 → 0,45; lệch phải 35 px, xoay 7° |
| 5–6,4 giây | Chuyển sang hero | Cảnh scale 1,025 → 1; đèn quanh vùng chữ dịch nhẹ sang hai bên |
| Từ 6,6 giây | Hero ổn định, intro ẩn hoàn toàn | Tên để trống; đèn tiếp tục trôi chậm, chùa cố định |

Các thời gian là lựa chọn thiết kế có thể chỉnh trong `timeline`. Chuyển động nền có thể chồng nhau để cảnh liền mạch. Hero không phải một ảnh phẳng có chữ dán lên.

## Tệp hình ảnh và thứ tự lớp

| Z | Tệp / lớp | Kích thước | Vai trò |
|---|---|---|---|
| 0 | `assets/sky-watercolor.jpg` | 1080 × 1920 | Nền trời độc lập, không đèn và không chùa |
| 1 | `.horizon-light` | CSS gradient | Ánh ấm ở chân trời, không bắt buộc |
| 2 | Canvas dùng ba sprite đèn sáng | Tọa độ 1080 × 1920 | 200 đèn, chia cụm bất đối xứng, có xa gần |
| 3 | `assets/temple-distant.png` | 2172 × 724, alpha | Chùa ở đáy khung; dùng mask để mép dưới hòa nền |
| 4 | `.night-veil` | CSS overlay | Làm nền tối ở intro; opacity 0,90 → 0 |
| 5 | `assets/lantern-off.png` | 600 × 800, alpha | Giấy đèn lớn chưa thắp sáng |
| 6 | `assets/lantern-on.png` | 600 × 800, alpha | Đèn lớn đã sáng; crossfade cùng pivot |
| 6 | `assets/lantern-lean-left.png` | 600 × 800, alpha | Biến thể đèn nghiêng cho lớp trời |
| 6 | `assets/lantern-lean-right.png` | 600 × 800, alpha | Biến thể đèn thấp, nghiêng nhẹ |
| 7 | `#couple-names` | HTML | Chữ thật, không nằm trong ảnh |

`lantern-source-sheet.png` là tấm gốc bốn mẫu để chỉnh mỹ thuật khi cần, không tải tệp này trong runtime. Các ảnh được tạo bằng công cụ sinh ảnh từ artwork đã chọn; sprite được cắt, chuẩn hóa khung và giữ alpha. Hai trạng thái đèn là hai tranh phối khung tương ứng, không phải mô phỏng vật lý từng sợi giấy. Crossfade là chuyển động chính thức.

## Khoảng trống cho tên

| Biên | Phần trăm khung | Pixel ở 1080 × 1920 |
|---|---|---|
| Trái / phải | 18% / 82% | 194 / 886 |
| Trên / dưới | 35% / 61% | 672 / 1171 |

Trong hero, toàn bộ thân đèn và phần đệm được đẩy ra khỏi vùng này. Chữ nên dùng ivory `#F7EAD2`, không bóng đen. Có thể đặt hai dòng tên, một ký hiệu `&` ở giữa và một dòng ngày nhỏ; demo không tự thêm nội dung giả. Nếu tên dài, mở rộng chiều cao vùng chữ và cập nhật `safeArea` để khớp. Nhớ giữ chùa ở đáy, không kéo lên thành nền sau chữ.

## Cách giữ bầu trời tự nhiên

- Seed cố định để preview và production không tự thay bố cục sau mỗi lần render.
- Khoảng 72% đèn thuộc các cụm khác nhau, phần còn lại rải tự do; không chia đều các ô.
- Đa số đèn nhỏ ở xa, một số đèn vừa và rất ít đèn lớn. Giữ độ sáng, góc nghiêng và tốc độ khác nhau.
- Đèn trôi lên khoảng 1,8–5 pixel thiết kế mỗi giây, lắc ngang nhẹ và không bay đồng loạt cùng nhịp.
- Đèn tái xuất hiện ngoài mép canvas. Vùng chữ có dải chuyển tiếp để đèn không giật ngang khi đi vào vùng cấm.
- Không thêm cây, pháo hoa, sao hoặc đốm bokeh ảnh chụp vào artwork.

## Tích hợp

Demo dùng HTML/CSS/Canvas thuần và requestAnimationFrame, không phụ thuộc CDN. `ChiangMaiMotion.play()` mở cảnh, `replay()` đặt lại, `state` trả trạng thái hiện tại. Khi chuyển sang React, giữ một canvas và một vòng requestAnimationFrame, cleanup frame/observer/listener khi unmount. Dùng `textContent` hoặc render JSX cho tên, không chèn HTML từ dữ liệu người dùng.

Khung demo trên desktop giữ tỉ lệ mobile và có viền tối hai bên. Website thật có thể dùng `height:100svh; max-width:none` cho mobile; đừng co giãn ảnh thành tỉ lệ méo. Với desktop nên giữ bố cục trung tâm hoặc thiết kế riêng một canvas ngang, không kéo ảnh 9:16 thành 16:9.

## Truy cập và hiệu năng

- Nút là button thật, hỗ trợ bàn phím, focus rõ, khóa trong khi chạy. Hero thông báo qua aria-live khi mở xong.
- Chờ sprite tải xong trước khi bật nút. Tệp nền và chùa được khai báo sớm trong HTML.
- Khi `prefers-reduced-motion` bật, bỏ đung đưa và trôi liên tục, rút quá trình mở xuống khoảng 0,83 giây. Trạng thái cuối và khoảng trống tên vẫn giữ nguyên.
- Tạm dừng vòng vẽ khi tab ẩn, tiếp tục từ cùng mốc khi quay lại.
- Canvas giới hạn DPR ở 2. Runtime không dùng tấm sprite gốc. Chỉ chuyển động transform và opacity cho đèn lớn.
- Trước khi phát hành: xem thực tế trên Safari iPhone và Chrome Android của dự án, kiểm tra font tên thật và chiều cao browser toolbar. Kết quả kiểm tra tự động của gói nằm trong `VALIDATION.md`.
