import { definePack } from '../define'

// Legends, folk tales, magic objects, zodiac signs, lucky symbols and traditional crafts. Each inner list is a
// group close in meaning: agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Gươm thần / Nỏ thần),
// never just the same topic (Gươm thần / Hồ Gươm) and never the same thing twice.
export default definePack('culture-2', [
  // Vietnamese legends
  [['Sự tích Hồ Gươm', 'Legend of Sword Lake'], ['Sự tích hồ Ba Bể', 'Legend of Ba Be Lake']],
  [['Sự tích cây vú sữa', 'Legend of the star apple tree'], ['Sự tích hoa cúc trắng', 'Legend of the white daisy']],
  [['Ông lão đánh cá và con cá vàng', 'The Fisherman and the Golden Fish'], ['Cây bút thần', 'The Magic Paintbrush']],
  [['Ngưu Lang', 'The Cowherd'], ['Chức Nữ', 'The Weaver Girl']],
  [['Mị Châu', 'Princess My Chau'], ['Trọng Thủy', 'Prince Trong Thuy']],
  [['Mai An Tiêm', 'Mai An Tiem'], ['Chử Đồng Tử', 'Chu Dong Tu']],
  [['Ăn khế trả vàng', 'The Star Fruit Tree'], ['Cây tre trăm đốt', 'The Hundred-Knot Bamboo']],
  [['Sự tích trầu cau', 'Legend of betel and areca'], ['Hòn Vọng Phu', 'Waiting Wife Rock']],

  // Fairy tales, fables and myths
  [['Hộp Pandora', "Pandora's box"], ['Gót chân Achilles', "Achilles' heel"]],
  [['Cô bé Lọ Lem', 'Cinderella'], ['Nàng Bạch Tuyết', 'Snow White']],
  [['Cô bé quàng khăn đỏ', 'Little Red Riding Hood'], ['Cô bé bán diêm', 'The Little Match Girl']],
  [['Người đẹp ngủ trong rừng', 'Sleeping Beauty'], ['Nàng tóc mây', 'Rapunzel']],
  [['Hoàng tử ếch', 'The Frog Prince'], ['Người đẹp và quái vật', 'Beauty and the Beast']],
  [['Thần Zeus', 'Zeus'], ['Thần Poseidon', 'Poseidon']],
  [['Tôn Ngộ Không', 'Sun Wukong'], ['Trư Bát Giới', 'Zhu Bajie']],
  [['Rùa và Thỏ', 'The Tortoise and the Hare'], ['Cáo và Quạ', 'The Fox and the Crow']],
  [['Cóc kiện trời', 'The Toad Sues Heaven'], ['Đeo nhạc cho mèo', 'Belling the Cat']],
  [['Kiến và châu chấu', 'The Ant and the Grasshopper'], ['Chó sói và cừu non', 'The Wolf and the Lamb']],
  [['Vịt con xấu xí', 'The Ugly Duckling'], ['Bộ quần áo mới của hoàng đế', "The Emperor's New Clothes"]],
  [['Ếch ngồi đáy giếng', 'Frog in the well'], ['Thầy bói xem voi', 'Blind men and the elephant']],

  // Magic objects
  [['Táo độc', 'Poisoned apple'], ['Giày thủy tinh', 'Glass slipper']],
  [['Đũa thần', 'Magic wand'], ['Gương thần', 'Magic mirror']],
  [['Hài bảy dặm', 'Seven-league boots'], ['Áo tàng hình', 'Invisibility cloak']],
  [['Thảm bay', 'Flying carpet'], ['Chổi bay', 'Flying broomstick']],
  [['Gươm thần', 'Magic sword'], ['Nỏ thần', 'Magic crossbow']],
  [['Niêu cơm thần', 'Magic rice pot'], ['Cây đàn thần', 'Magic lute']],

  // Zodiac and lucky symbols
  [['Tuổi Dần', 'Year of the Tiger'], ['Tuổi Mão', 'Year of the Cat']],
  [['Tuổi Thìn', 'Year of the Dragon'], ['Tuổi Tỵ', 'Year of the Snake']],
  [['Tuổi Ngọ', 'Year of the Horse'], ['Tuổi Mùi', 'Year of the Goat']],
  [['Tuổi Thân', 'Year of the Monkey'], ['Tuổi Dậu', 'Year of the Rooster']],
  [['Cung Sư Tử', 'Leo'], ['Cung Bạch Dương', 'Aries']],
  [['Cung Song Tử', 'Gemini'], ['Cung Song Ngư', 'Pisces']],
  [['Cung Bọ Cạp', 'Scorpio'], ['Cung Cự Giải', 'Cancer']],
  [['Âm dương', 'Yin and yang'], ['Ngũ hành', 'Five elements']],
  [['Cỏ bốn lá', 'Four-leaf clover'], ['Móng ngựa may mắn', 'Lucky horseshoe']],
  [['Mèo vẫy tay', 'Beckoning cat'], ['Tỳ hưu', 'Pixiu']],
  [['Bùa hộ mệnh', 'Amulet'], ['Bùa bắt giấc mơ', 'Dreamcatcher']],
  [['Chữ Phúc', 'Luck character'], ['Chữ Lộc', 'Prosperity character']],

  [['Cá chép hóa rồng', 'Carp turning into a dragon'], ['Mã đáo thành công', 'Galloping horses painting']],
  [['Gương bát quái', 'Bagua mirror'], ['Chuông gió', 'Wind chime']],
  [['Quan Âm Bồ Tát', 'Guanyin'], ['Phật Di Lặc', 'Laughing Buddha']],

  // Traditional crafts
  [['Tranh Đông Hồ', 'Dong Ho woodblock print'], ['Tranh Hàng Trống', 'Hang Trong painting']],
  [['Tranh thêu tay', 'Embroidered picture'], ['Tranh cát', 'Sand painting']],
  [['Gốm Bát Tràng', 'Bat Trang pottery'], ['Đồ mây tre đan', 'Bamboo and rattan ware']],
  [['Khảm xà cừ', 'Mother-of-pearl inlay'], ['Đồ sơn mài', 'Lacquerware']],
  [['Chạm khắc gỗ', 'Wood carving'], ['Chạm bạc', 'Silver engraving']],
  [['Trống đồng', 'Bronze drum'], ['Cồng chiêng', 'Gongs']],
  [['Quạt giấy', 'Paper fan'], ['Quạt nan', 'Bamboo fan']],
  [['Tò he', 'Rice dough figurine'], ['Mặt nạ giấy bồi', 'Papier-mache mask']],
  [['Trống bỏi', 'Rattle drum'], ['Chong chóng', 'Pinwheel']],
])
