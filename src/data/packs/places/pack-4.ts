import { definePack } from '../define'

// Everyday places around the neighbourhood. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
export default definePack('places-4', [
  [['Đầu ngõ', 'Alley entrance'], ['Con hẻm', 'Alley'], ['Ngõ cụt', 'Dead end'], ['Ngã ba', 'T-junction']],
  [['Vỉa hè', 'Sidewalk'], ['Lòng đường', 'Road'], ['Vạch qua đường', 'Crosswalk'], ['Cầu vượt', 'Overpass']],
  [['Trạm xe buýt', 'Bus stop'], ['Bến xe ôm', 'Motorbike taxi stand'], ['Bến taxi', 'Taxi rank'], ['Ga tàu hỏa', 'Train station']],
  [['Bãi gửi xe máy', 'Bike parking'], ['Hầm gửi xe', 'Underground parking'], ['Bãi đỗ ô tô', 'Car park']],
  [['Hàng nước', 'Drink stall'], ['Quán trà đá', 'Iced tea stall'], ['Sạp báo', 'Newsstand']],
  [['Phòng khám tư', 'Private clinic'], ['Trạm y tế phường', 'Ward health station'], ['Phòng khám nhi', "Children's clinic"]],
  [['Ủy ban phường', 'Ward office'], ['Công an phường', 'Ward police post'], ['Bộ phận một cửa', 'Public service counter']],
  [['Cây ATM', 'ATM'], ['Phòng giao dịch ngân hàng', 'Bank branch'], ['Tiệm cầm đồ', 'Pawn shop'], ['Quầy đổi ngoại tệ', 'Currency exchange']],
  [['Tiệm sửa đồ điện', 'Appliance repair shop'], ['Chỗ sửa giày', 'Shoe repair stall'], ['Chỗ đánh chìa khóa', 'Key cutting kiosk'], ['Tiệm sửa quần áo', 'Clothing alteration shop']],
  [['Tiệm gội đầu', 'Hair wash salon'], ['Tiệm làm tóc', 'Hair salon'], ['Tiệm nối mi', 'Eyelash salon'], ['Thẩm mỹ viện', 'Beauty clinic']],
  [['Cửa hàng văn phòng phẩm', 'Stationery store'], ['Cửa hàng đồ gia dụng', 'Home goods store'], ['Cửa hàng mẹ và bé', 'Baby store'], ['Cửa hàng mỹ phẩm', 'Cosmetics store'], ['Cửa hàng thú cưng', 'Pet shop']],
  [['Cửa hàng hoa quả', 'Fruit shop'], ['Hàng thịt', 'Butcher stall'], ['Hàng cá', 'Fish stall'], ['Sạp rau', 'Vegetable stall']],
  [['Quán ốc', 'Snail restaurant'], ['Quán cơm tấm', 'Broken rice eatery'], ['Quán bún bò', 'Beef noodle shop'], ['Quán cháo', 'Porridge shop']],
  [['Quán ăn vặt', 'Snack shop'], ['Xe xôi', 'Sticky rice cart'], ['Gánh hàng rong', "Vendor's shoulder pole"], ['Xe đẩy hoa quả', 'Fruit cart']],
  [['Trường tiểu học', 'Primary school'], ['Trường cấp hai', 'Middle school'], ['Trường cấp ba', 'High school'], ['Lớp học', 'Classroom']],
  [['Sân trường', 'Schoolyard'], ['Phòng giáo viên', "Teachers' room"], ['Phòng y tế trường', "School nurse's office"], ['Nhà xe trường', 'School bike shed']],
  [['Sân chung cư', 'Apartment courtyard'], ['Sảnh chung cư', 'Apartment lobby'], ['Phòng bảo vệ', 'Security booth'], ['Điểm tập kết rác', 'Trash collection point']],
  [['Nhà kho', 'Storeroom'], ['Gầm cầu thang', 'Under the stairs'], ['Phòng thờ', 'Ancestral altar room'], ['Phòng làm việc', 'Home office']],
  [['Phòng ăn', 'Dining room'], ['Phòng trẻ em', "Kids' room"], ['Phòng thay đồ', 'Dressing room']],
  [['Bờ hồ', 'Lakeside'], ['Quảng trường', 'Town square'], ['Phố đi bộ', 'Walking street']],
  [['Sân bóng mini', 'Mini football pitch'], ['Sân pickleball', 'Pickleball court'], ['Sân bóng chuyền', 'Volleyball court'], ['Nhà thi đấu', 'Sports hall']],
  [['Quán board game', 'Board game cafe'], ['Phòng hát karaoke', 'Karaoke room'], ['Rạp chiếu phim mini', 'Mini cinema'], ['Quán game PS', 'Gaming lounge']],
  [['Trung tâm xét nghiệm', 'Medical testing center'], ['Phòng chụp X-quang', 'X-ray room']],
  [['Cổng làng', 'Village gate'], ['Cây đa đầu làng', 'Village banyan tree'], ['Sân phơi lúa', 'Rice drying yard'], ['Ao làng', 'Village pond']],
  [['Chợ quê', 'Countryside market'], ['Chợ phiên', 'Highland weekly market'], ['Chợ cóc', 'Pop-up street market'], ['Chợ tạm', 'Temporary market']],
  [['Đường làng', 'Village road'], ['Bờ ruộng', 'Rice paddy dike'], ['Đê sông', 'River dike'], ['Đường mòn', 'Footpath']],
  [['Bến đò', 'Ferry landing'], ['Cầu tàu', 'Pier'], ['Bến thuyền', 'Boat dock']],
])
