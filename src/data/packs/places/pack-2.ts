import { definePack } from '../define'

// Each inner list is a group of places close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Vườn rau / Vườn hoa),
// never just the same topic (Phà / Quán phở) and never the same thing twice (Chung cư / Căn hộ).
export default definePack('places-2', [
  // Getting around
  [['Ca nô', 'Speedboat'], ['Thuyền buồm', 'Sailboat']],
  [['Phà', 'Ferry'], ['Thuyền thúng', 'Basket boat']],
  [['Khinh khí cầu', 'Hot air balloon'], ['Cáp treo', 'Cable car']],
  [['Xe cứu thương', 'Ambulance'], ['Xe cứu hỏa', 'Fire truck']],
  [['Xe taxi', 'Taxi'], ['Xe khách giường nằm', 'Sleeper bus']],
  [['Đường cao tốc', 'Highway'], ['Đèo', 'Mountain pass']],
  [['Cây cầu', 'Bridge'], ['Đường hầm', 'Tunnel']],
  [['Ngã tư', 'Intersection'], ['Trạm thu phí', 'Toll booth']],

  // Wild places
  [['Đỉnh núi', 'Mountain peak'], ['Thung lũng', 'Valley']],
  [['Rừng thông', 'Pine forest'], ['Rừng tre', 'Bamboo forest']],
  [['Rừng ngập mặn', 'Mangrove forest'], ['Rạn san hô', 'Coral reef']],
  [['Bắc Cực', 'North Pole'], ['Sông băng', 'Glacier']],
  [['Nhà sàn', 'Stilt house'], ['Lều tuyết', 'Igloo']],

  // Village and farm
  [['Làng quê', 'Village'], ['Làng chài', 'Fishing village']],
  [['Đình làng', 'Communal house'], ['Nhà văn hóa', 'Community center']],
  [['Vườn rau', 'Vegetable garden'], ['Vườn hoa', 'Flower garden']],
  [['Nhà kính', 'Greenhouse'], ['Ruộng bậc thang', 'Terraced fields']],
  [['Chuồng gà', 'Chicken coop'], ['Trại bò sữa', 'Dairy farm']],
  [['Ao cá', 'Fish pond'], ['Đầm tôm', 'Shrimp pond']],

  // Homes and work
  [['Chung cư', 'Apartment building'], ['Nhà trọ', 'Boarding house']],
  [['Biệt thự', 'Villa'], ['Nhà phố', 'Townhouse']],
  [['Tòa nhà chọc trời', 'Skyscraper'], ['Tháp truyền hình', 'TV tower']],
  [['Phòng khách', 'Living room'], ['Phòng họp', 'Meeting room']],
  [['Ban công', 'Balcony'], ['Sân thượng', 'Rooftop']],
  [['Tầng hầm', 'Basement'], ['Gác xép', 'Attic']],
  [['Văn phòng', 'Office'], ['Không gian làm việc chung', 'Coworking space']],

  // Eating and drinking
  [['Quán nướng', 'BBQ restaurant'], ['Quán lẩu', 'Hot pot restaurant']],
  [['Quán trà sữa', 'Bubble tea shop'], ['Quán nước mía', 'Sugarcane juice stall']],
  [['Quán rượu', 'Pub'], ['Quán bia hơi', 'Beer hall']],
  [['Quán phở', 'Pho shop'], ['Xe bánh mì', 'Banh mi cart']],
  [['Quán ăn vỉa hè', 'Street food stall'], ['Quán chè', 'Dessert shop']],

  // Shops
  [['Cửa hàng quần áo', 'Clothing store'], ['Tiệm giày', 'Shoe store']],
  [['Tiệm may đo', 'Tailor shop'], ['Tiệm sửa quần áo', 'Clothing alteration shop']],
  [['Phòng thử đồ', 'Fitting room'], ['Phòng thay đồ', 'Dressing room']],
  [['Tiệm chụp ảnh', 'Photo studio'], ['Tiệm in', 'Print shop']],
  [['Tiệm giặt ủi', 'Laundromat'], ['Phòng giặt đồ', 'Laundry room']],
  [['Tiệm sách', 'Bookstore'], ['Cửa hàng đồ chơi', 'Toy store']],
  [['Tiệm hoa', 'Flower shop'], ['Tiệm lưu niệm', 'Souvenir shop']],

  // Care and classes
  [['Phòng cấp cứu', 'Emergency room'], ['Phòng mổ', 'Operating room']],
  [['Nhà hộ sinh', 'Maternity ward'], ['Viện dưỡng lão', 'Nursing home']],
  [['Lớp học thêm', 'Tutoring class'], ['Trung tâm tiếng Anh', 'English center']],

  // Sport and play
  [['Sân bóng đá', 'Football field'], ['Sân bóng rổ', 'Basketball court']],
  [['Sân cầu lông', 'Badminton court'], ['Sân tennis', 'Tennis court']],
  [['Sân trượt băng', 'Ice rink'], ['Công viên nước', 'Water park']],
  [['Khu vui chơi trẻ em', 'Playground'], ['Khu trò chơi điện tử', 'Arcade']],

  // Occasions and space
  [['Tiệc tất niên', 'Year-end party'], ['Đêm giao thừa', "New Year's Eve"]],
  [['Đám giỗ', 'Death anniversary feast'], ['Lễ mừng thọ', 'Longevity celebration']],
  [['Lễ tốt nghiệp', 'Graduation ceremony'], ['Lễ trao giải', 'Award ceremony']],
  [['Sao Hỏa', 'Mars'], ['Mặt Trăng', 'The Moon']],
  [['Tàu vũ trụ', 'Spaceship'], ['Đĩa bay', 'Flying saucer']],
])
