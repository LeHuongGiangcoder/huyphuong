# Animation guide: nối Time & Venue với bầu trời đèn

## Mục tiêu

Khi người xem cuộn từ thông tin ngày/địa điểm sang phần “Mọi thứ bắt đầu từ một điều ước”, bầu trời phải cảm giác liên tục. Đèn phía dưới trôi lên, có thể đi qua ranh giới hai section, không xuất hiện hoặc biến mất theo một đường ngang.

Trong screenshot hiện có một đường đổi nền rõ. Chỉ từ ảnh không xác định được CSS thực tế; cần kiểm tra cả background riêng của hai section và các ancestor có `overflow`, `clip-path`, `mask` hoặc `contain: paint`. Hai vấn đề cần xử lý cùng lúc là **hòa nền** và **bỏ clipping tại ranh giới nội bộ**.

## 1. Cấu trúc bắt buộc

```html
<div class="lantern-pair">
  <div class="shared-background">Hai background sạch, có vùng chồng</div>
  <div class="shared-sky">Tất cả đèn và glow trang trí</div>
  <section class="time-panel">Nội dung ngày và địa điểm</section>
  <section class="wish-panel">Nội dung điều ước</section>
</div>
```

- `lantern-pair`: `position: relative; isolation: isolate; overflow: clip;`.
- `shared-background`: absolute phủ cặp section, z-index 0.
- `shared-sky`: absolute phủ cặp section, z-index 1, `pointer-events: none`, `aria-hidden: true`.
- Nội dung HTML: z-index 3, giữ khả năng click của nút bản đồ/lịch trên website thật.
- Hai section: `background: transparent; overflow: visible;`.
- Chỉ cặp section chung cắt artwork tại mép ngoài. Đường nối giữa chúng không được trở thành mép cắt.

Không đặt overlay đèn bên trong riêng section điều ước. Đặt nó thành sibling của hai section trong wrapper chung.

Nếu ancestor bên trong từng section có mask hoặc `contain: paint`, overlay chung phải nằm bên ngoài ancestor đó. Không giải quyết bằng cách tăng z-index thật lớn; clipping không phụ thuộc vào việc z-index cao bao nhiêu.

## 2. Nền và vùng nối

Dùng `sky-time-venue-clean.png` ở phần trên và `sky-wishes-clean.png` ở phần dưới. Không sử dụng `reference-wishes.png` làm nền vì vẫn có bốn đèn cố định, sẽ gây đèn đôi.

Gọi:

- W = chiều rộng wrapper chung.
- H1 = vị trí bắt đầu thực tế của section thứ hai, đo bằng `lower.offsetTop`.
- H2 = chiều cao thực tế section thứ hai.
- B = `clamp(88px, W × 0.32, 160px)`.

Nền trên kéo dài từ đầu wrapper tới **H1 + B + 1px**. Nền dưới bắt đầu ở **H1 - B**, kết thúc ở cuối wrapper. Vùng chồng dài **2B**.

| Vị trí trong vùng chồng | Alpha nền dưới |
|---|---:|
| H1 - B | 0 |
| H1 - 0.5B | 0.15625 |
| H1 | 0.5 |
| H1 + 0.5B | 0.84375 |
| H1 + B | 1 |

Nền trên luôn opaque ở bên dưới; chỉ nền dưới fade in bằng **alpha mask**. Không fade cả hai cùng lúc trên một nền đen vì sẽ tạo dải tối ở giữa. Không thêm dải đen để che đường nối.

Demo dùng `mask-image` và `-webkit-mask-image` bằng CSS, với các mốc trên. `seam-alpha-mask.svg` là asset tham khảo tương đương cho tool thiết kế; không cần nạp thêm mask SVG vào demo.

Với W = 390px, B = 124.8px, vùng hòa nền khoảng 250px. Có thể chỉnh B trong khoảng phù hợp sau khi ghép với layout thật. Nền cần hòa từ từ, không để thấy đường nằm ngang khi đứng yên.

Không fade hoặc mask đèn theo ranh giới H1. Đèn có layer riêng, không thuộc mask hòa nền.

## 3. Asset và kích thước nhìn thấy

| ID | Đèn | X ban đầu / W | Y ban đầu / H2, tính từ ranh giới | Chiều rộng thân / W | Opacity |
|---|---|---:|---:|---:|---:|
| near | Lớn bên phải | 73% | 25% | 24% | 0.94 |
| mid | Trung bên trái | 36% | 33.5% | 12% | 0.80 |
| far-a | Rất nhỏ ở giữa | 55% | 44% | 6% | 0.58 |
| far-b | Nhỏ bên phải | 75% | 52% | 8% | 0.65 |

Anchor là **tâm phần thân đèn nhìn thấy**, không phải tâm toàn canvas PNG. PNG vẫn giữ khoảng trống trong suốt quanh hình. `source/markup.html` đã chuẩn hóa kích thước và vị trí bằng CSS dựa trên body bounds; không áp width 24% trực tiếp vào PNG nguyên canvas nếu bỏ lớp chuẩn hóa.

