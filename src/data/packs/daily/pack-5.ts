import { definePack } from '../define'

// Phone and online life. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Đi làm / Đi học),
// never just the same topic (Đi làm / Đổ xăng) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('daily-5', [
  // Calls and messages
  [['Gọi điện thoại', 'Making a phone call'], ['Nhắn tin thoại', 'Voice message']],
  [['Gửi sticker', 'Sending a sticker'], ['Gửi biểu tượng cảm xúc', 'Sending an emoji']],
  [['Tạo nhóm chat', 'Creating a group chat'], ['Bị thêm vào nhóm', 'Getting added to a group']],
  [['Rời nhóm chat', 'Leaving a group chat'], ['Tắt thông báo nhóm', 'Muting a group chat']],
  [['Thu hồi tin nhắn', 'Unsending a message'], ['Ghim tin nhắn', 'Pinning a message']],
  [['Nhắn nhầm người', 'Texting the wrong person'], ['Chuyển nhầm tài khoản', 'Transferring to the wrong account']],
  [['Đã xem không trả lời', 'Left on read'], ['Từ chối cuộc gọi', 'Declining a call']],

  // Social media
  [['Đổi ảnh đại diện', 'Changing your profile picture'], ['Đổi tên hiển thị', 'Changing your display name']],
  [['Đăng trạng thái', 'Posting a status'], ['Đăng story', 'Posting a story']],
  [['Kết bạn', 'Adding a friend'], ['Theo dõi', 'Following someone']],
  [['Hủy kết bạn', 'Unfriending'], ['Bỏ theo dõi', 'Unfollowing']],
  [['Gắn thẻ bạn bè', 'Tagging friends'], ['Check-in mạng xã hội', 'Checking in on social media']],
  [['Lên xu hướng', 'Going viral'], ['Bắt trend', 'Joining a trend']],
  [['Cãi nhau trên mạng', 'Online argument'], ['Bị ném đá', 'Getting cyberbullied']],
  [['Hóng drama', 'Following drama'], ['Đọc bình luận', 'Reading comments']],
  [['Đánh giá 5 sao', 'Leaving a 5-star review'], ['Viết đánh giá xấu', 'Writing a bad review']],

  // Videos, photos and music
  [['Lướt video ngắn', 'Scrolling short videos'], ['Quay video ngắn', 'Filming a short video']],
  [['Xem livestream', 'Watching a livestream'], ['Tặng quà livestream', 'Sending a livestream gift']],
  [['Xem review', 'Watching reviews'], ['Xem đập hộp', 'Watching unboxing videos']],
  [['Chụp màn hình', 'Taking a screenshot'], ['Quay màn hình', 'Screen recording']],
  [['Chỉnh ảnh', 'Editing photos'], ['Dùng filter làm đẹp', 'Using a beauty filter']],
  [['Nghe podcast', 'Listening to a podcast'], ['Nghe sách nói', 'Listening to an audiobook']],
  [['Nghe nhạc', 'Listening to music'], ['Tạo playlist', 'Making a playlist']],

  // Games
  [['Chơi game online', 'Playing online games'], ['Leo rank', 'Climbing the ranks']],
  [['Bị đồng đội phá game', 'Teammate throwing the game'], ['Game bị lag', 'Game lagging']],
  [['Nạp tiền game', 'Buying in-game items'], ['Nạp tiền điện thoại', 'Topping up your phone']],

  // The phone itself
  [['Tải ứng dụng', 'Downloading an app'], ['Xóa ứng dụng', 'Deleting an app']],
  [['Cập nhật ứng dụng', 'Updating an app'], ['Khởi động lại máy', 'Restarting the phone']],
  [['Điện thoại đầy bộ nhớ', 'Phone storage full'], ['Điện thoại bị đơ', 'Frozen phone']],
  [['Vỡ màn hình', 'Cracked screen'], ['Rơi điện thoại xuống nước', 'Dropping your phone in water']],
  [['Đổi sim', 'Changing SIM card'], ['Mua điện thoại mới', 'Buying a new phone']],
  [['Bật tiết kiệm pin', 'Battery saver mode'], ['Bật chế độ tối', 'Dark mode']],
  [['Bật chế độ máy bay', 'Airplane mode'], ['Bật chế độ im lặng', 'Silent mode']],
  [['Mở khóa vân tay', 'Fingerprint unlock'], ['Mở khóa khuôn mặt', 'Face unlock']],

  // Wi-Fi and battery
  [['Kết nối wifi', 'Connecting to Wi-Fi'], ['Phát wifi', 'Sharing a hotspot']],
  [['Xin mật khẩu wifi', 'Asking for the Wi-Fi password'], ['Tìm ổ cắm sạc', 'Looking for a power outlet']],
  [['Hết dung lượng 4G', 'Running out of mobile data'], ['Pin yếu', 'Low battery']],

  // Booking and paying
  [['Đặt vé xem phim', 'Booking movie tickets'], ['Đặt bàn nhà hàng', 'Booking a table']],
  [['Đặt lịch hẹn online', 'Booking an appointment online'], ['Đặt phòng online', 'Booking a room online']],
  [['Chốt đơn', 'Placing an order in a livestream'], ['Hủy đơn hàng', 'Canceling an order']],
  [['Nhận tiền hoàn', 'Getting cashback'], ['Bị trừ tiền nhầm', 'Wrong charge']],

  // Safety
  [['Nhận tin nhắn lừa đảo', 'Getting a scam message'], ['Cuộc gọi rác', 'Spam call']],
  [['Bị hack tài khoản', 'Getting your account hacked'], ['Bị khóa tài khoản', 'Getting locked out of your account']],
  [['Đặt mật khẩu', 'Setting a password'], ['Xác thực hai bước', 'Two-factor authentication']],

  // Work, study and search
  [['Họp online', 'Online meeting'], ['Học online', 'Online class']],
  [['Tắt mic', 'Muting your mic'], ['Bật camera', 'Turning on your camera']],
  [['Gửi file', 'Sending a file'], ['Tải tài liệu', 'Downloading documents']],
  [['In tài liệu', 'Printing documents'], ['Scan tài liệu', 'Scanning documents']],
  [['Tìm kiếm trên mạng', 'Searching online'], ['Hỏi AI', 'Asking an AI chatbot']],
  [['Xem dự báo thời tiết', 'Checking the weather'], ['Đọc tin tức', 'Reading the news']],
])
