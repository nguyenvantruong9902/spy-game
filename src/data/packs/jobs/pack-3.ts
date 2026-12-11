import { definePack } from '../define'

// Even more jobs. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Bác sĩ / Y tá),
// never just the same topic (Bác sĩ / Ống nghe) and never the same thing twice (two names for one job).
export default definePack('jobs-3', [
  // Health
  [['Bác sĩ da liễu', 'Dermatologist'], ['Bác sĩ tâm thần', 'Psychiatrist']],
  [['Bác sĩ mắt', 'Ophthalmologist'], ['Thợ cắt kính', 'Optician']],
  [['Bác sĩ gây mê', 'Anesthesiologist'], ['Điều dưỡng trưởng', 'Head nurse']],
  [['Kỹ thuật viên xét nghiệm', 'Lab technician'], ['Kỹ thuật viên X-quang', 'Radiographer']],

  // Beauty and fitness
  [['Thợ làm móng', 'Manicurist'], ['Thợ nối mi', 'Eyelash technician']],
  [['Nhân viên massage', 'Massage therapist'], ['Thợ cắt tóc nam', 'Barber']],
  [['Huấn luyện viên cá nhân', 'Personal trainer'], ['Vận động viên cử tạ', 'Weightlifter']],
  [['Giáo viên yoga', 'Yoga teacher'], ['Giáo viên dạy nhảy', 'Dance teacher']],

  // Street sellers and shops
  [['Người bán bánh mì', 'Banh mi seller'], ['Người bán xôi', 'Sticky rice seller']],
  [['Người bán kem', 'Ice cream seller'], ['Người bán trà đá', 'Iced tea seller']],
  [['Người bán vé số', 'Lottery seller'], ['Người bán báo', 'Newspaper seller']],
  [['Nhân viên siêu thị', 'Supermarket clerk'], ['Chủ tiệm tạp hóa', 'Grocer']],

  // Restaurant
  [['Quản lý nhà hàng', 'Restaurant manager'], ['Nhân viên đón khách', 'Host']],
  [['Phụ bếp', 'Kitchen assistant'], ['Người rửa bát', 'Dishwasher']],

  // Factory, port and warehouse
  [['Lái xe cẩu', 'Crane operator'], ['Lái máy xúc', 'Excavator operator']],
  [['Tài xế xe container', 'Container truck driver'], ['Nhân viên giao nhận', 'Logistics coordinator']],
  [['Công nhân bến cảng', 'Dock worker'], ['Thợ đóng tàu', 'Shipbuilder']],
  [['Nhân viên kho', 'Warehouse worker'], ['Công nhân nhà máy', 'Factory worker']],
  [['Công nhân may', 'Garment worker'], ['Thợ lắp ráp điện tử', 'Electronics assembler']],
  [['Công nhân vệ sinh môi trường', 'Street sweeper'], ['Người thu gom ve chai', 'Scrap collector']],

  // Tech and design
  [['Quản trị mạng', 'Network administrator'], ['Nhân viên lắp đặt internet', 'Internet installer']],
  [['Kỹ sư AI', 'AI engineer'], ['Kỹ sư robot', 'Robotics engineer']],
  [['Nhà phát triển game', 'Game developer'], ['Nhà thiết kế UX', 'UX designer']],
  [['Nhà thiết kế nội thất', 'Interior designer'], ['Kiến trúc sư cảnh quan', 'Landscape architect']],
  [['Thầy bói', 'Fortune teller'], ['Thầy phong thủy', 'Feng shui master']],

  // Science
  [['Nhà khí tượng học', 'Meteorologist'], ['Nhà hải dương học', 'Oceanographer']],
  [['Nhà địa chất', 'Geologist'], ['Nhà thám hiểm', 'Explorer']],

  // Media and shows
  [['Thợ chụp ảnh cưới', 'Wedding photographer'], ['Người tổ chức đám cưới', 'Wedding planner']],
  [['Người dựng phim', 'Video editor'], ['Nhà sản xuất phim', 'Film producer']],
  [['Nhà phê bình phim', 'Film critic'], ['Bình luận viên thể thao', 'Sports commentator']],
  [['Blogger du lịch', 'Travel blogger'], ['Người viết quảng cáo', 'Copywriter']],
  [['Diễn viên hài', 'Comedian'], ['Diễn viên kịch', 'Stage actor']],
  [['Nghệ sĩ xiếc', 'Circus performer'], ['Nghệ nhân múa rối', 'Puppeteer']],
  [['Ca sĩ opera', 'Opera singer'], ['Nghệ sĩ piano', 'Pianist']],
  [['Tay trống', 'Drummer'], ['Nghệ sĩ guitar', 'Guitarist']],

  // Sports
  [['Vận động viên bóng chuyền', 'Volleyball player'], ['Vận động viên quần vợt', 'Tennis player']],
  [['Vận động viên đua xe đạp', 'Cyclist'], ['Nài ngựa', 'Jockey']],
  [['Người nhặt bóng', 'Ball boy'], ['Caddie', 'Golf caddie']],

  // Uniforms
  [['Cảnh sát cơ động', 'Riot police'], ['Cảnh sát chìm', 'Undercover cop']],
  [['Lính biên phòng', 'Border guard'], ['Người gác hải đăng', 'Lighthouse keeper']],
  [['Phi công trực thăng', 'Helicopter pilot'], ['Phi công chiến đấu', 'Fighter pilot']],
  [['Bộ trưởng', 'Minister'], ['Đại biểu quốc hội', 'Member of parliament']],

  // Stories and history
  [['Hoàng tử', 'Prince'], ['Công chúa', 'Princess']],
  [['Phù thủy', 'Witch'], ['Pháp sư', 'Wizard']],
  [['Ninja', 'Ninja'], ['Samurai', 'Samurai']],
  [['Lính La Mã', 'Roman soldier'], ['Võ sĩ giác đấu', 'Gladiator']],
  [['Cao bồi', 'Cowboy'], ['Thợ săn tiền thưởng', 'Bounty hunter']],

  // Farm and children
  [['Người trồng lúa', 'Rice farmer'], ['Người trồng hoa', 'Flower grower']],
  [['Người chăn cừu', 'Shepherd'], ['Người chăn vịt', 'Duck herder']],
  [['Giáo viên giáo dục đặc biệt', 'Special education teacher'], ['Người trông trẻ', 'Babysitter']],
])
