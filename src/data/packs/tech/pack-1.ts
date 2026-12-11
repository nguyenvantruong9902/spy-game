import { definePack } from '../define'

// Everyday tech: computer and phone parts, computer words, apps and websites.
// Each inner list is a group close in meaning: agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Phần mềm / Phần cứng),
// never just the same topic (Trình duyệt web / Mã QR) and never the same thing twice (Thư mục / Folder).
export default definePack('tech-1', [
  // Inside the computer
  [['Phần mềm', 'Software'], ['Phần cứng', 'Hardware']],
  [['RAM', 'RAM'], ['Chip xử lý', 'Processor']],
  [['Card đồ họa', 'Graphics card'], ['Bo mạch chủ', 'Motherboard']],
  [['Quạt tản nhiệt', 'Cooling fan'], ['Bộ nguồn máy tính', 'Power supply unit']],
  [['Thẻ nhớ', 'Memory card'], ['Lưu trữ đám mây', 'Cloud storage']],
  [['Đĩa CD', 'CD'], ['Đĩa mềm', 'Floppy disk']],

  // Parts of the phone
  [['Màn hình cảm ứng', 'Touchscreen'], ['Màn hình gập', 'Foldable screen']],
  [['Camera trước', 'Front camera'], ['Camera sau', 'Rear camera']],
  [['Cổng sạc', 'Charging port'], ['Jack cắm tai nghe', 'Headphone jack']],
  [['Phím âm lượng', 'Volume button'], ['Nút nguồn', 'Power button']],
  [['Phần trăm pin', 'Battery percentage'], ['Vạch sóng', 'Signal bars']],
  [['Bluetooth', 'Bluetooth'], ['Định vị GPS', 'GPS']],
  [['Bộ phát wifi', 'Wi-Fi router'], ['Cục kích sóng wifi', 'Wi-Fi extender']],

  // On the screen
  [['Màn hình chính', 'Home screen'], ['Màn hình khóa', 'Lock screen']],
  [['Hình nền điện thoại', 'Phone wallpaper'], ['Chủ đề giao diện', 'Phone theme']],
  [['Chuông thông báo', 'Notification sound'], ['Chế độ rung', 'Vibrate mode']],
  [['Quảng cáo bật lên', 'Pop-up ad'], ['Thông báo đẩy', 'Push notification']],
  [['Danh bạ', 'Contacts'], ['Nhật ký cuộc gọi', 'Call log']],
  [['Mã PIN', 'PIN code'], ['Hình vẽ mở khóa', 'Pattern lock']],
  [['Mã OTP', 'One-time password'], ['Captcha', 'CAPTCHA']],
  [['Tên đăng nhập', 'Username'], ['Địa chỉ email', 'Email address']],

  // Computer words
  [['Thư mục', 'Folder'], ['Thùng rác máy tính', 'Recycle bin']],
  [['File nén', 'Zip file'], ['File PDF', 'PDF file']],
  [['Sao chép', 'Copy'], ['Dán', 'Paste']],
  [['Hoàn tác', 'Undo'], ['Làm lại', 'Redo']],
  [['Chữ in đậm', 'Bold text'], ['Chữ in nghiêng', 'Italic text']],
  [['Con trỏ chuột', 'Cursor'], ['Thanh cuộn', 'Scrollbar']],
  [['Phím cách', 'Space bar'], ['Phím Enter', 'Enter key']],
  [['Bàn di chuột', 'Touchpad'], ['Bút cảm ứng', 'Stylus']],
  [['Bảng tính', 'Spreadsheet'], ['Trang trình chiếu', 'Presentation slide']],
  [['Bản dùng thử', 'Free trial'], ['Bản trả phí', 'Paid version']],

  // The web
  [['Trình duyệt web', 'Web browser'], ['Công cụ tìm kiếm', 'Search engine']],
  [['Thanh tìm kiếm', 'Search bar'], ['Thanh địa chỉ', 'Address bar']],
  [['Tab trình duyệt', 'Browser tab'], ['Dấu trang', 'Bookmark']],
  [['Chế độ ẩn danh', 'Incognito mode'], ['Lịch sử duyệt web', 'Browsing history']],
  [['Mã QR', 'QR code'], ['Mã vạch', 'Barcode']],
  [['Đường link', 'Link'], ['Nút bấm trên web', 'Web button']],
  [['Phiên bản máy tính', 'Desktop site'], ['Phiên bản di động', 'Mobile site']],
  [['Hộp thư đến', 'Inbox'], ['Hộp thư rác', 'Spam folder']],
  [['Trang tin tức', 'News website'], ['Diễn đàn online', 'Online forum']],

  // Kinds of apps
  [['Ứng dụng nghe nhạc', 'Music app'], ['Ứng dụng xem phim', 'Movie streaming app']],
  [['Ứng dụng gọi xe', 'Ride-hailing app'], ['Ứng dụng giao đồ ăn', 'Food delivery app']],
  [['Ví điện tử', 'E-wallet'], ['Ứng dụng ngân hàng', 'Banking app']],
  [['Sàn thương mại điện tử', 'Online marketplace'], ['Chợ đồ cũ online', 'Secondhand marketplace']],
  [['Ứng dụng bản đồ', 'Map app'], ['Ứng dụng thời tiết', 'Weather app']],
  [['Ứng dụng chỉnh ảnh', 'Photo editing app'], ['Ứng dụng làm video', 'Video editing app']],
  [['Ứng dụng dịch', 'Translation app'], ['Ứng dụng học ngoại ngữ', 'Language learning app']],
  [['Ứng dụng ghi chú', 'Notes app'], ['Ứng dụng lịch', 'Calendar app']],
  [['Ứng dụng đếm bước chân', 'Step counter app'], ['Ứng dụng theo dõi giấc ngủ', 'Sleep tracker app']],
  [['Ứng dụng hẹn hò', 'Dating app'], ['Ứng dụng tìm việc', 'Job search app']],
])
