# Romantic Lantern & Cloud Kit

## Dùng nhanh

1. Giải nén toàn bộ thư mục.
2. Mở `romantic-lantern-demo.html` trong trình duyệt. File chứa sẵn asset và code, chạy offline.
3. Xem ở tốc độ mặc định ít nhất 10–15 giây. Bấm **Xem +30s** để kiểm tra vị trí sau 30 giây; đây là bước nhảy thời gian để xem thử, không phải hiệu ứng trên website thật.
4. Upload cả thư mục vào coding tool và copy nội dung `PROMPT-FOR-CODING-TOOL.md`.

## File bàn giao

| File | Vai trò |
|---|---|
| `assets/sky-clean.png` | Nền watercolor 941 × 1672, đã bỏ thân đèn, halo gần và các cụm mây cần animate |
| `assets/lantern-hero.png` | Đèn lớn, gần, chi tiết watercolor rõ hơn |
| `assets/lantern-mid.png` | Mẫu đèn trung, dùng ở các vị trí gần và trung cảnh |
| `assets/lantern-far.png` | Mẫu đèn xa mềm, nhỏ và ít tương phản |
| `assets/cloud-main.png` | Cụm mây lớn màu ochre/plum sau đèn chính |
| `assets/cloud-wisp.png` | Mây tím nâu mỏng, trải ngang phía sau |
| `assets/glow.svg` | Quầng sáng mềm có alpha; đi theo từng đèn |
| `assets/reference-original.png` | Ảnh gốc để đối chiếu, không dùng làm nền animation |
| `source/` | HTML/CSS/JS và markup dùng asset rời để tích hợp |
| `motion-config.json` | Vị trí của 10 đèn, tốc độ, mây và thông số chuẩn hóa PNG |
| `ANIMATION-GUIDE.md` | Ý đồ chuyển động và hướng dẫn triển khai |
| `PROMPT-FOR-CODING-TOOL.md` | Brief có thể copy trực tiếp |

**Có 3 mẫu đèn PNG, được dùng thành 10 instance theo bố cục ảnh gốc.** Đây không phải 10 PNG khác nhau. Đèn và mây được minh hoạ lại theo ảnh tham chiếu để có layer riêng; không trùng từng pixel với ảnh gốc.

Đèn đi lên liên tục, điểm lặp nằm ngoài khung; mây trôi theo nhịp độc lập. Không có hiệu ứng đèn bay lên rồi quay xuống. Chưa xác minh render trực tiếp trên trình duyệt trong môi trường tạo bộ file; xem `VALIDATION.md`.
