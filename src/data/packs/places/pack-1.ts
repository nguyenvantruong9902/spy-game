import { definePack } from '../define'

// Each inner list is a group of places close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Bệnh viện / Phòng khám nha khoa),
// never just the same topic (Sân bay / Khách sạn) and never the same thing twice (Nhà thuốc / Hiệu thuốc).
export default definePack('places-1', [
  // Health and travel
  [['Bệnh viện', 'Hospital'], ['Phòng khám nha khoa', 'Dental clinic']],
  [['Sân bay', 'Airport'], ['Cảng biển', 'Seaport']],
  [['Bến xe', 'Bus station'], ['Ga tàu điện ngầm', 'Subway station']],
  [['Tàu hỏa', 'Train'], ['Xe buýt', 'Bus']],
  [['Máy bay', 'Airplane'], ['Trực thăng', 'Helicopter']],
  [['Tàu ngầm', 'Submarine'], ['Tàu chiến', 'Warship']],
  [['Du thuyền', 'Cruise ship'], ['Tàu cướp biển', 'Pirate ship']],
  [['Trạm vũ trụ', 'Space station'], ['Phòng thí nghiệm', 'Laboratory']],

  // Learning and culture
  [['Trường học', 'School'], ['Nhà trẻ', 'Kindergarten']],
  [['Phòng thi', 'Exam room'], ['Thư viện', 'Library']],
  [['Ký túc xá', 'Dormitory'], ['Hostel', 'Hostel']],
  [['Bảo tàng', 'Museum'], ['Phòng tranh', 'Art gallery']],

  // Shows and parties
  [['Rạp chiếu phim', 'Movie theater'], ['Nhà hát', 'Theater']],
  [['Phim trường', 'Film studio'], ['Phòng thu âm', 'Recording studio']],
  [['Đài truyền hình', 'TV station'], ['Đài phát thanh', 'Radio station']],
  [['Buổi hòa nhạc', 'Concert'], ['Lễ hội âm nhạc', 'Music festival']],
  [['Đám cưới', 'Wedding'], ['Tiệc sinh nhật', 'Birthday party']],
  [['Rạp xiếc', 'Circus'], ['Công viên giải trí', 'Amusement park']],
  [['Sở thú', 'Zoo'], ['Thủy cung', 'Aquarium']],

  // Shopping and money
  [['Siêu thị', 'Supermarket'], ['Trung tâm thương mại', 'Shopping mall']],
  [['Chợ truyền thống', 'Traditional market'], ['Chợ nổi', 'Floating market']],
  [['Chợ đêm', 'Night market'], ['Phố ẩm thực', 'Food street']],
  [['Ngân hàng', 'Bank'], ['Bưu điện', 'Post office']],

  // Eating and nights out
  [['Nhà hàng', 'Restaurant'], ['Nhà hàng buffet', 'Buffet restaurant']],
  [['Quán cà phê', 'Coffee shop'], ['Tiệm bánh', 'Bakery']],
  [['Quán karaoke', 'Karaoke bar'], ['Quán net', 'Internet cafe']],
  [['Hộp đêm', 'Nightclub'], ['Sòng bạc', 'Casino']],

  // Public buildings
  [['Đồn cảnh sát', 'Police station'], ['Trạm cứu hỏa', 'Fire station']],
  [['Nhà tù', 'Prison'], ['Căn cứ quân sự', 'Military base']],
  [['Tòa án', 'Courthouse'], ['Đại sứ quán', 'Embassy']],
  [['Nhà máy', 'Factory'], ['Công trường', 'Construction site']],
  [['Nhà thờ', 'Church'], ['Chùa', 'Pagoda']],
  [['Nghĩa trang', 'Cemetery'], ['Nhà tang lễ', 'Funeral home']],

  // Free time
  [['Khách sạn', 'Hotel'], ['Khu nghỉ dưỡng', 'Resort']],
  [['Công viên', 'Park'], ['Khu cắm trại', 'Campsite']],
  [['Phòng gym', 'Gym'], ['Lớp học yoga', 'Yoga class']],
  [['Sân vận động', 'Stadium'], ['Đường đua', 'Race track']],
  [['Sân golf', 'Golf course'], ['Hồ câu cá', 'Fishing pond']],
  [['Tiệm cắt tóc', 'Barbershop'], ['Tiệm làm móng', 'Nail salon']],
  [['Phòng tắm', 'Bathroom'], ['Spa', 'Spa']],

  // Nature and landmarks
  [['Bãi biển', 'Beach'], ['Hồ bơi', 'Swimming pool']],
  [['Sa mạc', 'Desert'], ['Rừng nhiệt đới', 'Rainforest']],
  [['Đảo hoang', 'Desert island'], ['Hải đăng', 'Lighthouse']],
  [['Núi lửa', 'Volcano'], ['Hang động', 'Cave']],
  [['Thác nước', 'Waterfall'], ['Đài phun nước', 'Fountain']],
  [['Ruộng lúa', 'Rice field'], ['Nông trại', 'Farm']],
  [['Lâu đài', 'Castle'], ['Cung điện', 'Palace']],

  // Around the house and the street
  [['Tiệm sửa xe', 'Motorbike repair shop'], ['Gara ô tô', 'Auto repair shop']],
  [['Thang máy', 'Elevator'], ['Thang cuốn', 'Escalator']],
  [['Nhà bếp', 'Kitchen'], ['Phòng ăn', 'Dining room']],
])
