import { definePack } from '../define'

// Each inner list is a group of foods close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Phở / Bún bò Huế),
// never just the same topic (Phở / Đũa) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('food-3', [
  // Regional noodles and rice dishes
  [['Bún thang', 'Bun thang'], ['Bánh đa cua', 'Banh da cua']],
  [['Bún ốc', 'Snail noodle soup'], ['Cơm hến', 'Clam rice']],
  [['Phở cuốn', 'Pho rolls'], ['Bánh ướt', 'Banh uot']],
  [['Bánh bèo', 'Water fern cake'], ['Bánh nậm', 'Banh nam']],
  [['Bánh hỏi', 'Banh hoi'], ['Bánh tằm bì', 'Banh tam bi']],
  [['Bánh khoái', 'Banh khoai'], ['Bánh xèo Nhật', 'Okonomiyaki']],
  [['Xôi xéo', 'Xoi xeo'], ['Xôi gấc', 'Red sticky rice']],
  [['Cơm lam', 'Bamboo tube rice'], ['Xôi ngũ sắc', 'Five-color sticky rice']],
  [['Cháo lòng', 'Offal porridge'], ['Cháo sườn', 'Pork rib porridge']],
  [['Súp gà', 'Chicken soup'], ['Súp kem nấm', 'Mushroom cream soup']],

  // Cakes and fried dough
  [['Bánh da lợn', 'Layer cake'], ['Bánh bò', 'Banh bo']],
  [['Bánh tiêu', 'Banh tieu'], ['Bánh cam', 'Sesame balls']],
  [['Quẩy', 'Fried dough sticks'], ['Bánh rán', 'Banh ran']],
  [['Bánh chuối', 'Banana cake'], ['Chuối chiên', 'Fried banana']],

  // Drinks and desserts
  [['Sữa bắp', 'Corn milk'], ['Sữa tươi trân châu đường đen', 'Brown sugar boba milk']],
  [['Trà tắc', 'Kumquat tea'], ['Nước nha đam', 'Aloe vera drink']],
  [['Kem xôi', 'Sticky rice ice cream'], ['Sữa chua nếp cẩm', 'Black sticky rice yogurt']],
  [['Chè khúc bạch', 'Che khuc bach'], ['Sương sáo', 'Grass jelly']],

  // Asian dishes
  [['Vịt quay Bắc Kinh', 'Peking duck'], ['Thịt nướng Hàn Quốc', 'Korean BBQ']],
  [['Gà sốt cay Hàn Quốc', 'Yangnyeom chicken'], ['Sườn xào chua ngọt', 'Sweet and sour ribs']],
  [['Xíu mại', 'Siu mai'], ['Bánh takoyaki', 'Takoyaki']],
  [['Súp Tom Yum', 'Tom yum soup'], ['Lẩu sukiyaki', 'Sukiyaki']],
  [['Cà ri gà', 'Chicken curry'], ['Gà kho gừng', 'Ginger chicken']],
  [['Gỏi đu đủ', 'Papaya salad'], ['Gỏi gà', 'Chicken salad']],
  [['Bò lúc lắc', 'Shaking beef'], ['Ba chỉ nướng', 'Grilled pork belly']],

  // Western dishes
  [['Lasagna', 'Lasagna'], ['Risotto', 'Risotto']],
  [['Burrito', 'Burrito'], ['Kebab', 'Kebab']],
  [['Bánh naan', 'Naan'], ['Bánh mì bơ tỏi', 'Garlic bread']],
  [['Thịt xông khói', 'Bacon'], ['Giăm bông', 'Ham']],
  [['Pa tê', 'Pate'], ['Bơ', 'Butter']],
  [['Kem tươi', 'Whipped cream'], ['Sữa đặc', 'Condensed milk']],

  // Seafood
  [['Bạch tuộc nướng', 'Grilled octopus'], ['Cá hồi nướng', 'Grilled salmon']],
  [['Tôm chiên xù', 'Fried shrimp'], ['Chả mực', 'Squid cake']],

  // Nuts
  [['Hạt điều', 'Cashew'], ['Hạnh nhân', 'Almond']],
  [['Hạt dẻ', 'Chestnut'], ['Óc chó', 'Walnut']],

  // Vegetables
  [['Bí đỏ', 'Pumpkin'], ['Bí đao', 'Winter melon']],
  [['Cà tím', 'Eggplant'], ['Mướp đắng', 'Bitter melon']],
  [['Đậu bắp', 'Okra'], ['Đậu cô ve', 'Green beans']],
  [['Nấm', 'Mushroom'], ['Măng', 'Bamboo shoots']],
  [['Giá đỗ', 'Bean sprouts'], ['Rau cải', 'Mustard greens']],

  // Herbs and seasonings
  [['Rau mùi', 'Coriander'], ['Húng quế', 'Basil']],
  [['Gừng', 'Ginger'], ['Riềng', 'Galangal']],
  [['Tỏi', 'Garlic'], ['Sả', 'Lemongrass']],
  [['Muối', 'Salt'], ['Hạt tiêu', 'Pepper']],
  [['Đường', 'Sugar'], ['Mật ong', 'Honey']],

  // Fruit
  [['Hồng xiêm', 'Sapodilla'], ['Vú sữa', 'Star apple']],
  [['Khế', 'Starfruit'], ['Mãng cầu xiêm', 'Soursop']],
  [['Quả hồng', 'Persimmon'], ['Lựu', 'Pomegranate']],
  [['Quả sung', 'Fig'], ['Chà là', 'Dates']],
  [['Dưa lưới', 'Cantaloupe'], ['Dưa vàng', 'Honeydew melon']],
])
