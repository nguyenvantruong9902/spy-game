import { definePack } from '../define'

// Each inner list is a group of objects close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Bút bi / Bút chì),
// never just the same topic (Bút bi / Cục tẩy) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('objects-3', [
  // First aid and sewing
  [['Ống tiêm', 'Syringe'], ['Kim khâu', 'Needle']],
  [['Băng cá nhân', 'Band-aid'], ['Băng gạc', 'Gauze']],
  [['Hộp sơ cứu', 'First aid kit'], ['Hộp dụng cụ', 'Toolbox']],
  [['Cuộn chỉ', 'Thread'], ['Cuộn len', 'Yarn']],
  [['Cúc áo', 'Button'], ['Khóa kéo', 'Zipper']],

  // Outdoors
  [['Cái lều', 'Tent'], ['Cái võng', 'Hammock']],
  [['Đèn bão', 'Oil lamp'], ['Đèn lồng', 'Lantern']],
  [['Ghế xếp', 'Folding chair'], ['Ghế đẩu', 'Stool']],

  // Celebrations and walls
  [['Bức tranh', 'Painting'], ['Câu đối', 'Couplet']],
  [['Bao lì xì', 'Red envelope'], ['Thiệp cưới', 'Wedding invitation']],
  [['Pháo hoa', 'Fireworks'], ['Pháo giấy', 'Party popper']],
  [['Đèn ngủ', 'Night light'], ['Đèn chùm', 'Chandelier']],
  [['Khung ảnh', 'Photo frame'], ['Album ảnh', 'Photo album']],
  [['Đồng hồ treo tường', 'Wall clock'], ['Đồng hồ cát', 'Hourglass']],

  // Car
  [['Lốp xe', 'Tire'], ['Vô lăng', 'Steering wheel']],
  [['Gương chiếu hậu', 'Rearview mirror'], ['Kính chắn gió', 'Windshield']],

  // Kitchen tools
  [['Cái muôi', 'Ladle'], ['Cái kẹp gắp', 'Tongs']],
  [['Cái mở nắp chai', 'Bottle opener'], ['Cái khui đồ hộp', 'Can opener']],
  [['Cái rây', 'Sieve'], ['Cái phễu', 'Funnel']],

  // Laundry and cleaning
  [['Móc treo quần áo', 'Clothes hanger'], ['Kẹp phơi đồ', 'Clothespin']],
  [['Nước giặt', 'Laundry detergent'], ['Nước rửa chén', 'Dish soap']],
  [['Cây lau nhà', 'Mop'], ['Khăn lau', 'Rag']],
  [['Miếng rửa bát', 'Sponge'], ['Búi sắt', 'Steel wool']],
  [['Giỏ đựng đồ giặt', 'Laundry basket'], ['Giỏ đi chợ', 'Shopping basket']],

  // Office
  [['Bút lông', 'Marker'], ['Bút xóa', 'Correction pen']],
  [['Giấy nhớ', 'Sticky note'], ['Hồ dán', 'Glue']],
  [['Máy chiếu', 'Projector'], ['Bảng trắng', 'Whiteboard']],
  [['Máy hủy giấy', 'Paper shredder'], ['Máy photocopy', 'Photocopier']],

  // Music
  [['Kèn trumpet', 'Trumpet'], ['Kèn saxophone', 'Saxophone']],
  [['Đàn bầu', 'Monochord'], ['Đàn tranh', 'Zither']],
  [['Đàn violin', 'Violin'], ['Đàn cello', 'Cello']],

  // Sports and swimming
  [['Gậy bóng chày', 'Baseball bat'], ['Gậy golf', 'Golf club']],
  [['Kính bơi', 'Swimming goggles'], ['Ống thở', 'Snorkel']],
  [['Phao bơi', 'Swim ring'], ['Áo phao', 'Life jacket']],

  // Clothes and shoes
  [['Áo len', 'Sweater'], ['Áo giữ nhiệt', 'Thermal shirt']],
  [['Giày cao gót', 'High heels'], ['Giày da', 'Leather shoes']],
  [['Dép lê', 'Slippers'], ['Đôi guốc', 'Clogs']],
  [['Bịt tai', 'Earmuffs'], ['Bịt mắt ngủ', 'Sleep mask']],
  [['Đồ ngủ', 'Pajamas'], ['Áo choàng tắm', 'Bathrobe']],
  [['Nơ cổ', 'Bow tie'], ['Trâm cài áo', 'Brooch']],

  // Babies and pets
  [['Bình sữa', 'Baby bottle'], ['Núm vú giả', 'Pacifier']],
  [['Tã', 'Diaper'], ['Yếm', 'Bib']],
  [['Xe đẩy em bé', 'Stroller'], ['Xe tập đi', 'Baby walker']],
  [['Lồng chim', 'Birdcage'], ['Bể cá', 'Fish tank']],

  // Safety
  [['Camera an ninh', 'Security camera'], ['Chuông cửa', 'Doorbell']],
  [['Két sắt', 'Safe'], ['Tủ khóa', 'Locker']],
  [['Bình cứu hỏa', 'Fire extinguisher'], ['Vòi chữa cháy', 'Fire hose']],
  [['Cái còi', 'Whistle'], ['Loa cầm tay', 'Megaphone']],

  // Photos and play
  [['Gậy tự sướng', 'Selfie stick'], ['Chân máy ảnh', 'Tripod']],
  [['Bộ Lego', 'Lego set'], ['Tranh ghép hình', 'Jigsaw puzzle']],
])
