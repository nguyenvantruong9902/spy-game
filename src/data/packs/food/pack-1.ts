import { definePack } from '../define'

// Each inner list is a group of foods close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Phở / Bún bò Huế),
// never just the same topic (Phở / Đũa) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('food-1', [
  // Noodles
  [['Phở', 'Pho'], ['Bún bò Huế', 'Hue beef noodle soup']],
  [['Hủ tiếu', 'Hu tieu noodles'], ['Mì Quảng', 'Mi Quang noodles']],
  [['Bún riêu', 'Crab noodle soup'], ['Bún chả', 'Bun cha']],
  [['Mì gói', 'Instant noodles'], ['Ramen', 'Ramen']],

  // Rolls, cakes and dumplings
  [['Chả giò', 'Spring rolls'], ['Bánh cuốn', 'Steamed rice rolls']],
  [['Sushi', 'Sushi'], ['Gỏi cuốn', 'Fresh spring rolls']],
  [['Bánh xèo', 'Vietnamese pancake'], ['Bánh khọt', 'Mini pancakes']],
  [['Taco', 'Taco'], ['Bánh crếp', 'Crepe']],
  [['Há cảo', 'Dumplings'], ['Bánh bao', 'Steamed bun']],
  [['Bánh chưng', 'Chung cake'], ['Bánh trung thu', 'Mooncake']],

  // Rice
  [['Cơm tấm', 'Broken rice'], ['Cơm gà', 'Chicken rice']],
  [['Xôi', 'Sticky rice'], ['Cháo', 'Rice porridge']],
  [['Cơm chiên', 'Fried rice'], ['Bún xào', 'Fried vermicelli']],

  // Fast food and bakery
  [['Mì Ý', 'Spaghetti'], ['Pizza', 'Pizza']],
  [['Hamburger', 'Hamburger'], ['Bánh mì', 'Banh mi']],
  [['Bánh sừng bò', 'Croissant'], ['Bánh donut', 'Donut']],
  [['Khoai tây chiên', 'French fries'], ['Khoai lang nướng', 'Roasted sweet potato']],
  [['Gà rán', 'Fried chicken'], ['Bò bít tết', 'Steak']],
  [['Kim chi', 'Kimchi'], ['Bánh gạo cay', 'Tteokbokki']],

  // Street snacks
  [['Bắp nướng', 'Grilled corn'], ['Bỏng ngô', 'Popcorn']],
  [['Bánh tráng trộn', 'Rice paper salad'], ['Bánh tráng nướng', 'Grilled rice paper']],
  [['Trứng ốp la', 'Fried egg'], ['Trứng vịt lộn', 'Balut']],

  // Sweets
  [['Bánh kem', 'Birthday cake'], ['Bánh bông lan', 'Sponge cake']],
  [['Kem', 'Ice cream'], ['Bánh flan', 'Flan']],
  [['Sô-cô-la', 'Chocolate'], ['Ca cao nóng', 'Hot chocolate']],
  [['Kẹo', 'Candy'], ['Bánh quy', 'Cookie']],
  [['Trà sữa', 'Bubble tea'], ['Chè', 'Sweet soup']],

  // Dairy and tofu
  [['Sữa', 'Milk'], ['Sữa chua', 'Yogurt']],
  [['Đậu phụ', 'Tofu'], ['Phô mai', 'Cheese']],

  // Drinks
  [['Cà phê', 'Coffee'], ['Cà phê trứng', 'Egg coffee']],
  [['Trà đá', 'Iced tea'], ['Trà xanh', 'Green tea']],
  [['Nước mía', 'Sugarcane juice'], ['Nước dừa', 'Coconut water']],
  [['Sinh tố', 'Smoothie'], ['Nước cam', 'Orange juice']],
  [['Bia', 'Beer'], ['Nước ngọt có ga', 'Soda']],
  [['Rượu vang', 'Wine'], ['Cocktail', 'Cocktail']],

  // Seafood and meat
  [['Tôm hùm', 'Lobster'], ['Cua', 'Crab']],
  [['Mực nướng', 'Grilled squid'], ['Chả cá', 'Cha ca fish']],
  [['Cá kho tộ', 'Caramelized fish'], ['Thịt kho trứng', 'Braised pork with eggs']],
  [['Vịt quay', 'Roast duck'], ['Heo quay', 'Roast pork']],
  [['Xúc xích', 'Sausage'], ['Nem chua', 'Fermented pork roll']],

  // Soups and vegetables
  [['Lẩu', 'Hot pot'], ['Canh chua', 'Sour soup']],
  [['Rau muống xào tỏi', 'Garlic morning glory'], ['Sa lát', 'Salad']],

  // Fruit
  [['Sầu riêng', 'Durian'], ['Mít', 'Jackfruit']],
  [['Vải', 'Lychee'], ['Chôm chôm', 'Rambutan']],
  [['Măng cụt', 'Mangosteen'], ['Thanh long', 'Dragon fruit']],
  [['Dưa hấu', 'Watermelon'], ['Dừa', 'Coconut']],
  [['Dứa', 'Pineapple'], ['Xoài', 'Mango']],
  [['Chuối', 'Banana'], ['Quả bơ', 'Avocado']],
  [['Táo', 'Apple'], ['Cam', 'Orange']],
  [['Nho', 'Grapes'], ['Dâu tây', 'Strawberry']],
])
