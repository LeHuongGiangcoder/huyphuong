Hãy tích hợp bộ Chiang Mai motion này vào wedding website mobile-first, giữ nguyên chất watercolor và palette aubergine, amber, warm orange, ivory, mauve. Dùng các asset có sẵn, không vẽ lại đèn bằng CSS và không flatten bầu trời thành một ảnh nếu cần motion riêng.

Đọc ANIMATION-GUIDE.md, motion-config.js, motion.js và motion.css. Hai màn là một cảnh liên tục: intro với một đèn lớn chưa sáng, nền trời tối; bấm nút thì thắp đèn từ từ, đèn bay lên, nhiều cụm đèn trời sáng dần, rồi chuyển sang hero. Giữ cụm chùa nhỏ ở xa tại đáy. Tổng quá trình khoảng 6,6 giây. Không bắn flash trắng, không hard cut, không animation đồng loạt.

Hero chừa vùng x 18–82%, y 35–61% để tôi tự điền tên cô dâu chú rể. Không tự bịa tên, ngày cưới hoặc địa điểm. Chữ phải là HTML, có thể chỉnh sau. Chuyển các đèn nằm trong vùng chữ sang hai bên có easing, giữ cảnh nhiều đèn và khoảng cách tự nhiên, không rải thành grid.

Có thể port sang React/Framer Motion/GSAP theo stack của dự án, nhưng giữ nguyên thứ tự, nhịp, alpha của asset, vùng chữ và hành vi reduced-motion. Canvas là cách triển khai tham chiếu. Nếu port sang DOM, tách wrapper bay và wrapper sway để hai transform không ghi đè nhau.

Bỏ .demo-tools khi tích hợp. Sau khi hero mở, cho phép nội dung website tiếp theo cuộn bình thường và cleanup cơ chế khóa scroll của intro nếu dự án có dùng. Đừng tự khóa cuộn vĩnh viễn. Bảo đảm click/keyboard chỉ kích hoạt một lần, asset tải trước khi bật nút, cleanup mọi listener và animation khi component unmount.

Nghiệm thu: intro chưa có lửa, đèn lớn đủ rõ nhưng không sáng vàng; click bật đèn trước khi bay; trời sáng theo từng cụm; hero còn motion nhẹ; chữ không bị đèn bay xuyên qua; không có cây; không méo ảnh; không lỗi console; reduced-motion vẫn tới hero; có thể chỉnh tên và timeline từ một chỗ.
