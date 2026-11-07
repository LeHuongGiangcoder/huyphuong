# Animation guide: Đèn bay chậm, mây trôi nhẹ

## 1. Cảm giác cần đạt

Một bầu trời lãng mạn, có chuyển động liên tục nhưng không gây chú ý quá mức. Đèn từ từ bay lên, hơi chao sang hai bên. Mây trôi ngang và nhấp nhô rất nhẹ, theo nhịp khác đèn. Giữ vân giấy, nét watercolor mềm, màu tím trầm và ánh vàng trong ảnh tham chiếu.

Không dùng bounce, yoyo cho đường bay chính, nhấp nháy glow, zoom toàn cảnh, sharpening hoặc blur lớn làm mất texture. Không thêm hạt bay, sao, pháo sáng hoặc smoke.

## 2. Layer

| Thứ tự | Layer | Chuyển động |
|---|---|---|
| Z0 | `sky-clean.png` | Đứng yên |
| Z1 | `cloud-main.png`, `cloud-wisp.png` | Trôi và nhấp nhô chậm, độc lập |
| Z2 | Các đèn xa | Bay lên chậm nhất |
| Z2, sau đèn xa trong DOM | Các đèn trung và gần | Bay lên rõ hơn, vẫn chậm |
| Trong từng sprite | `glow.svg`, sau thân PNG | Đi cùng đúng đèn |
| Z3, nếu website cần | Nội dung HTML | Đứng yên, không gắn vào wrapper của đèn |

Demo chỉ có artwork, không tự thêm tên, ngày hoặc nội dung cưới.

Không sử dụng `reference-original.png` làm nền chạy motion vì ảnh đã có đèn và mây cố định. Nếu giữ ảnh này bên dưới, sẽ thấy hình đôi khi các layer mới di chuyển.

## 3. Bố cục và asset

Canvas tham chiếu là 941 × 1672, gần 9:16. W/H là kích thước thực của canvas animation, không phải toàn trang. Tọa độ X/Y đo theo tâm phần thân đèn nhìn thấy.

| ID | Mẫu | X/W | Y/H | Rộng thân/W | Tốc độ lên/H mỗi giây |
|---|---|---:|---:|---:|---:|
| hero | hero | 51% | 16% | 29% | 0.0055 |
| right-edge | mid | 96% | 27% | 14.5% | 0.0046 |
| left-edge | mid | 3.5% | 41.5% | 12.5% | 0.0042 |
| far-right | far | 85% | 51% | 5.5% | 0.0018 |
| far-left | far | 26% | 55% | 4% | 0.0016 |
| mid-center | mid | 60% | 59% | 14.5% | 0.0040 |
| low-left | mid | 14% | 67% | 7% | 0.0032 |
| far-low-right | far | 81% | 72% | 4.5% | 0.0017 |
| low-center | mid | 36% | 75.5% | 6.5% | 0.0030 |
| bottom-right | mid | 69% | 84.5% | 6.5% | 0.0033 |

Hai đèn sát cạnh được phép bị cắt bởi cạnh ngoài canvas giống ảnh gốc. Asset PNG bản thân vẫn là hình đầy đủ.

Ba PNG có khoảng trống alpha quanh thân. `source/markup.html` đã chuẩn hóa chúng bằng bodyBounds trong `motion-config.json`. Giữ lớp chuẩn hóa để width trong bảng là kích thước thân nhìn thấy, không phải kích thước canvas PNG.

Chuẩn hóa mà không sửa pixel PNG:

```text
wrapper aspect ratio = bodyWidth / bodyHeight
image width  = canvasWidth / bodyWidth × 100%
image height = canvasHeight / bodyHeight × 100%
image left   = -bodyLeft / bodyWidth × 100%
image top    = -bodyTop / bodyHeight × 100%
```

Wrapper sprite không tự `overflow: hidden`, để giữ các mép alpha mềm. Bounds dùng alpha > 32 cho đèn và alpha > 8 cho mây, không phải crop cứng pixel.

## 4. Đường bay chính

Bay lên liên tục với vận tốc nền đều, không ease-in/ease-out lặp lại theo từng chặng. Không dùng `alternate` cho trục Y chính vì sẽ khiến đèn đi xuống nửa chu kỳ.

