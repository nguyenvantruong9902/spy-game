import { definePack } from '../define'

// Each inner list is a group of foods close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Phở / Bún bò Huế),
// never just the same topic (Phở / Đũa) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('food-2', [
  // Noodles
  [['Mì xào', 'Stir-fried noodles'], ['Pad Thái', 'Pad Thai']],
  [['Mì udon', 'Udon'], ['Bánh canh', 'Thick noodle soup']],
  [['Miến gà', 'Chicken glass noodles'], ['Mì vằn thắn', 'Wonton noodles']],
  [['Bún mắm', 'Fermented fish noodle soup'], ['Bún đậu mắm tôm', 'Tofu vermicelli with shrimp paste']],
  [['Bún thịt nướng', 'Grilled pork vermicelli'], ['Nem nướng', 'Grilled pork sausage']],

  // Grilled, boiled and stewed
  [['Bò lá lốt', 'Beef in betel leaf'], ['Xiên nướng', 'Grilled skewers']],
  [['Gà nướng', 'Roast chicken'], ['Sườn nướng BBQ', 'BBQ ribs']],
  [['Gà luộc', 'Boiled chicken'], ['Thịt luộc', 'Boiled pork']],
  [['Bò kho', 'Beef stew'], ['Phá lấu', 'Offal stew']],

  // Seafood
  [['Hàu nướng', 'Grilled oysters'], ['Nghêu hấp', 'Steamed clams']],
  [['Tôm rang me', 'Tamarind shrimp'], ['Ghẹ hấp', 'Steamed blue crab']],

  // Rice and Japanese
  [['Cơm cuộn Hàn Quốc', 'Kimbap'], ['Cơm nắm', 'Onigiri']],
  [['Cơm niêu', 'Clay pot rice'], ['Cơm hộp', 'Boxed lunch']],
  [['Sashimi', 'Sashimi'], ['Tempura', 'Tempura']],

  // Soups
  [['Súp miso', 'Miso soup'], ['Canh rong biển', 'Seaweed soup']],
  [['Súp cua', 'Crab soup'], ['Súp bí đỏ', 'Pumpkin soup']],

  // Traditional cakes
  [['Bánh giầy', 'Banh giay'], ['Bánh tét', 'Banh tet']],
  [['Bánh ít', 'Banh it'], ['Bánh bột lọc', 'Tapioca dumplings']],

  // Breakfast
  [['Xúc xích kẹp bánh mì', 'Hot dog'], ['Bánh sandwich', 'Sandwich']],
  [['Trứng cuộn', 'Omelette'], ['Trứng hấp', 'Steamed egg']],
  [['Trứng luộc', 'Boiled egg'], ['Trứng cút', 'Quail eggs']],
  [['Bánh pancake', 'Pancakes'], ['Bánh waffle', 'Waffle']],
  [['Ngũ cốc', 'Cereal'], ['Bánh mì nướng', 'Toast']],

  // Cakes and sweets
  [['Bánh tart trứng', 'Egg tart'], ['Bánh su kem', 'Cream puff']],
  [['Bánh tiramisu', 'Tiramisu'], ['Bánh phô mai', 'Cheesecake']],
  [['Kẹo dừa', 'Coconut candy'], ['Kẹo lạc', 'Peanut brittle']],
  [['Mứt Tết', 'Tet candied fruit'], ['Bánh pía', 'Pia cake']],
  [['Thạch rau câu', 'Jelly'], ['Tàu hũ', 'Tofu pudding']],
  [['Kem que', 'Popsicle'], ['Bingsu', 'Bingsu']],

  // Snacks
  [['Đậu phộng rang', 'Roasted peanuts'], ['Hạt dưa', 'Watermelon seeds']],
  [['Snack khoai tây', 'Potato chips'], ['Bánh tráng mè', 'Sesame rice crackers']],

  // Fruit
  [['Bưởi', 'Pomelo'], ['Quýt', 'Mandarin']],
  [['Chanh', 'Lime'], ['Me', 'Tamarind']],
  [['Ổi', 'Guava'], ['Mận', 'Plum']],
  [['Đào', 'Peach'], ['Lê', 'Pear']],
  [['Anh đào', 'Cherry'], ['Sơ ri', 'Acerola cherry']],
  [['Việt quất', 'Blueberry'], ['Kiwi', 'Kiwi']],
  [['Đu đủ', 'Papaya'], ['Na', 'Custard apple']],

  // Vegetables
  [['Cà rốt', 'Carrot'], ['Khoai tây', 'Potato']],
  [['Dưa chuột', 'Cucumber'], ['Cà chua', 'Tomato']],
  [['Bắp cải', 'Cabbage'], ['Súp lơ', 'Cauliflower']],

  // Sauces
  [['Nước mắm', 'Fish sauce'], ['Xì dầu', 'Soy sauce']],
  [['Tương ớt', 'Chili sauce'], ['Tương cà', 'Ketchup']],

  // Drinks
  [['Trà chanh', 'Lemon tea'], ['Trà đào', 'Peach tea']],
  [['Matcha latte', 'Matcha latte'], ['Sữa đậu nành', 'Soy milk']],
  [['Bạc xỉu', 'Bac xiu'], ['Cà phê muối', 'Salt coffee']],
  [['Cappuccino', 'Cappuccino'], ['Espresso', 'Espresso']],
  [['Nước sâm', 'Herbal cooling drink'], ['Nước rau má', 'Pennywort juice']],
  [['Rượu nếp', 'Rice wine'], ['Soju', 'Soju']],
  [['Sâm panh', 'Champagne'], ['Rượu whisky', 'Whisky']],
])
