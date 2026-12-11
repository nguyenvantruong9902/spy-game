import { definePack } from '../define'

// Everyday jobs. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Bác sĩ / Y tá),
// never just the same topic (Bác sĩ / Ống nghe) and never the same thing twice (two names for one job).
export default definePack('jobs-1', [
  // Health
  [['Bác sĩ', 'Doctor'], ['Y tá', 'Nurse']],
  [['Nha sĩ', 'Dentist'], ['Bác sĩ tai mũi họng', 'ENT doctor']],
  [['Dược sĩ', 'Pharmacist'], ['Bác sĩ thú y', 'Veterinarian']],
  [['Người chăm thú', 'Zookeeper'], ['Người huấn luyện thú', 'Animal trainer']],

  // Rescue and security
  [['Lính cứu hỏa', 'Firefighter'], ['Nhân viên cứu hộ', 'Lifeguard']],
  [['Cảnh sát', 'Police officer'], ['Bộ đội', 'Soldier']],
  [['Vệ sĩ', 'Bodyguard'], ['Bảo vệ', 'Security guard']],
  [['Thám tử', 'Detective'], ['Nhà báo', 'Journalist']],
  [['Luật sư', 'Lawyer'], ['Thẩm phán', 'Judge']],

  // Food and drink
  [['Đầu bếp', 'Chef'], ['Thợ làm bánh', 'Baker']],
  [['Nhân viên pha chế', 'Bartender'], ['Nhân viên pha cà phê', 'Barista']],
  [['Tiếp viên hàng không', 'Flight attendant'], ['Phục vụ bàn', 'Waiter']],

  // Air and sea
  [['Phi công', 'Pilot'], ['Phi hành gia', 'Astronaut']],
  [['Thủy thủ', 'Sailor'], ['Thuyền trưởng', 'Ship captain']],
  [['Vận động viên bơi lội', 'Swimmer'], ['Thợ lặn', 'Diver']],

  // Land and nature
  [['Nông dân', 'Farmer'], ['Người làm vườn', 'Gardener']],
  [['Ngư dân', 'Fisherman'], ['Thợ săn', 'Hunter']],
  [['Thợ mỏ', 'Miner'], ['Nhà khảo cổ học', 'Archaeologist']],

  // Science and school
  [['Nhà thiên văn học', 'Astronomer'], ['Nhà khoa học', 'Scientist']],
  [['Giáo viên', 'Teacher'], ['Giáo sư', 'Professor']],
  [['Thủ thư', 'Librarian'], ['Người bán sách', 'Bookseller']],

  // Trades
  [['Thợ điện', 'Electrician'], ['Thợ sửa ống nước', 'Plumber']],
  [['Thợ mộc', 'Carpenter'], ['Thợ xây', 'Builder']],
  [['Thợ sửa xe', 'Mechanic'], ['Thợ sửa xe đạp', 'Bicycle repairer']],
  [['Kỹ sư', 'Engineer'], ['Kiến trúc sư', 'Architect']],
  [['Lập trình viên', 'Programmer'], ['Hacker', 'Hacker']],

  // Driving
  [['Tài xế taxi', 'Taxi driver'], ['Tài xế xe ôm', 'Motorbike taxi driver']],
  [['Tài xế xe tải', 'Truck driver'], ['Lái tàu', 'Train driver']],
  [['Shipper', 'Delivery driver'], ['Người đưa thư', 'Mail carrier']],

  // Beauty and fashion
  [['Thợ làm tóc', 'Hairdresser'], ['Thợ trang điểm', 'Makeup artist']],
  [['Thợ xăm', 'Tattoo artist'], ['Họa sĩ', 'Painter']],
  [['Nhà thiết kế thời trang', 'Fashion designer'], ['Thợ may', 'Tailor']],

  // Arts and media
  [['Diễn viên', 'Actor'], ['Người mẫu', 'Model']],
  [['Nhiếp ảnh gia', 'Photographer'], ['Đạo diễn', 'Film director']],
  [['Ca sĩ', 'Singer'], ['Nhạc sĩ', 'Composer']],
  [['Vũ công', 'Dancer'], ['Biên đạo múa', 'Choreographer']],
  [['Biên tập viên', 'Editor'], ['Nhà văn', 'Writer']],
  [['Ảo thuật gia', 'Magician'], ['Chú hề', 'Clown']],
  [['YouTuber', 'YouTuber'], ['MC', 'TV host']],
  [['Streamer', 'Streamer'], ['Game thủ chuyên nghiệp', 'Pro gamer']],

  // Sports
  [['Cầu thủ bóng đá', 'Football player'], ['Võ sĩ quyền anh', 'Boxer']],
  [['Huấn luyện viên', 'Coach'], ['Trọng tài', 'Referee']],

  // Office and business
  [['Kế toán', 'Accountant'], ['Nhân viên ngân hàng', 'Bank teller']],
  [['Thư ký', 'Secretary'], ['Lễ tân', 'Receptionist']],
  [['Thu ngân', 'Cashier'], ['Nhân viên bán hàng', 'Salesperson']],
  [['Môi giới bất động sản', 'Real estate agent'], ['Nhân viên bán ô tô', 'Car salesperson']],
  [['Doanh nhân', 'Businessperson'], ['Giám đốc', 'CEO']],

  // Public life
  [['Chính trị gia', 'Politician'], ['Nhà ngoại giao', 'Diplomat']],
  [['Nhà sư', 'Monk'], ['Linh mục', 'Priest']],
  [['Hướng dẫn viên du lịch', 'Tour guide'], ['Phiên dịch viên', 'Interpreter']],
])
