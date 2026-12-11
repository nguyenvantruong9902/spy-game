import { definePack } from '../define'

// Each inner list is a group of objects close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Bút bi / Bút chì),
// never just the same topic (Bút bi / Cục tẩy) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('objects-1', [
  // Kitchen
  [['Tủ lạnh', 'Fridge'], ['Lò vi sóng', 'Microwave']],
  [['Ấm đun nước', 'Kettle'], ['Phích nước', 'Thermos']],
  [['Nồi cơm điện', 'Rice cooker'], ['Cái chảo', 'Frying pan']],
  [['Cái bát', 'Bowl'], ['Cái cốc', 'Cup']],
  [['Cái đĩa', 'Plate'], ['Cái thớt', 'Cutting board']],
  [['Đôi đũa', 'Chopsticks'], ['Cái thìa', 'Spoon']],
  [['Cái dĩa', 'Fork'], ['Con dao', 'Knife']],

  // Appliances and cleaning
  [['Quạt điện', 'Electric fan'], ['Điều hòa', 'Air conditioner']],
  [['Máy giặt', 'Washing machine'], ['Máy sấy quần áo', 'Clothes dryer']],
  [['Máy hút bụi', 'Vacuum cleaner'], ['Cái chổi', 'Broom']],
  [['Bàn là', 'Iron'], ['Máy sấy tóc', 'Hair dryer']],
  [['Cái xô', 'Bucket'], ['Thùng rác', 'Trash can']],

  // Furniture and bedroom
  [['Bàn ăn', 'Dining table'], ['Bàn học', 'Study desk']],
  [['Cái gối', 'Pillow'], ['Cái chăn', 'Blanket']],
  [['Rèm cửa', 'Curtain'], ['Cái màn', 'Mosquito net']],

  // Bathroom
  [['Xà phòng', 'Soap'], ['Dầu gội', 'Shampoo']],
  [['Bàn chải đánh răng', 'Toothbrush'], ['Cái lược', 'Comb']],
  [['Kem đánh răng', 'Toothpaste'], ['Kem cạo râu', 'Shaving cream']],
  [['Dao cạo râu', 'Razor'], ['Nhíp', 'Tweezers']],

  // Beauty and accessories
  [['Nước hoa', 'Perfume'], ['Xịt khử mùi', 'Deodorant']],
  [['Son môi', 'Lipstick'], ['Son dưỡng', 'Lip balm']],
  [['Nhẫn', 'Ring'], ['Vòng cổ', 'Necklace']],
  [['Đồng hồ đeo tay', 'Wristwatch'], ['Đồng hồ báo thức', 'Alarm clock']],

  // Going out
  [['Ví tiền', 'Wallet'], ['Ba lô', 'Backpack']],
  [['Cái ô', 'Umbrella'], ['Áo mưa', 'Raincoat']],
  [['Mũ bảo hiểm', 'Helmet'], ['Mũ bảo hộ', 'Hard hat']],
  [['Khẩu trang', 'Face mask'], ['Găng tay', 'Gloves']],
  [['Dép tông', 'Flip-flops'], ['Giày thể thao', 'Sneakers']],
  [['Chìa khóa', 'Key'], ['Thẻ từ', 'Key card']],
  [['Kính mát', 'Sunglasses'], ['Kính bảo hộ', 'Safety glasses']],

  // Lenses
  [['Ống nhòm', 'Binoculars'], ['Kính thiên văn', 'Telescope']],
  [['Kính hiển vi', 'Microscope'], ['Kính lúp', 'Magnifying glass']],
  [['Máy ảnh', 'Camera'], ['Điện thoại', 'Phone']],

  // Electronics
  [['Máy tính xách tay', 'Laptop'], ['Ti vi', 'TV']],
  [['Máy tính bỏ túi', 'Calculator'], ['Bàn tính', 'Abacus']],
  [['Điều khiển từ xa', 'Remote control'], ['Tay cầm chơi game', 'Game controller']],
  [['Sạc dự phòng', 'Power bank'], ['Cục pin', 'Battery']],
  [['Loa', 'Speaker'], ['Tai nghe', 'Headphones']],

  // Light and fire
  [['Đèn pin', 'Flashlight'], ['Cây nến', 'Candle']],
  [['Bật lửa', 'Lighter'], ['Bao diêm', 'Matchbox']],

  // School
  [['Bút bi', 'Ballpoint pen'], ['Bút chì', 'Pencil']],
  [['Cục tẩy', 'Eraser'], ['Gọt bút chì', 'Pencil sharpener']],
  [['Thước kẻ', 'Ruler'], ['Ê ke', 'Set square']],
  [['Cái kéo', 'Scissors'], ['Dao rọc giấy', 'Box cutter']],
  [['Quyển sách', 'Book'], ['Từ điển', 'Dictionary']],
  [['Sổ tay', 'Notebook'], ['Bảng đen', 'Blackboard']],
  [['Quả địa cầu', 'Globe'], ['Bản đồ', 'Map']],

  // Music and tools
  [['Đàn ghi-ta', 'Guitar'], ['Đàn piano', 'Piano']],
  [['Cái trống', 'Drum'], ['Cây sáo', 'Flute']],
  [['Cái búa', 'Hammer'], ['Tua vít', 'Screwdriver']],
])