Xem `motion-config.json` để lấy `canvas` và `bodyBounds`. Bounds đo vùng alpha > 32 để bỏ các pixel fringe gần trong suốt. Các pixel PNG gốc không bị viết lại, không crop bằng code.

Để chuẩn hóa trong wrapper có tỷ lệ bodyWidth/bodyHeight:

- imageWidth = canvasWidth / bodyWidth × 100%.
- imageHeight = canvasHeight / bodyHeight × 100%.
- imageLeft = -bodyLeft / bodyWidth × 100%.
- imageTop = -bodyTop / bodyHeight × 100%.
- Wrapper và ảnh vẫn `overflow: visible`, không cắt mép watercolor.

Glow được đặt sau thân đèn, 180% kích thước thân, offset -40%, opacity 0.72. Không thêm halo trắng hoặc nhiều lớp drop-shadow vàng. Màu sáng đã nằm trong PNG; glow chỉ giúp hòa ánh sáng ra nền.

## 4. Scroll tiến qua mối nối

Chuyển động này dùng tiến trình scroll liên tục, khác chuyển động vào vị trí một lần của đèn lớn trong bộ Time & Venue trước đó.

Gọi S là tọa độ ranh giới H1 trong viewport, V là chiều cao viewport:

```js
raw = clamp((0.88 * V - S) / (0.68 * V), 0, 1);
target = raw * raw * (3 - 2 * raw);
progress += (target - progress) * (1 - Math.exp(-deltaMs / 140));
```

- Bắt đầu khi ranh giới ở 88% chiều cao viewport.
- Kết thúc khi ranh giới lên tới 20% chiều cao viewport.
- Smoothstep làm mềm hai đầu. Smoothing 140ms làm chuyển động theo scroll mềm vừa đủ, không kéo dài như slow motion.
- Không pin section, không khóa scroll, không tự đổi vị trí cuộn của user.
- Khi cuộn ngược, đèn trôi trở lại liên tục theo cùng đường, không reset hoặc fade về 0.

Các thông số chuyển động:

| ID | X thay đổi / W | Y đi lên / H2 | Vị trí Y cuối so với ranh giới | Chu kỳ idle |
|---|---:|---:|---:|---:|
| near | +14% | 40% | -15% H2 | 7.2s |
| mid | -13% | 44% | -10.5% H2 | 9.6s |
| far-a | +3.5% | 22% | +22% H2 | 12s |
| far-b | +6% | 29% | +23% H2 | 10.8s |

Hai đèn gần có đường đi cắt qua ranh giới; hai đèn xa vẫn ở phần dưới để giữ chiều sâu. Không ép tất cả đèn cùng đi một quãng hoặc cùng tốc độ.

Công thức trong hệ tọa độ wrapper:

```js
x = (startX + deltaX * progress) * W + idleX;
y = H1 + (startY - travelY * progress) * H2 + idleY;
```

Đèn near lùi về phải, đèn mid lùi về trái khi trôi lên để chừa khoảng đọc ở giữa. Không đổi scale theo progress. Độ nghiêng cơ bản đã nằm trong artwork; runtime chỉ thêm dao động ±0.55°.

## 5. Lơ lửng liên tục khi ngừng scroll

Không để bốn đèn đứng cứng khi người dùng dừng tay:

- Near: biên độ Y 5px, X tối đa 2.5px.
- Mid: biên độ Y 4px, X tối đa 2px.
- Far A: biên độ Y 2px, X tối đa 1px.
- Far B: biên độ Y 3px, X tối đa 1.5px.
- Mỗi đèn có chu kỳ và phase riêng. Không cùng nhịp như một hàng đèn treo.
- Dùng sin/cos liên tục. Không random mỗi frame, không nhảy tọa độ.
- Glow đi cùng đúng đèn của nó. Không pulse opacity hoặc chớp ánh sáng.
- Chữ và mây trong background không bị kéo theo idle của đèn.

Đèn chuyển động bằng `transform` trong một requestAnimationFrame dùng chung. Không tạo bốn vòng lặp độc lập nếu không cần.

## 6. Nối với bộ Time & Venue trước

Demo bao gồm đèn lớn của bộ trước ở vị trí cuối để cho thấy toàn bộ bố cục. Nếu website đã có đèn này, **không thêm bản thứ hai**.

Có thể giữ nguyên animation một lần của đèn Time & Venue. Khi đưa nó vào wrapper dùng chung, đổi hệ tọa độ Y theo chiều cao H1 của section đầu; không tính 12% theo tổng chiều cao cả cặp section. Trong demo, đèn đó dùng X = -14% W, Y = 12% chiều cao section đầu, rộng 88% W.

