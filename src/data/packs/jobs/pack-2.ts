import { definePack } from '../define'

// More jobs. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Bác sĩ / Y tá),
// never just the same topic (Bác sĩ / Ống nghe) and never the same thing twice (two names for one job).
export default definePack('jobs-2', [
  // Health
  [['Bác sĩ nhi khoa', 'Pediatrician'], ['Nữ hộ sinh', 'Midwife']],
  [['Bác sĩ phẫu thuật', 'Surgeon'], ['Nhân viên cấp cứu', 'Paramedic']],
  [['Nhà vật lý trị liệu', 'Physiotherapist'], ['Thầy thuốc đông y', 'Herbal medicine doctor']],
  [['Chuyên gia dinh dưỡng', 'Nutritionist'], ['Nhà phê bình ẩm thực', 'Food critic']],
  [['Người bán phở', 'Pho seller'], ['Đầu bếp sushi', 'Sushi chef']],

  // Tech and science
  [['Nhà thiết kế đồ họa', 'Graphic designer'], ['Họa sĩ truyện tranh', 'Comic artist']],
  [['Kiểm thử phần mềm', 'Software tester'], ['Chuyên gia an ninh mạng', 'Cybersecurity expert']],
  [['Nhà khoa học dữ liệu', 'Data scientist'], ['Nhà toán học', 'Mathematician']],
  [['Nhà vật lý', 'Physicist'], ['Kỹ sư tên lửa', 'Rocket engineer']],
  [['Nhà sinh vật học', 'Biologist'], ['Nhà hóa học', 'Chemist']],

  // Office and selling
  [['Người bán hàng online', 'Online seller'], ['Người có ảnh hưởng', 'Influencer']],
  [['Nhân viên marketing', 'Marketer'], ['Nhân viên bảo hiểm', 'Insurance agent']],
  [['Nhân viên chăm sóc khách hàng', 'Customer service agent'], ['Nhân viên nhân sự', 'HR officer']],
  [['Trợ lý giám đốc', 'Personal assistant'], ['Nhân viên văn phòng', 'Office worker']],
  [['Nhà đầu tư chứng khoán', 'Stock trader'], ['Kiểm toán viên', 'Auditor']],

  // Hotel and home
  [['Quản lý khách sạn', 'Hotel manager'], ['Nhân viên khuân vác', 'Bellhop']],
  [['Nhân viên buồng phòng', 'Housekeeper'], ['Người giúp việc', 'Housemaid']],
  [['Người chăm sóc người già', 'Caregiver'], ['Giáo viên mầm non', 'Preschool teacher']],
  [['Gia sư', 'Tutor'], ['Thầy dạy lái xe', 'Driving instructor']],

  // Crafts and trades
  [['Thợ gốm', 'Potter'], ['Nhà điêu khắc', 'Sculptor']],
  [['Thợ rèn', 'Blacksmith'], ['Thợ hàn', 'Welder']],
  [['Thợ đan lát', 'Basket weaver'], ['Thợ thêu', 'Embroiderer']],
  [['Thợ sửa điện thoại', 'Phone repairer'], ['Thợ sửa khóa', 'Locksmith']],
  [['Thợ sơn nhà', 'House painter'], ['Thợ lát gạch', 'Tiler']],

  // Farm and coast
  [['Người trồng cà phê', 'Coffee grower'], ['Người trồng chè', 'Tea grower']],
  [['Người nuôi tôm', 'Shrimp farmer'], ['Diêm dân', 'Salt maker']],
  [['Người nuôi ong', 'Beekeeper'], ['Người chăn bò', 'Cowherd']],

  // Transport
  [['Người lái đò', 'Ferry boatman'], ['Người đạp xích lô', 'Cyclo driver']],
  [['Tài xế xe buýt', 'Bus driver'], ['Tài xế công nghệ', 'Ride-hailing driver']],
  [['Phụ xe', 'Bus conductor'], ['Người trông xe', 'Parking attendant']],
  [['Thợ máy bay', 'Aircraft mechanic'], ['Nhân viên mặt đất', 'Airport ground staff']],

  // Law and order
  [['Lính đặc nhiệm', 'Special forces soldier'], ['Võ sĩ võ thuật', 'Martial artist']],
  [['Cảnh sát giao thông', 'Traffic police'], ['Quản giáo', 'Prison guard']],
  [['Điều tra viên', 'Investigator'], ['Công tố viên', 'Prosecutor']],
  [['Công chứng viên', 'Notary'], ['Thừa phát lại', 'Bailiff']],

  // Arts and media
  [['Nhà thư pháp', 'Calligrapher'], ['Nhà thơ', 'Poet']],
  [['Rapper', 'Rapper'], ['DJ', 'DJ']],
  [['Nhạc công', 'Musician'], ['Nhạc trưởng', 'Orchestra conductor']],
  [['Nghệ sĩ cải lương', 'Cai luong performer'], ['Nghệ sĩ chèo', 'Cheo performer']],
  [['Diễn viên lồng tiếng', 'Voice actor'], ['Diễn viên đóng thế', 'Stunt performer']],
  [['Người dẫn bản tin', 'News anchor'], ['Phát thanh viên', 'Radio host']],
  [['Phóng viên chiến trường', 'War correspondent'], ['Quay phim', 'Cameraman']],
  [['Biên kịch', 'Screenwriter'], ['Biên dịch viên', 'Translator']],

  // Sports
  [['Tay đua xe', 'Racing driver'], ['Vận động viên điền kinh', 'Track athlete']],
  [['Cầu thủ bóng rổ', 'Basketball player'], ['Vận động viên cầu lông', 'Badminton player']],
  [['Người leo núi', 'Mountaineer'], ['Vận động viên nhảy dù', 'Skydiver']],

  // Leaders and legends
  [['Thị trưởng', 'Mayor'], ['Tổ trưởng dân phố', 'Neighborhood leader']],
  [['Tổng thống', 'President'], ['Đại sứ', 'Ambassador']],
  [['Vua', 'King'], ['Hoàng hậu', 'Queen']],
  [['Hiệp sĩ', 'Knight'], ['Cướp biển', 'Pirate']],
])
