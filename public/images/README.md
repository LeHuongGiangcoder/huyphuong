# public/images

Tên file là cố định — `content/client.ts` trỏ thẳng vào các tên này, nên làm
khách mới chỉ cần ghi đè file, không phải sửa code:

| File | Dùng ở | Tỉ lệ nên dùng |
|---|---|---|
| `intro.jpg` | nền màn mở thiệp | dọc, 3:4 |
| `hero.jpg` | nền trang bìa | dọc, 4:5 |
| `og.jpg` | ảnh hiện khi dán link lên Zalo / Facebook | ngang, đúng 1200 × 630 |
| `love-story.jpg` | nền tiêu đề Love Story — cần khoảng trời tối phía trên | dọc, 3:4 |
| `couple-01…04.jpg` | bốn chương Love Story | dọc, 3:4 |
| `couple-05.jpg` | Thông tin lễ cưới | dọc, 4:5 |
| `couple-06.jpg` | Lời cảm ơn | dọc, 4:5 |
| `thank-you.jpg` | ảnh khép lại trang, dưới lời cảm ơn — nửa trên là trời | dọc, 9:16 |
| `gallery-01…20.jpg` | Album | dọc, 2:3 — cạnh dài 1600px |

Thêm ảnh album thì thêm `gallery-21.jpg`… rồi khai trong `gallery.shots`.
Ảnh ngang mà cắt vào khung dọc sẽ mất người thì khai `shape: "square"`, và
`focus` để chọn phần giữ lại khi cắt.
Ảnh nào cũng được `object-cover` nên tỉ lệ lệch một chút không bị méo, chỉ bị
cắt bớt hai mép.

Ảnh hiện tại là ảnh mẫu — phải thay hết trước khi gửi khách.
