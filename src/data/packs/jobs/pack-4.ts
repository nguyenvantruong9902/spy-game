import { definePack } from '../define'

// More jobs: trades, crafts, services, office work and new jobs. Each inner list is a group
// close in meaning: agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Thợ sửa giày / Thợ đánh giày),
// never just the same topic (Thợ sửa giày / Đôi giày) and never the same thing twice.
export default definePack('jobs-4', [
  // Trades and repairs
  [['Thợ kim hoàn', 'Goldsmith'], ['Thợ sửa đồng hồ', 'Watch repairer']],
  [['Thợ sửa giày', 'Shoe repairer'], ['Thợ đánh giày', 'Shoeshiner']],
  [['Thợ nhôm kính', 'Aluminum and glass fitter'], ['Thợ làm trần thạch cao', 'Drywall ceiling installer']],
  [['Thợ chống thấm', 'Waterproofer'], ['Thợ lợp mái', 'Roofer']],
  [['Thợ điện lạnh', 'AC and fridge technician'], ['Thợ sửa ti vi', 'TV repairer']],
  [['Nhân viên IT', 'IT support'], ['Thợ sửa máy tính', 'Computer repairer']],
  [['Thợ in ấn', 'Print shop worker'], ['Thợ khắc dấu', 'Seal engraver']],
  [['Thợ làm khung tranh', 'Picture framer'], ['Thợ làm biển hiệu', 'Sign maker']],
  [['Thợ bọc ghế sofa', 'Upholsterer'], ['Thợ làm rèm', 'Curtain maker']],
  [['Thợ đá', 'Stonemason'], ['Thợ đúc đồng', 'Bronze caster']],
  [['Thợ lắp pin mặt trời', 'Solar panel installer'], ['Thợ lắp camera', 'Security camera installer']],
  [['Thợ thông cống', 'Drain cleaner'], ['Người hút bể phốt', 'Septic tank cleaner']],
  [['Công nhân dàn khoan', 'Oil rig worker'], ['Thợ khoan giếng', 'Well driller']],

  // Crafts and countryside
  [['Thợ dệt', 'Weaver'], ['Thợ nhuộm', 'Dyer']],
  [['Thợ làm nón lá', 'Conical hat maker'], ['Thợ làm đèn lồng', 'Lantern maker']],
  [['Người làm đậu phụ', 'Tofu maker'], ['Người làm bún', 'Rice noodle maker']],
  [['Người làm nước mắm', 'Fish sauce maker'], ['Người nấu rượu', 'Rice wine distiller']],
  [['Lái máy cày', 'Tractor driver'], ['Lái máy gặt', 'Combine harvester driver']],
  [['Tiều phu', 'Woodcutter'], ['Người cạo mủ cao su', 'Rubber tapper']],
  [['Kiểm lâm', 'Forest ranger'], ['Nhân viên bảo tồn động vật', 'Wildlife conservationist']],

  // Services
  [['Nhân viên rửa xe', 'Car washer'], ['Nhân viên đổ xăng', 'Gas station attendant']],
  [['Nhân viên giặt là', 'Laundry worker'], ['Nhân viên vệ sinh tòa nhà', 'Building cleaner']],
  [['Người trông thú cưng', 'Pet sitter'], ['Người cắt tỉa lông thú cưng', 'Pet groomer']],
  [['Nhân viên chuyển nhà', 'Mover'], ['Người chở hàng xe ba gác', 'Cargo tricycle driver']],
  [['Người giao nước', 'Water delivery person'], ['Người giao gas', 'Gas cylinder delivery person']],
  [['Nhân viên bán vé', 'Ticket seller'], ['Nhân viên thu phí', 'Toll collector']],
  [['Nhân viên soát vé', 'Ticket inspector'], ['Nhân viên an ninh sân bay', 'Airport security screener']],
  [['Nhân viên tổng đài', 'Call center operator'], ['Nhân viên telesale', 'Telesales rep']],
  [['Người coi nghĩa trang', 'Cemetery keeper'], ['Nhân viên nhà tang lễ', 'Funeral worker']],
  [['Hộ lý', 'Hospital orderly'], ['Người chăm bệnh thuê', 'Hired patient carer']],
  [['PG', 'Promo girl'], ['Người đóng linh vật', 'Mascot performer']],
  [['Người phát tờ rơi', 'Flyer distributor'], ['Người treo băng rôn', 'Banner hanger']],

  // Shops and markets
  [['Người bán hoa', 'Florist'], ['Người bán trái cây', 'Fruit seller']],
  [['Người bán thịt', 'Butcher'], ['Người bán cá', 'Fishmonger']],
  [['Chuyên gia rượu vang', 'Sommelier'], ['Nghệ nhân pha trà', 'Tea master']],

  // Office and public service
  [['Nhân viên pháp chế', 'Legal officer'], ['Nhân viên hành chính', 'Admin officer']],
  [['Chuyên viên phân tích tài chính', 'Financial analyst'], ['Nhân viên tín dụng', 'Loan officer']],
  [['Quản lý dự án', 'Project manager'], ['Quản lý sản phẩm', 'Product manager']],
  [['Nhân viên xuất nhập khẩu', 'Import-export officer'], ['Nhân viên hải quan', 'Customs officer']],
  [['Nhân viên văn thư', 'Records clerk'], ['Nhân viên đánh máy', 'Typist']],
  [['Thanh tra', 'Government inspector'], ['Quản lý thị trường', 'Market inspector']],
  [['Nhân viên công tác xã hội', 'Social worker'], ['Cán bộ phường', 'Ward official']],
  [['Hiệu trưởng', 'School principal'], ['Trưởng khoa', 'Dean']],
  [['Bác sĩ tim mạch', 'Cardiologist'], ['Bác sĩ thần kinh', 'Neurologist']],

  // Research
  [['Nhà tâm lý học', 'Psychologist'], ['Nhà xã hội học', 'Sociologist']],
  [['Nhà sử học', 'Historian'], ['Nhà ngôn ngữ học', 'Linguist']],
  [['Nhà kinh tế học', 'Economist'], ['Nhà triết học', 'Philosopher']],

  // New jobs
  [['Người kiểm duyệt nội dung', 'Content moderator'], ['Người gắn nhãn dữ liệu', 'Data labeler']],
  [['Người điều khiển drone', 'Drone pilot'], ['Kiểm soát viên không lưu', 'Air traffic controller']],
  [['Podcaster', 'Podcaster'], ['Người đọc sách nói', 'Audiobook narrator']],
])