Code `motion.js` không tự animate lại đèn lớn cũ, chỉ cập nhật vị trí cuối cho demo. Khi tích hợp animation bộ trước, bỏ phần cập nhật `oldLantern.style` nếu component cũ đã tự quản lý transform/vị trí. Mỗi transform chỉ có một bên quản lý.

Giữ nguyên ngày, địa điểm, liên kết bản đồ, lịch và nội dung hiện có trên website thật. Placeholder trong demo chỉ để minh họa layout.

## 7. Tích hợp vào framework

1. Tạo wrapper chung bao quanh hai section đang có.
2. Thay background có đèn bằng hai plate sạch. Gỡ background cũ bên trong section, không chỉ phủ thêm ảnh sạch lên trên.
3. Đưa bốn đèn và glow vào `shared-sky` dùng chung.
4. Áp CSS liên quan đến `.lantern-pair`, background, sprite và mask. Style `body`, `.cross-demo`, `.demo-tools` chỉ dành cho demo, bỏ khi tích hợp.
5. Giữ markup chuẩn hóa PNG hoặc tự dùng bodyBounds tương đương.
6. Đổi đường dẫn asset cho phù hợp project.
7. Khởi tạo sau khi component mount: `const motion = window.LanternCrossSection.create(root)`.
8. Cleanup khi unmount: `motion.destroy()`.
9. Nếu chuyển source sang ES module/React/Vue, bỏ đoạn auto-init cuối file và export hàm create. Không vừa auto-init vừa mount một instance thứ hai.
10. Khi nội dung bên trong đổi chiều cao, ResizeObserver tự cập nhật H1/H2. Có thể gọi `motion.refresh()` sau một thay đổi layout bên ngoài mà observer chưa bắt được.

File `motion-config.json` là tài liệu, demo không fetch để vẫn chạy từ file local. Khi sửa vị trí, đồng bộ `SPECS`, markup normalization và cấu hình tương ứng. File HTML độc lập là snapshot đã embed; triển khai production từ source/asset rời.

## 8. Responsive, performance và accessibility

- Hai section không cần cao bằng nhau. Luôn đo H1/H2 thật, không hardcode ranh giới ở 100vh.
- Với mobile, giữ bố cục dọc gần artwork gốc. Với desktop, có thể giữ cả cặp trong cột giữa; không phóng kéo artwork thành hình ngang.
- Nếu user đổi viewport hoặc địa chỉ dài hơn, tính lại mối nối và vị trí đèn. Nội dung dài phải đẩy H1 thật thay vì bị cắt trong chiều cao cố định.
- Code demo dùng aspect-ratio và min-height cho nội dung mẫu. Với nội dung website thật dài, đổi section về height auto/min-height phù hợp; không để chữ tràn vào section kế tiếp.
- requestAnimationFrame chỉ chạy khi cặp section ở gần viewport, tab đang hiển thị và reduced-motion tắt.
- Khi offscreen hoặc tab ẩn, pause; lúc tiếp tục không cộng một bước thời gian khổng lồ làm đèn nhảy.
- `prefers-reduced-motion: reduce`: giữ nền hòa mềm, đặt đèn ở vị trí tĩnh gần bố cục ảnh gốc, tắt chuyển động scroll và idle.
- Chữ là HTML thật, ảnh trang trí alt rỗng. Overlay không chặn thao tác.
- Giữ màu chữ kem và tiêu đề vàng ấm; không thêm bóng đen nặng phía sau chữ.
- Không gắn fade nội dung vào cơ chế clip của đèn. Các nút ngày/địa điểm phải dùng được trong suốt chuyển động.

## 9. Kiểm tra bản tích hợp

- Đứng yên tại mối nối: không thấy dải nền ngang hoặc border 1px.
- Cho đèn near cắt đúng ranh giới: cả thân và glow vẫn hiện đầy đủ.
- Cuộn ngược: đèn quay lại liên tục, không teleport hay đổi asset.
- Dừng scroll: đèn vẫn lơ lửng nhẹ, chữ đứng yên.
- Không có đèn đôi do giữ ảnh background cũ.
- Kiểm tra ancestor `overflow`, clip-path, masks và contain:paint nếu đèn vẫn bị cụt.
- Kiểm tra 320px, 390px, desktop; địa chỉ thật dài; reduced motion; đổi tab.
- Mở diagnostic “Đường nối” trong demo để phân biệt vị trí logic với đường cắt nhìn thấy. Đường diagnostic phải được tắt khi bàn giao website thật.

## Giới hạn bản kit

Các asset đèn được minh hoạ lại để có alpha riêng nên không trùng hoàn toàn từng pixel với `back3.png`. Nền dưới được chỉnh sửa để bỏ thân đèn và halo gần, giữ bokeh xa và mây. Vì chưa có source website thật, kit cung cấp cấu trúc và demo tham khảo; tool tích hợp cần kiểm tra DOM/CSS thực tế của trang.
