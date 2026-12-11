import { definePack } from '../define'

// Everyday transport: common vehicles, their parts, tickets, road signs and kinds of roads.
// Each inner list is a group close in meaning: agents get one of them, the spy gets another.
// Every group is a pair: the same kind of thing with one clear difference (Chân ga / Chân phanh),
// never just the same topic (Ô tô điện / Ổ gà) and never the same thing twice (Xe hơi / Ô tô).
export default definePack('transport-1', [
  // Vehicles
  [['Xe tay ga', 'Scooter'], ['Xe số', 'Underbone motorbike']],
  [['Xe máy điện', 'Electric motorbike'], ['Ô tô điện', 'Electric car']],
  [['Xe sedan', 'Sedan'], ['Xe SUV', 'SUV']],
  [['Xe bán tải', 'Pickup truck'], ['Xe tải', 'Truck']],
  [['Xe 7 chỗ', 'Seven-seater'], ['Xe 16 chỗ', '16-seat van']],
  [['Ô tô số sàn', 'Manual car'], ['Ô tô số tự động', 'Automatic car']],
  [['Xe ben', 'Dump truck'], ['Xe trộn bê tông', 'Cement mixer truck']],
  [['Tàu cá', 'Fishing boat'], ['Tàu chở hàng', 'Cargo ship']],

  // Car parts
  [['Chân ga', 'Gas pedal'], ['Chân phanh', 'Brake pedal']],
  [['Phanh tay', 'Handbrake'], ['Cần số', 'Gear stick']],
  [['Đèn pha', 'Headlight'], ['Đèn sương mù', 'Fog light']],
  [['Đèn xi nhan', 'Turn signal'], ['Đèn phanh', 'Brake light']],
  [['Còi xe', 'Car horn'], ['Chuông xe đạp', 'Bike bell']],
  [['Dây an toàn', 'Seat belt'], ['Túi khí', 'Airbag']],
  [['Bọc ghế ô tô', 'Car seat cover'], ['Thảm lót sàn ô tô', 'Car floor mat']],
  [['Kích xe', 'Car jack'], ['Tam giác cảnh báo', 'Warning triangle']],
  [['Bình xăng', 'Fuel tank'], ['Ắc quy', 'Car battery']],
  [['Cốp xe', 'Car trunk'], ['Nắp capo', 'Car hood']],
  [['Động cơ', 'Engine'], ['Hộp số', 'Gearbox']],
  [['Đồng hồ tốc độ', 'Speedometer'], ['Đồng hồ xăng', 'Fuel gauge']],
  [['Ghế lái', "Driver's seat"], ['Ghế phụ', 'Front passenger seat']],
  [['Camera lùi', 'Reversing camera'], ['Cảm biến lùi', 'Parking sensor']],
  [['Xăng', 'Petrol'], ['Dầu diesel', 'Diesel']],

  // Motorbike and bike parts
  [['Yên xe', 'Saddle'], ['Ghi đông', 'Handlebar']],
  [['Chân chống', 'Kickstand'], ['Gác chân', 'Footrest']],
  [['Giỏ xe', 'Bike basket'], ['Baga xe', 'Rear rack']],
  [['Khóa đĩa', 'Disc lock'], ['Khóa chữ U', 'U-lock']],

  // Tickets and travel things
  [['Vé tháng', 'Monthly pass'], ['Vé lượt', 'Single-ride ticket']],
  [['Vé khứ hồi', 'Round-trip ticket'], ['Vé một chiều', 'One-way ticket']],
  [['Vé ngồi', 'Seat ticket'], ['Vé đứng', 'Standing ticket']],
  [['Hạng phổ thông', 'Economy class'], ['Hạng thương gia', 'Business class']],
  [['Ghế cạnh cửa sổ', 'Window seat'], ['Ghế cạnh lối đi', 'Aisle seat']],
  [['Hành lý xách tay', 'Carry-on bag'], ['Hành lý ký gửi', 'Checked luggage']],
  [['Thẻ lên máy bay', 'Boarding pass'], ['Thẻ hành lý', 'Luggage tag']],
  [['Phao cứu sinh', 'Life ring'], ['Xuồng cứu sinh', 'Lifeboat']],

  // Road signs and lights
  [['Biển dừng lại', 'Stop sign'], ['Biển nhường đường', 'Yield sign']],
  [['Biển cấm đỗ xe', 'No parking sign'], ['Biển cấm dừng xe', 'No stopping sign']],
  [['Biển cấm đi ngược chiều', 'No entry sign'], ['Biển cấm rẽ trái', 'No left turn sign']],
  [['Biển giới hạn tốc độ', 'Speed limit sign'], ['Biển cấm vượt', 'No overtaking sign']],
  [['Biển báo trường học', 'School zone sign'], ['Biển báo đường trơn', 'Slippery road sign']],
  [['Đèn xanh', 'Green light'], ['Đèn vàng', 'Amber light']],
  [['Biển chỉ đường', 'Direction sign'], ['Cột cây số', 'Kilometre post']],

  // Kinds of roads
  [['Quốc lộ', 'National road'], ['Tỉnh lộ', 'Provincial road']],
  [['Đường một chiều', 'One-way street'], ['Đường hai chiều', 'Two-way street']],
  [['Đường đất', 'Dirt road'], ['Đường nhựa', 'Asphalt road']],
  [['Cần gạt nước', 'Windshield wiper'], ['Tấm che nắng', 'Sun visor']],
  [['Làn xe buýt', 'Bus lane'], ['Làn xe đạp', 'Bike lane']],
  [['Dải phân cách', 'Median strip'], ['Lề đường', 'Road shoulder']],
  [['Gờ giảm tốc', 'Speed bump'], ['Ổ gà', 'Pothole']],
  [['Đường ray', 'Railway track'], ['Đường băng', 'Runway']],
])
