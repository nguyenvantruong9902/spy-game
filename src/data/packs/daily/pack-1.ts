import { definePack } from '../define'

// Everyday routine, morning to night. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every word in a group must be a good spy pair with every other word in it: the same kind
// of thing with one clear difference (Đi làm / Đi học), never just the same topic
// (Đi làm / Đổ xăng) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('daily-1', [
  // Morning
  [['Thức dậy', 'Waking up'], ['Ngủ nướng', 'Sleeping in']],
  [['Tắt báo thức', 'Snoozing the alarm'], ['Đặt báo thức', 'Setting an alarm']],
  [['Ngáp', 'Yawning'], ['Ngủ gật', 'Dozing off']],
  [['Đánh răng', 'Brushing teeth'], ['Súc miệng', 'Rinsing your mouth'], ['Dùng chỉ nha khoa', 'Flossing']],
  [['Rửa mặt', 'Washing your face'], ['Dưỡng da', 'Doing your skincare']],
  [['Tắm', 'Taking a shower'], ['Tắm bồn', 'Taking a bath']],
  [['Gội đầu', 'Washing your hair'], ['Sấy tóc', 'Blow-drying hair'], ['Chải tóc', 'Combing hair']],
  [['Thắt cà vạt', 'Tying a tie'], ['Buộc dây giày', 'Tying shoelaces']],
  [['Tập thể dục buổi sáng', 'Morning exercise'], ['Tập gym', 'Working out'], ['Tập yoga', 'Doing yoga']],

  // Eating
  [['Ăn sáng', 'Having breakfast'], ['Ăn trưa', 'Having lunch'], ['Ăn tối', 'Having dinner']],
  [['Uống cà phê sáng', 'Morning coffee'], ['Uống trà', 'Drinking tea']],
  [['Đặt đồ ăn', 'Ordering food delivery'], ['Mua đồ ăn sáng', 'Buying breakfast']],
  [['Ăn cơm văn phòng', 'Office lunch'], ['Mang cơm đi làm', 'Bringing lunch from home']],

  // Getting around
  [['Đi làm', 'Going to work'], ['Đi học', 'Going to school']],
  [['Đổ xăng', 'Filling up gas'], ['Sạc xe điện', 'Charging an e-bike']],
  [['Gửi xe', 'Parking the bike'], ['Đỗ xe ô tô', 'Parking the car']],
  [['Kẹt xe', 'Traffic jam'], ['Sửa đường', 'Road works']],
  [['Đặt xe công nghệ', 'Booking a ride'], ['Đi xe buýt', 'Taking the bus']],
  [['Chạy xe máy', 'Riding a motorbike'], ['Đi xe đạp', 'Riding a bicycle']],
  [['Đi bộ buổi tối', 'Evening walk'], ['Dắt chó đi dạo', 'Walking the dog']],

  // Work and school
  [['Chấm công', 'Clocking in'], ['Điểm danh', 'Taking attendance']],
  [['Đi họp', 'Attending a meeting'], ['Thuyết trình', 'Giving a presentation']],
  [['Trả lời email', 'Answering emails'], ['Viết báo cáo', 'Writing a report']],
  [['Làm thêm giờ', 'Working overtime'], ['Thức khuya', 'Staying up late']],
  [['Làm bài tập', 'Doing homework'], ['Ôn thi', 'Studying for exams']],
  [['Chép bài', 'Copying notes'], ['Chép phạt', 'Writing lines as punishment']],
  [['Đi học thêm', 'Extra classes'], ['Kèm con học', 'Helping kids with homework']],
  [['Đưa con đi học', 'School drop-off'], ['Đón con', 'School pickup']],
  [['Ngủ trưa', 'Taking a nap'], ['Nghỉ giải lao', 'Taking a break']],

  // Phone and free time
  [['Lướt mạng xã hội', 'Browsing social media'], ['Xem tivi', 'Watching TV']],
  [['Gọi video', 'Video calling'], ['Nhắn tin', 'Texting']],
  [['Ngồi buôn chuyện', 'Chatting'], ['Tâm sự', 'Having a heart-to-heart']],

  // Shopping and money
  [['Đi chợ', 'Going to the market'], ['Đi siêu thị', 'Grocery shopping']],
  [['Trả giá', 'Bargaining'], ['Xin tặng kèm', 'Asking for a freebie']],
  [['Mua sắm online', 'Online shopping'], ['Đi mua sắm', 'Going shopping']],
  [['Rút tiền', 'Withdrawing cash'], ['Chuyển khoản', 'Bank transfer'], ['Quét mã QR', 'Scanning a QR code']],

  // Housework
  [['Nấu cơm', 'Cooking rice'], ['Nấu cháo', 'Making rice porridge']],
  [['Nhặt rau', 'Trimming vegetables'], ['Rửa rau', 'Washing vegetables']],
  [['Rửa bát', 'Washing dishes'], ['Dọn mâm', 'Clearing the table']],
  [['Lau bàn', 'Wiping the table'], ['Lau cửa kính', 'Cleaning windows']],
  [['Đổ rác', 'Taking out the trash'], ['Phân loại rác', 'Sorting trash']],
  [['Quét nhà', 'Sweeping the floor'], ['Lau nhà', 'Mopping the floor'], ['Hút bụi', 'Vacuuming']],
  [['Giặt quần áo', 'Doing laundry'], ['Phơi quần áo', 'Hanging clothes to dry'], ['Gấp quần áo', 'Folding clothes'], ['Là quần áo', 'Ironing clothes']],
  [['Dọn giường', 'Making the bed'], ['Thay ga giường', 'Changing the sheets']],
  [['Cho chó ăn', 'Feeding the dog'], ['Tắm cho mèo', 'Bathing the cat']],

  // Night
  [['Đi ngủ', 'Going to bed'], ['Mất ngủ', 'Insomnia']],
])