```js
normalizedY = -0.26 + positiveModulo(startY + 0.26 - speed * seconds, 1.52);
y = normalizedY * H + gentleBob;
x = startX * W + gentleSway;
```

Tại H = 693px:

- Hero đi lên khoảng 3.8px/giây, tương đương 114px sau 30 giây.
- Đèn trung đi khoảng 2.1–3.2px/giây.
- Đèn xa đi khoảng 1.1–1.25px/giây.

Đây là chuyển động tự chạy theo thời gian, không cần người dùng cuộn. Không khóa scroll, không pin section và không reset khi scroll đi rồi quay lại.

Giữ kích thước và opacity của từng đèn ổn định theo thời gian. Độ xa gần được thể hiện bằng kích thước, độ sáng, blur nhẹ và vận tốc khác nhau; không cần scale đèn lớn/nhỏ liên tục.

### Lặp không bị bật hình

Điểm wrap là Y = -26% H. Sau khi thân đèn và glow đã ra hoàn toàn phía trên, cùng instance chuyển xuống Y = 126% H rồi tiếp tục bay lên. Cả hai đầu đều nằm ngoài canvas.

Không bật đèn về vị trí ban đầu trong vùng đang nhìn thấy. Không fade biến mất giữa trời để che lỗi loop. Một vòng toàn hành trình có thể dài vài phút ở tốc độ này; độ chậm là chủ ý, không phải delay chờ animation.

Giữ canvas dọc như demo. Nếu đổi sang một canvas ngang hoặc rất thấp, phải tăng overscan theo chiều cao đầy đủ của thân + glow để wrap vẫn nằm ngoài khung. Không dùng nguyên ±26% cho mọi tỷ lệ bất kỳ.

## 5. Chao nhẹ của đèn

Mỗi đèn có chu kỳ và phase riêng, không cùng nhịp:

- Hero: sway ngang ±3px, chu kỳ 10s.
- Đèn trung: sway khoảng ±1.5–2.5px, chu kỳ 11.5–15.5s.
- Đèn xa: sway ±1px, chu kỳ 15–17s.
- Bob dọc có biên độ bằng 0.7 lần sway và chu kỳ chậm hơn; vận tốc bay chính đủ lớn để đèn vẫn luôn đi lên ở kích thước mobile thông thường.
- Góc xoay thêm tối đa ±0.7°, không xoay thêm cả góc nghiêng đã được vẽ trong PNG.
- Dùng hàm sin liên tục. Không random từng frame hoặc đổi hướng đột ngột.

Trong source, wrapper ngoài quản lý vị trí bay và sway; wrapper con chỉ quản lý góc chao. Không để CSS animation khác ghi đè cùng transform.

## 6. Mây trôi bồng bềnh

| Cloud | Vị trí tâm | Rộng/W | Opacity runtime | Trôi ngang | Nhấp nhô dọc |
|---|---|---:|---:|---|---|
| main-cloud | 56% W, 21% H | 65% | 0.38 | ±12px, chu kỳ 26s | ±4px, chu kỳ 19s |
| wisp-cloud | 70% W, 29% H | 72% | 0.30 | ±16px, chu kỳ 34s | ±5px, chu kỳ 23s |

Thêm góc nghiêng tối đa ±0.15°, chu kỳ 31s. Hai cloud có phase khác nhau. Opacity không pulse theo thời gian.

Mây không bay lên theo đèn, không dính vào đèn chính và không lặp bằng cách nhảy từ cạnh phải về cạnh trái. Chuyển động ngang dùng sin nhẹ quanh vị trí trung bình, các đầu mềm tự nhiên. Không kéo giãn hoặc morph silhouette.

PNG mây có alpha ngoài hình; độ mỏng tối ưu trong bố cục được điều khiển thêm bằng opacity runtime ở bảng. Không đặt PNG ở opacity 1 rồi kết luận màu quá sáng. Hai lớp mây đều ở sau các đèn, không phủ xám lên ánh vàng của thân đèn.

Lớp haze cam lớn phía dưới nằm trong background và đứng yên. Không animate cả ảnh nền cùng mây vì sẽ làm artwork trượt theo một tấm phẳng.

## 7. Glow, texture và màu

