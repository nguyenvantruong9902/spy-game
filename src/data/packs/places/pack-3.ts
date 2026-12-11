import { definePack } from '../define'

// Each inner list is a group of places close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Tiệm thuốc bắc / Nhà thuốc),
// never just the same topic (Chợ cá / Quán ốc) and never the same thing twice (Tiệm tạp hóa / Cửa hàng tạp hóa).
export default definePack('places-3', [
  // Worship and wonders
  [['Nhà thờ Hồi giáo', 'Mosque'], ['Tu viện', 'Monastery']],
  [['Miếu', 'Shrine'], ['Đền', 'Temple']],
  [['Kim tự tháp', 'Pyramid'], ['Lăng tẩm', 'Royal tomb']],
  [['Vạn Lý Trường Thành', 'Great Wall'], ['Đấu trường La Mã', 'Colosseum']],

  // Cities and countries
  [['Hà Nội', 'Hanoi'], ['Thành phố Hồ Chí Minh', 'Ho Chi Minh City']],
  [['Huế', 'Hue'], ['Phố cổ Hội An', 'Hoi An Ancient Town']],
  [['Đà Lạt', 'Da Lat'], ['Đà Nẵng', 'Da Nang']],
  [['Vịnh Hạ Long', 'Ha Long Bay'], ['Đỉnh Fansipan', 'Fansipan peak']],
  [['Nhật Bản', 'Japan'], ['Hàn Quốc', 'South Korea']],
  [['Thái Lan', 'Thailand'], ['Trung Quốc', 'China']],
  [['Pháp', 'France'], ['Ý', 'Italy']],
  [['Anh', 'England'], ['Mỹ', 'USA']],

  // Land and water
  [['Đồng cỏ', 'Grassland'], ['Đầm lầy', 'Swamp']],
  [['Ốc đảo', 'Oasis'], ['Cồn cát', 'Sand dunes']],
  [['Suối nước nóng', 'Hot spring'], ['Con suối', 'Stream']],
  [['Hồ nước', 'Lake'], ['Đầm phá', 'Lagoon']],

  // Underground and indoors
  [['Hầm trú ẩn', 'Bunker'], ['Địa đạo', 'Underground tunnels']],
  [['Hầm mỏ', 'Mine'], ['Cống ngầm', 'Sewer']],
  [['Hành lang', 'Hallway'], ['Cầu thang', 'Staircase']],
  [['Sân sau', 'Backyard'], ['Cổng nhà', 'Front gate']],

  // Markets and shops
  [['Chợ cá', 'Fish market'], ['Cảng cá', 'Fishing port']],
  [['Chợ đầu mối', 'Wholesale market'], ['Kho hàng', 'Warehouse']],
  [['Chợ đồ cũ', 'Flea market'], ['Tiệm đồ cổ', 'Antique shop']],
  [['Tiệm thuốc bắc', 'Herbal medicine shop'], ['Nhà thuốc', 'Pharmacy']],
  [['Tiệm tạp hóa', 'Grocery store'], ['Cửa hàng tiện lợi', 'Convenience store']],
  [['Cửa hàng điện máy', 'Electronics store'], ['Cửa hàng điện thoại', 'Phone shop']],
  [['Tiệm rửa xe', 'Car wash'], ['Tiệm vá xe', 'Tire repair stand']],
  [['Tiệm sửa đồng hồ', 'Watch repair shop'], ['Tiệm sửa đồ điện', 'Appliance repair shop']],
  [['Trạm sạc xe điện', 'EV charging station'], ['Trạm xăng', 'Gas station']],

  // Eating and drinking
  [['Quán bún chả', 'Bun cha restaurant'], ['Quán bánh xèo', 'Banh xeo shop']],
  [['Quán cơm bình dân', 'Cheap rice eatery'], ['Căng tin', 'Canteen']],
  [['Nhà hàng Pháp', 'French restaurant'], ['Nhà hàng sushi', 'Sushi restaurant']],
  [['Tiệm pizza', 'Pizzeria'], ['Quán ăn nhanh', 'Fast food restaurant']],
  [['Quầy bar', 'Cocktail bar'], ['Quán rượu vang', 'Wine bar']],
  [['Nhà máy bia', 'Brewery'], ['Lò rượu', 'Distillery']],
  [['Cà phê sân thượng', 'Rooftop cafe'], ['Cà phê vỉa hè', 'Sidewalk cafe']],
  [['Cà phê mèo', 'Cat cafe'], ['Cà phê sách', 'Book cafe']],

  // Work and farms
  [['Xưởng gỗ', 'Sawmill'], ['Lò gạch', 'Brick kiln']],
  [['Nhà máy điện', 'Power plant'], ['Đập thủy điện', 'Hydroelectric dam']],
  [['Đồn điền cao su', 'Rubber plantation'], ['Đồi chè', 'Tea hill']],
  [['Vườn cà phê', 'Coffee plantation'], ['Vườn nho', 'Vineyard']],

  // Fun and stays
  [['Nhà thiếu nhi', "Children's cultural center"], ['Khu nhà bóng', 'Indoor play area']],
  [['Cung thiên văn', 'Planetarium'], ['Đài quan sát', 'Observatory']],
  [['Võ đường', 'Martial arts dojo'], ['Sàn đấu quyền anh', 'Boxing ring']],
  [['Quán bi-a', 'Billiards hall'], ['Sân bowling', 'Bowling alley']],
  [['Phòng thoát hiểm', 'Escape room'], ['Nhà ma', 'Haunted house']],
  [['Homestay', 'Homestay'], ['Nhà nghỉ', 'Motel']],
  [['Bến phà', 'Ferry terminal'], ['Bãi đáp trực thăng', 'Helipad']],

  // Festivals
  [['Lễ hội đèn lồng', 'Lantern festival'], ['Lễ hội pháo hoa', 'Fireworks festival']],
  [['Chợ hoa Tết', 'Tet flower market'], ['Hội chợ', 'Fair']],
])
