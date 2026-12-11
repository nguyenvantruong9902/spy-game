import { definePack } from '../define'

// Everyday places around the neighbourhood. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Bến xe ôm / Bến taxi),
// never just the same topic (Vỉa hè / Quán ốc) and never the same thing twice (Con hẻm / Con ngõ).
export default definePack('places-4', [
  // Streets and getting around
  [['Con hẻm', 'Alley'], ['Ngõ cụt', 'Dead end']],
  [['Đầu ngõ', 'Alley entrance'], ['Ngã ba', 'T-junction']],
  [['Vỉa hè', 'Sidewalk'], ['Lòng đường', 'Road']],
  [['Vạch qua đường', 'Crosswalk'], ['Cầu vượt', 'Overpass']],
  [['Trạm xe buýt', 'Bus stop'], ['Ga tàu hỏa', 'Train station']],
  [['Bến xe ôm', 'Motorbike taxi stand'], ['Bến taxi', 'Taxi rank']],
  [['Bãi gửi xe máy', 'Bike parking'], ['Bãi đỗ ô tô', 'Car park']],
  [['Hầm gửi xe', 'Underground parking'], ['Nhà xe trường', 'School bike shed']],
  [['Bến đò', 'Ferry landing'], ['Cầu tàu', 'Pier']],

  // Stalls and street food
  [['Hàng nước', 'Drink stall'], ['Sạp báo', 'Newsstand']],
  [['Cửa hàng hoa quả', 'Fruit shop'], ['Sạp rau', 'Vegetable stall']],
  [['Hàng thịt', 'Butcher stall'], ['Hàng cá', 'Fish stall']],
  [['Quán cơm tấm', 'Broken rice eatery'], ['Quán bún bò', 'Beef noodle shop']],
  [['Quán cháo', 'Porridge shop'], ['Xe xôi', 'Sticky rice cart']],
  [['Quán ốc', 'Snail restaurant'], ['Quán ăn vặt', 'Snack shop']],
  [['Gánh hàng rong', "Vendor's shoulder pole"], ['Xe đẩy hoa quả', 'Fruit cart']],

  // Health
  [['Phòng khám tư', 'Private clinic'], ['Thẩm mỹ viện', 'Beauty clinic']],
  [['Trạm y tế phường', 'Ward health station'], ['Phòng y tế trường', "School nurse's office"]],
  [['Phòng khám nhi', "Children's clinic"], ['Phòng khám thú y', 'Vet clinic']],
  [['Trung tâm xét nghiệm', 'Medical testing center'], ['Phòng chụp X-quang', 'X-ray room']],

  // Offices, money and repairs
  [['Ủy ban phường', 'Ward office'], ['Công an phường', 'Ward police post']],
  [['Bộ phận một cửa', 'Public service counter'], ['Phòng giao dịch ngân hàng', 'Bank branch']],
  [['Cây ATM', 'ATM'], ['Quầy đổi ngoại tệ', 'Currency exchange']],
  [['Tiệm cầm đồ', 'Pawn shop'], ['Tiệm vàng', 'Jewelry store']],
  [['Chỗ sửa giày', 'Shoe repair stall'], ['Chỗ đánh chìa khóa', 'Key cutting kiosk']],

  // Beauty and shops
  [['Tiệm gội đầu', 'Hair wash salon'], ['Tiệm làm tóc', 'Hair salon']],
  [['Tiệm nối mi', 'Eyelash salon'], ['Cửa hàng mỹ phẩm', 'Cosmetics store']],
  [['Cửa hàng văn phòng phẩm', 'Stationery store'], ['Cửa hàng đồ gia dụng', 'Home goods store']],
  [['Cửa hàng mẹ và bé', 'Baby store'], ['Cửa hàng thú cưng', 'Pet shop']],

  // School and apartment block
  [['Trường tiểu học', 'Primary school'], ['Trường cấp hai', 'Middle school']],
  [['Trường cấp ba', 'High school'], ['Trường đại học', 'University']],
  [['Lớp học', 'Classroom'], ['Phòng giáo viên', "Teachers' room"]],
  [['Sân trường', 'Schoolyard'], ['Sân chung cư', 'Apartment courtyard']],
  [['Sảnh chung cư', 'Apartment lobby'], ['Phòng bảo vệ', 'Security booth']],
  [['Điểm tập kết rác', 'Trash collection point'], ['Bãi rác', 'Landfill']],

  // At home
  [['Nhà kho', 'Storeroom'], ['Gầm cầu thang', 'Under the stairs']],
  [['Phòng ngủ', 'Bedroom'], ['Phòng trẻ em', "Kids' room"]],
  [['Phòng thờ', 'Ancestral altar room'], ['Phòng làm việc', 'Home office']],

  // Out and about
  [['Bờ hồ', 'Lakeside'], ['Bờ sông', 'Riverbank']],
  [['Quảng trường', 'Town square'], ['Phố đi bộ', 'Walking street']],
  [['Sân bóng mini', 'Mini football pitch'], ['Nhà thi đấu', 'Sports hall']],
  [['Sân pickleball', 'Pickleball court'], ['Sân bóng chuyền', 'Volleyball court']],
  [['Quán board game', 'Board game cafe'], ['Quán game PS', 'Gaming lounge']],
  [['Phòng hát karaoke', 'Karaoke room'], ['Rạp chiếu phim mini', 'Mini cinema']],

  // Village
  [['Cổng làng', 'Village gate'], ['Cây đa đầu làng', 'Village banyan tree']],
  [['Ao làng', 'Village pond'], ['Giếng làng', 'Village well']],
  [['Chợ quê', 'Countryside market'], ['Chợ phiên', 'Highland weekly market']],
  [['Chợ cóc', 'Pop-up street market'], ['Chợ tạm', 'Temporary market']],
  [['Đường làng', 'Village road'], ['Đường mòn', 'Footpath']],
  [['Bờ ruộng', 'Rice paddy dike'], ['Đê sông', 'River dike']],
])
