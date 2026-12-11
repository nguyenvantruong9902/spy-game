import { definePack } from '../define'

// Each inner list is a group of objects close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Bút bi / Bút chì),
// never just the same topic (Bút bi / Cục tẩy) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('objects-2', [
  // Kitchen
  [['Lò nướng', 'Oven'], ['Nồi chiên không dầu', 'Air fryer']],
  [['Bếp ga', 'Gas stove'], ['Bếp than', 'Charcoal stove']],
  [['Hộp cơm', 'Lunch box'], ['Hộp nhựa', 'Plastic container']],
  [['Chai nước', 'Water bottle'], ['Lọ thủy tinh', 'Glass jar']],

  // Bathroom
  [['Bồn tắm', 'Bathtub'], ['Vòi sen', 'Shower head']],
  [['Bồn cầu', 'Toilet'], ['Cái bô', 'Potty']],
  [['Tăm', 'Toothpick'], ['Tăm bông', 'Cotton swab']],
  [['Bấm móng tay', 'Nail clipper'], ['Dũa móng tay', 'Nail file']],

  // Jewelry and hair
  [['Bông tai', 'Earring'], ['Vòng tay', 'Bracelet']],
  [['Kẹp tóc', 'Hair clip'], ['Băng đô', 'Headband']],

  // Clothes and hats
  [['Áo dài', 'Ao dai'], ['Váy', 'Dress']],
  [['Áo phông', 'T-shirt'], ['Áo khoác', 'Jacket']],
  [['Quần jean', 'Jeans'], ['Quần short', 'Shorts']],
  [['Khăn quàng cổ', 'Scarf'], ['Mũ len', 'Beanie']],
  [['Nón lá', 'Conical hat'], ['Mũ lưỡi trai', 'Baseball cap']],
  [['Mũ cao bồi', 'Cowboy hat'], ['Vương miện', 'Crown']],

  // Bags
  [['Vali', 'Suitcase'], ['Túi xách', 'Handbag']],
  [['Cặp sách', 'School bag'], ['Hộp bút', 'Pencil case']],
  [['Túi ni lông', 'Plastic bag'], ['Túi giấy', 'Paper bag']],

  // Gadgets
  [['Máy tính bảng', 'Tablet'], ['Máy đọc sách', 'E-reader']],
  [['Bàn phím', 'Keyboard'], ['Chuột máy tính', 'Computer mouse']],
  [['USB', 'USB drive'], ['Ổ cứng', 'Hard drive']],
  [['Flycam', 'Drone'], ['Xe điều khiển', 'RC car']],
  [['Đồng hồ thông minh', 'Smartwatch'], ['Vòng đeo tay thông minh', 'Fitness band']],

  // Toys and games
  [['Búp bê', 'Doll'], ['Gấu bông', 'Teddy bear']],
  [['Cái diều', 'Kite'], ['Bóng bay', 'Balloon']],
  [['Con quay', 'Spinning top'], ['Yo-yo', 'Yo-yo']],
  [['Khối Rubik', "Rubik's cube"], ['Xúc xắc', 'Dice']],
  [['Bàn cờ vua', 'Chessboard'], ['Bộ bài', 'Deck of cards']],

  // Sports
  [['Quả bóng đá', 'Football'], ['Quả cầu đá', 'Shuttlecock']],
  [['Vợt cầu lông', 'Badminton racket'], ['Vợt tennis', 'Tennis racket']],
  [['Ván trượt', 'Skateboard'], ['Xe trượt scooter', 'Kick scooter']],
  [['Dây nhảy', 'Jump rope'], ['Vòng lắc', 'Hula hoop']],
  [['Tạ tay', 'Dumbbell'], ['Tạ đòn', 'Barbell']],

  // Getting around
  [['Xe máy', 'Motorbike'], ['Xe đạp điện', 'Electric bike']],
  [['Xe đạp', 'Bicycle'], ['Xe ba bánh', 'Tricycle']],

  // Tools and garden
  [['Cờ lê', 'Wrench'], ['Cái kìm', 'Pliers']],
  [['Cái cưa', 'Saw'], ['Máy khoan', 'Drill']],
  [['Cái xẻng', 'Shovel'], ['Cái cuốc', 'Hoe']],
  [['Bình tưới cây', 'Watering can'], ['Vòi tưới cây', 'Garden hose']],

  // Stationery and art
  [['Kẹp giấy', 'Paper clip'], ['Dập ghim', 'Stapler']],
  [['Bút dạ quang', 'Highlighter'], ['Bút máy', 'Fountain pen']],
  [['Viên phấn', 'Chalk'], ['Bút sáp màu', 'Crayon']],
  [['Phong bì', 'Envelope'], ['Bưu thiếp', 'Postcard']],
  [['Cọ vẽ', 'Paintbrush'], ['Con lăn sơn', 'Paint roller']],

  // Money and papers
  [['Thẻ ngân hàng', 'Bank card'], ['Thẻ căn cước', 'ID card']],
  [['Hộ chiếu', 'Passport'], ['Bằng lái xe', "Driver's license"]],
  [['Đồng xu', 'Coin'], ['Tiền giấy', 'Banknote']],
  [['Vé máy bay', 'Plane ticket'], ['Vé tàu', 'Train ticket']],

  // Furniture
  [['Ghế xoay', 'Office chair'], ['Ghế nhựa', 'Plastic chair']],
])
