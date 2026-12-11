import { definePack } from '../define'

// Everyday home meals and snacks. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Phở / Bún bò Huế),
// never just the same topic (Phở / Đũa) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('food-4', [
  // Soups
  [['Canh rau ngót', 'Sweet leaf soup'], ['Canh cải', 'Mustard green soup']],
  [['Canh mồng tơi', 'Malabar spinach soup'], ['Canh cua rau đay', 'Crab and jute soup']],
  [['Canh bầu', 'Bottle gourd soup'], ['Canh khổ qua nhồi thịt', 'Stuffed bitter melon soup']],
  [['Canh trứng cà chua', 'Tomato egg soup'], ['Đậu sốt cà chua', 'Tofu in tomato sauce']],

  // Meat, fish and eggs
  [['Thịt viên sốt cà chua', 'Meatballs in tomato sauce'], ['Cá sốt cà chua', 'Fish in tomato sauce']],
  [['Thịt chưng mắm', 'Steamed pork with fish sauce'], ['Thịt rang cháy cạnh', 'Caramelized pork']],
  [['Giò lụa', 'Pork roll'], ['Giò thủ', 'Head cheese']],
  [['Cá rán', 'Fried fish'], ['Cá nướng giấy bạc', 'Foil-baked fish']],
  [['Cá hấp', 'Steamed fish'], ['Gà hấp lá chanh', 'Lime leaf steamed chicken']],
  [['Cánh gà chiên nước mắm', 'Fish sauce chicken wings'], ['Chim cút chiên', 'Fried quail']],
  [['Ếch chiên bơ', 'Butter fried frog'], ['Gà xào sả ớt', 'Lemongrass chili chicken']],
  [['Trứng kho', 'Braised eggs'], ['Gà kho', 'Braised chicken']],
  [['Trứng đúc thịt', 'Pork-stuffed omelette'], ['Trứng rán lá lốt', 'Betel leaf omelette']],
  [['Trứng muối', 'Salted egg'], ['Trứng nướng', 'Grilled eggs']],

  // Vegetables and pickles
  [['Rau muống luộc', 'Boiled morning glory'], ['Rau lang luộc', 'Boiled sweet potato leaves']],
  [['Su su xào', 'Stir-fried chayote'], ['Cải xào tỏi', 'Garlic stir-fried greens']],
  [['Cà pháo muối', 'Pickled eggplant'], ['Dưa cải muối', 'Pickled mustard greens']],
  [['Dưa góp', 'Mixed pickles'], ['Củ kiệu', 'Pickled shallots']],

  // Dipping sauces
  [['Nước mắm tỏi ớt', 'Garlic chili fish sauce'], ['Muối tiêu chanh', 'Salt pepper lime dip']],
  [['Mắm tôm', 'Shrimp paste'], ['Mắm nêm', 'Fermented anchovy sauce']],

  // Rice, porridge and sticky rice
  [['Cơm trắng', 'Steamed rice'], ['Cơm nguội', 'Leftover rice']],
  [['Cơm cháy', 'Crispy rice'], ['Bánh gạo', 'Rice crackers']],
  [['Cháo gà', 'Chicken porridge'], ['Cháo cá', 'Fish porridge']],
  [['Cháo hành', 'Scallion porridge'], ['Cháo đậu xanh', 'Mung bean porridge']],
  [['Miến lươn', 'Eel glass noodles'], ['Cháo lươn', 'Eel porridge']],
  [['Bún mọc', 'Pork ball noodle soup'], ['Bún bò Nam Bộ', 'Southern beef noodle salad']],
  [['Xôi lạc', 'Peanut sticky rice'], ['Xôi đậu đen', 'Black bean sticky rice']],
  [['Xôi ngô', 'Corn sticky rice'], ['Xôi mặn', 'Savory sticky rice']],

  // Breakfast and street snacks
  [['Bánh mì trứng', 'Egg banh mi'], ['Bánh mì chảo', 'Pan banh mi']],
  [['Bánh mì que', 'Stick banh mi'], ['Bánh mì nướng muối ớt', 'Chili salt grilled bread']],
  [['Bánh giò', 'Pyramid rice dumpling'], ['Bánh đúc', 'Rice flour cake']],
  [['Bánh gối', 'Fried pillow pastry'], ['Bò bía', 'Bo bia rolls']],
  [['Nem chua rán', 'Fried fermented pork'], ['Cá viên chiên', 'Fried fish balls']],
  [['Ốc luộc', 'Boiled snails'], ['Ốc xào me', 'Tamarind snails']],
  [['Hến xúc bánh đa', 'Baby clams with rice cracker'], ['Sò điệp nướng', 'Grilled scallops']],

  // Sweet soups and yogurt
  [['Chè đậu xanh', 'Mung bean sweet soup'], ['Chè bắp', 'Corn sweet soup']],
  [['Chè bưởi', 'Pomelo sweet soup'], ['Chè trôi nước', 'Floating rice balls']],
  [['Chè Thái', 'Thai-style sweet soup'], ['Sữa chua mít', 'Jackfruit yogurt']],
  [['Sữa chua dẻo', 'Chewy yogurt'], ['Sữa chua uống', 'Drinking yogurt']],

  // Drinks
  [['Nước sấu', 'Dracontomelon juice'], ['Nước chanh leo', 'Passion fruit juice']],
  [['Nước ép dưa hấu', 'Watermelon juice'], ['Sinh tố bơ', 'Avocado smoothie']],
  [['Cà phê sữa đá', 'Iced milk coffee'], ['Cà phê đen đá', 'Iced black coffee']],
  [['Cà phê cốt dừa', 'Coconut coffee'], ['Cà phê phin', 'Drip coffee']],

  // Fruit and nibbles
  [['Hoa quả dầm', 'Mixed fruit cup'], ['Trái cây lắc', 'Shaken fruit']],
  [['Xoài lắc', 'Shaken mango'], ['Cóc dầm', 'Pickled ambarella']],
  [['Ô mai', 'Salted dried fruit'], ['Hạt hướng dương', 'Sunflower seeds']],
  [['Mực khô', 'Dried squid'], ['Khô bò', 'Beef jerky']],
  [['Bánh cốm', 'Green rice cake'], ['Bánh đậu xanh', 'Mung bean cake']],

  // Hot pot
  [['Lẩu gà lá é', 'Chicken hot pot with basil leaves'], ['Lẩu nấm', 'Mushroom hot pot']],
  [['Lẩu riêu cua', 'Crab hot pot'], ['Lẩu mắm', 'Fermented fish hot pot']],
])
