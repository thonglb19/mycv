# lebathong.cv

Trang CV cá nhân song ngữ Việt/Anh. HTML + CSS + JavaScript thuần, host bằng GitHub Pages.

## Cấu trúc
| File | Vai trò |
|---|---|
| `index.html` | Khung trang (không chứa nội dung) |
| `style.css` | Giao diện, responsive |
| `i18n.js` | **Toàn bộ nội dung Việt/Anh, chỉ cần sửa file này** |
| `main.js` | Hiển thị nội dung, chuyển ngôn ngữ, menu |
| `assets/avatar.jpg` | Ảnh đại diện (chưa có, trang tự hiện chữ "LBT") |
| `assets/cv.pdf` | File CV để tải về (chưa có) |

## Xem thử trên máy
Mở `index.html` bằng trình duyệt, hoặc trong VS Code dùng extension Live Server.

## Sửa nội dung
Mở `i18n.js`, thay các đoạn `[[...]]` bằng thông tin thật. Chỗ nào còn `[[...]]` sẽ hiện nền vàng trên trang.
