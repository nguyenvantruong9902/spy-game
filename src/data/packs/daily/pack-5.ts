import { definePack } from '../define'

// Phone and online life. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
export default definePack('daily-5', [
  [['Gọi điện thoại', 'Making a phone call'], ['Nhắn tin thoại', 'Voice message'], ['Gửi sticker', 'Sending a sticker'], ['Gửi biểu tượng cảm xúc', 'Sending an emoji']],
  [['Tạo nhóm chat', 'Creating a group chat'], ['Rời nhóm chat', 'Leaving a group chat'], ['Tắt thông báo nhóm', 'Muting a group chat'], ['Bị thêm vào nhóm', 'Getting added to a group']],
  [['Thu hồi tin nhắn', 'Unsending a message'], ['Đã xem không trả lời', 'Left on read'], ['Nhắn nhầm người', 'Texting the wrong person'], ['Ghim tin nhắn', 'Pinning a message']],
  [['Đổi ảnh đại diện', 'Changing your profile picture'], ['Đổi tên hiển thị', 'Changing your display name'], ['Đăng trạng thái', 'Posting a status'], ['Đăng story', 'Posting a story']],
  [['Hủy kết bạn', 'Unfriending'], ['Kết bạn', 'Adding a friend'], ['Theo dõi', 'Following someone'], ['Bỏ theo dõi', 'Unfollowing']],
  [['Xem livestream', 'Watching a livestream'], ['Tặng quà livestream', 'Sending a livestream gift'], ['Chốt đơn', 'Placing an order in a livestream']],
  [['Lướt video ngắn', 'Scrolling short videos'], ['Xem review', 'Watching reviews'], ['Xem video nấu ăn', 'Watching cooking videos'], ['Xem đập hộp', 'Watching unboxing videos']],
  [['Chụp màn hình', 'Taking a screenshot'], ['Quay màn hình', 'Screen recording'], ['Chỉnh ảnh', 'Editing photos'], ['Dùng filter làm đẹp', 'Using a beauty filter']],
  [['Cập nhật ứng dụng', 'Updating an app'], ['Xóa ứng dụng', 'Deleting an app'], ['Tải ứng dụng', 'Downloading an app'], ['Khởi động lại máy', 'Restarting the phone']],
  [['Điện thoại đầy bộ nhớ', 'Phone storage full'], ['Điện thoại bị đơ', 'Frozen phone'], ['Vỡ màn hình', 'Cracked screen'], ['Rơi điện thoại xuống nước', 'Dropping your phone in water']],
  [['Kết nối wifi', 'Connecting to Wi-Fi'], ['Xin mật khẩu wifi', 'Asking for the Wi-Fi password'], ['Phát wifi', 'Sharing a hotspot'], ['Hết dung lượng 4G', 'Running out of mobile data']],
  [['Nạp tiền điện thoại', 'Topping up your phone'], ['Đổi sim', 'Changing SIM card'], ['Mua điện thoại mới', 'Buying a new phone']],
  [['Đặt lịch hẹn online', 'Booking an appointment online'], ['Đặt bàn nhà hàng', 'Booking a table'], ['Đặt phòng online', 'Booking a room online'], ['Đặt vé xem phim', 'Booking movie tickets']],
  [['Thanh toán ví điện tử', 'Paying with an e-wallet'], ['Nhận tiền hoàn', 'Getting cashback'], ['Bị trừ tiền nhầm', 'Wrong charge'], ['Chuyển nhầm tài khoản', 'Transferring to the wrong account']],
  [['Nhận tin nhắn lừa đảo', 'Getting a scam message'], ['Cuộc gọi rác', 'Spam call'], ['Bị hack tài khoản', 'Getting your account hacked'], ['Mã OTP', 'OTP code']],
  [['Đặt mật khẩu', 'Setting a password'], ['Mở khóa vân tay', 'Fingerprint unlock'], ['Mở khóa khuôn mặt', 'Face unlock'], ['Xác thực hai bước', 'Two-factor authentication']],
  [['Họp online', 'Online meeting'], ['Học online', 'Online class'], ['Tắt mic', 'Muting your mic'], ['Bật camera', 'Turning on your camera']],
  [['Gửi file', 'Sending a file'], ['Tải tài liệu', 'Downloading documents'], ['In tài liệu', 'Printing documents'], ['Scan tài liệu', 'Scanning documents']],
  [['Tìm kiếm trên mạng', 'Searching online'], ['Hỏi AI', 'Asking an AI chatbot'], ['Xem dự báo thời tiết', 'Checking the weather'], ['Đọc tin tức', 'Reading the news']],
  [['Chơi game online', 'Playing online games'], ['Nạp tiền game', 'Buying in-game items'], ['Leo rank', 'Climbing the ranks'], ['Bị đồng đội phá game', 'Teammate throwing the game']],
  [['Nghe nhạc', 'Listening to music'], ['Nghe podcast', 'Listening to a podcast'], ['Nghe sách nói', 'Listening to an audiobook'], ['Tạo playlist', 'Making a playlist']],
  [['Đánh giá 5 sao', 'Leaving a 5-star review'], ['Viết đánh giá xấu', 'Writing a bad review'], ['Báo cáo bài viết', 'Reporting a post']],
  [['Gắn thẻ bạn bè', 'Tagging friends'], ['Check-in mạng xã hội', 'Checking in on social media'], ['Công khai người yêu', 'Going public with a relationship']],
  [['Bắt trend', 'Joining a trend'], ['Quay video ngắn', 'Filming a short video'], ['Lên xu hướng', 'Going viral'], ['Bị ném đá', 'Getting cyberbullied']],
  [['Đọc bình luận', 'Reading comments'], ['Cãi nhau trên mạng', 'Online argument'], ['Hóng drama', 'Following drama']],
  [['Tìm ổ cắm sạc', 'Looking for a power outlet'], ['Pin yếu', 'Low battery'], ['Bật tiết kiệm pin', 'Battery saver mode']],
  [['Bật chế độ máy bay', 'Airplane mode'], ['Bật chế độ im lặng', 'Silent mode']],
])