- Glow mềm, rộng 180% thân, offset -40% cả hai trục, opacity 0.78.
- Đặt glow và thân trong cùng sprite để chúng luôn đi cùng nhau.
- Không thêm halo trắng hoặc đổ bóng đen quanh PNG.
- Blur CSS giữ rất nhẹ: hero 0.3px, đèn trung khoảng 0.4–0.5px, đèn xa 0.6–0.7px.
- Mây blur 0.45px/0.8px. Không tăng nhiều đến mức xoá texture.
- Không thêm filter sharpen, contrast mạnh hoặc màu vàng neon.

## 8. Khởi tạo và vòng đời

Source dùng một requestAnimationFrame chung cho toàn bộ đèn và mây, không cần thư viện ngoài.

- Chờ decode ảnh trước khi chạy.
- Chạy khi artwork ở gần viewport.
- Khi tab ẩn hoặc canvas ra xa viewport, pause vòng lặp và giữ nguyên thời gian cảnh.
- Khi trở lại, tiếp tục từ vị trí cũ, không cộng thời gian ẩn khiến đèn nhảy.
- Resize: đo lại W/H, giữ thời gian; không reset cảnh về đầu.
- `prefers-reduced-motion: reduce`: giữ bố cục tĩnh ở thời điểm 0, không chạy RAF.
- Nếu JavaScript không chạy, CSS vẫn cho thấy một bố cục tĩnh với các PNG rời.

API:

```js
const motion = window.RomanticLanterns.create(root);
motion.pause();
motion.play();
motion.reset();
motion.seek(30); // chỉ dùng để preview hoặc kiểm tra
motion.destroy(); // cleanup khi component unmount
```

Trong React/Vue hoặc ES module, export hàm create và bỏ auto-init cuối file để không khởi tạo hai lần. Cleanup observer, media listener, visibility listener, subscriptions và RAF qua `destroy()`.

## 9. Đưa vào website hiện tại

1. Copy asset vào public/assets hoặc thư mục tương ứng.
2. Dùng markup của `.romantic-scene` trong source. Toolbar chỉ là công cụ preview, bỏ khi tích hợp.
3. Giữ normalization của từng PNG. Đổi đường dẫn theo project.
4. Scope CSS vào component. `body`, `.romantic-demo`, `.romantic-tools` là style vỏ demo, không áp lên website thật.
5. Thay background cũ có đèn bằng `sky-clean.png`.
6. Nếu thêm nội dung cưới vào cảnh, để nó ở layer HTML riêng z-index 3, bỏ `role="img"` của wrapper demo và dùng semantics phù hợp. Không cho overlay trang trí chặn click.
7. Nếu cảnh này phải tràn sang section kế tiếp, đặt layer đèn/mây vào wrapper chung như bộ CrossSection trước. Không để section nội bộ có overflow clip; chỉ clip tại mép ngoài cả artwork.

Demo offline là snapshot đã embed. Khi phát triển, sửa các file source và dùng asset rời để trình duyệt cache hình, không đưa bản HTML base64 vào production. `motion-config.json` là tài liệu; source không fetch file này để vẫn chạy từ file local. Khi thay thông số, đồng bộ config và các hằng trong source.

## 10. Tiêu chí kiểm tra

- Sau 10–15 giây nhìn thấy đèn đi lên nhẹ, không cảm giác đứng yên hoặc chạy nhanh.
- Đèn không bao giờ quay xuống như thang máy.
- Các đèn không cùng phase, khoảng cách và vận tốc giữ chiều sâu.
- Loop xảy ra ngoài khung; kiểm tra cả quầng sáng, không chỉ thân PNG.
- Mây có chuyển động riêng khi nhìn cạnh đèn, không đi cùng nguyên một tấm ảnh.
- Không có hình đôi, nền đen hình chữ nhật, checkerboard hoặc halo trắng.
- Texture watercolor vẫn còn ở thân đèn và mây.
- Kiểm tra mobile 320px/390px, desktop, reduced motion, đổi tab và resize.

Giới hạn: asset được tái minh hoạ từ ảnh để tách layer; bố cục là bản dựng tương đương, không trùng từng pixel. Chưa có source website thật trong yêu cầu, nên kit không tự thay đổi trang đang chạy.
