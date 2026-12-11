import { definePack } from '../define'

// Things around the house. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Bút bi / Bút chì),
// never just the same topic (Bút bi / Cục tẩy) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('objects-4', [
  // Cooking
  [['Cái nồi', 'Pot'], ['Nồi đất', 'Clay pot']],
  [['Nồi áp suất', 'Pressure cooker'], ['Nồi lẩu điện', 'Electric hot pot']],
  [['Bếp từ', 'Induction cooker'], ['Bếp hồng ngoại', 'Infrared cooker']],
  [['Máy ép trái cây', 'Juicer'], ['Máy làm sữa hạt', 'Nut milk maker']],
  [['Máy đánh trứng', 'Egg beater'], ['Phới lồng', 'Hand whisk']],
  [['Dao gọt', 'Peeler'], ['Kéo cắt gà', 'Poultry shears']],
  [['Bàn nạo', 'Grater'], ['Chày cối', 'Mortar and pestle']],
  [['Giấy bạc', 'Aluminum foil'], ['Màng bọc thực phẩm', 'Plastic wrap']],

  // Tea and coffee
  [['Phin cà phê', 'Coffee filter'], ['Ấm trà', 'Teapot']],
  [['Chén uống trà', 'Teacup'], ['Cốc giữ nhiệt', 'Tumbler']],

  // Baskets and table
  [['Rổ rá', 'Bamboo basket'], ['Cái thúng', 'Carrying basket']],
  [['Cái mẹt', 'Flat bamboo tray'], ['Cái nia', 'Winnowing basket']],
  [['Giấy ăn', 'Tissue'], ['Khăn ướt', 'Wet wipes']],
  [['Khăn ăn', 'Napkin'], ['Khăn trải bàn', 'Tablecloth']],
  [['Găng tay cao su', 'Rubber gloves'], ['Tạp dề', 'Apron']],

  // Laundry and cleaning
  [['Giá phơi đồ', 'Drying rack'], ['Dây phơi', 'Clothesline']],
  [['Nước xả vải', 'Fabric softener'], ['Nước tẩy', 'Bleach']],
  [['Nước lau sàn', 'Floor cleaner'], ['Nước lau kính', 'Glass cleaner']],
  [['Chổi lông gà', 'Feather duster'], ['Chổi cọ toilet', 'Toilet brush']],

  // Pests and incense
  [['Bình xịt muỗi', 'Mosquito spray'], ['Vợt muỗi', 'Electric fly swatter']],
  [['Hương muỗi', 'Mosquito coil'], ['Nén nhang', 'Incense stick']],
  [['Mâm ngũ quả', 'Five-fruit tray'], ['Mâm cỗ', 'Feast tray']],

  // Power and water
  [['Ổ điện nối dài', 'Extension cord'], ['Cáp sạc', 'Charging cable']],
  [['Công tắc điện', 'Light switch'], ['Cầu dao', 'Circuit breaker']],
  [['Đồng hồ điện', 'Electricity meter'], ['Đồng hồ nước', 'Water meter']],
  [['Bình nóng lạnh', 'Water heater'], ['Máy lọc nước', 'Water purifier']],
  [['Bồn nước', 'Water tank'], ['Chum nước', 'Water jar']],

  // Air
  [['Quạt sưởi', 'Space heater'], ['Quạt hơi nước', 'Air cooler']],
  [['Máy hút ẩm', 'Dehumidifier'], ['Máy lọc không khí', 'Air purifier']],

  // Bed
  [['Chiếu', 'Sleeping mat'], ['Đệm', 'Mattress']],
  [['Chăn điện', 'Electric blanket'], ['Túi chườm', 'Hot water bottle']],
  [['Gối ôm', 'Body pillow'], ['Gối chữ U', 'Neck pillow']],

  // By the door and furniture
  [['Kệ giày', 'Shoe rack'], ['Cây treo áo', 'Coat rack']],
  [['Thảm chùi chân', 'Doormat'], ['Thảm phòng tắm', 'Bath mat']],
  [['Lịch treo tường', 'Wall calendar'], ['Lịch để bàn', 'Desk calendar']],
  [['Tủ đầu giường', 'Nightstand'], ['Bàn trà', 'Coffee table']],
  [['Tủ bếp', 'Kitchen cabinet'], ['Kệ tivi', 'TV stand']],

  // Health
  [['Dầu gió', 'Medicated oil'], ['Cao sao vàng', 'Golden star balm']],
  [['Cao dán', 'Pain relief patch'], ['Miếng dán hạ sốt', 'Fever patch']],
  [['Máy đo huyết áp', 'Blood pressure monitor'], ['Nhiệt kế', 'Thermometer']],
  [['Kính áp tròng', 'Contact lenses'], ['Kính cận', 'Glasses']],
  [['Hộp đựng thuốc', 'Pill box'], ['Vỉ thuốc', 'Blister pack']],

  // Teeth, skin and hair
  [['Bàn chải điện', 'Electric toothbrush'], ['Máy tăm nước', 'Water flosser']],
  [['Chỉ nha khoa', 'Dental floss'], ['Nước súc miệng', 'Mouthwash']],
  [['Sữa rửa mặt', 'Face wash'], ['Nước tẩy trang', 'Makeup remover']],
  [['Kem chống nắng', 'Sunscreen'], ['Kem dưỡng da', 'Moisturizer']],
  [['Máy uốn tóc', 'Curling iron'], ['Máy duỗi tóc', 'Hair straightener']],
  [['Máy cạo râu', 'Electric shaver'], ['Máy cắt tóc', 'Hair clipper']],

  // Phone
  [['Củ sạc', 'Phone charger'], ['Sạc không dây', 'Wireless charger']],
  [['Ốp lưng điện thoại', 'Phone case'], ['Miếng dán cường lực', 'Screen protector']],
])
