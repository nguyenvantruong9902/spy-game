import { definePack } from '../define'

// Customers, players, people online, people of faith, and characters from stories and old times.
// Each inner list is a group close in meaning: agents get one of them, the spy gets another.
// Every group is a pair: the same kind of thing with one clear difference (Ni cô / Nữ tu),
// never just the same topic (Ni cô / Tràng hạt) and never the same thing twice.
export default definePack('people-4', [
  // Customers
  [['Khách VIP', 'VIP customer'], ['Khách vãng lai', 'Walk-in customer']],
  [['Khách mua sỉ', 'Wholesale buyer'], ['Khách mua lẻ', 'Retail buyer']],
  [['Khách khó tính', 'Fussy customer'], ['Khách boom hàng', 'No-show buyer']],
  [['Khách hàng thân thiết', 'Loyalty member'], ['Khách hàng tiềm năng', 'Prospective customer']],
  [['Bệnh nhân nội trú', 'Inpatient'], ['Bệnh nhân ngoại trú', 'Outpatient']],
  [['Chủ hộ', 'Head of household'], ['Người ở nhờ', 'Lodger']],
  [['Đại gia', 'Tycoon'], ['Thiếu gia', 'Rich kid']],

  [['Người mượn đồ', 'Borrower'], ['Người cho mượn', 'Lender']],
  [['Người mua bảo hiểm', 'Policyholder'], ['Người thụ hưởng', 'Beneficiary']],
  [['Người được đề cử', 'Nominee'], ['Người đoạt giải', 'Award winner']],

  // Players
  [['Đồng đội', 'Teammate'], ['Đối thủ', 'Opponent']],
  [['Kẻ gian lận', 'Cheater'], ['Người chơi xấu', 'Dirty player']],
  [['Người thua cuộc', 'Loser'], ['Người bỏ cuộc', 'Quitter']],
  [['Nhà cái', 'House (banker)'], ['Con bạc', 'Gambler']],
  [['Ngựa ô', 'Dark horse'], ['Ứng viên sáng giá', 'Favorite to win']],
  [['Người đi trốn', 'Hider'], ['Người đi tìm', 'Seeker']],
  [['Người gánh team', 'Team carrier'], ['Kẻ phá game', 'Game troll']],
  [['Người dẫn đầu', 'Front-runner'], ['Người về bét', 'Last-place finisher']],
  [['Người ra câu đố', 'Riddle giver'], ['Người giải đố', 'Puzzle solver']],
  [['Người bấm giờ', 'Timekeeper'], ['Người ghi điểm', 'Scorekeeper']],

  // Online
  [['Quản trị viên nhóm', 'Group admin'], ['Thành viên nhóm', 'Group member']],
  [['Người theo dõi', 'Follower'], ['Người đăng ký kênh', 'Channel subscriber']],
  [['Người bình luận dạo', 'Random commenter'], ['Người đọc lướt', 'Lurker']],
  [['Người đăng bài', 'Original poster'], ['Người chia sẻ lại', 'Resharer']],
  [['Kẻ mạo danh', 'Impersonator'], ['Kẻ quấy rối', 'Harasser']],

  // Faith
  [['Phật tử', 'Buddhist follower'], ['Giáo dân', 'Catholic parishioner']],
  [['Ni cô', 'Buddhist nun'], ['Nữ tu', 'Catholic nun']],
  [['Người hành hương', 'Pilgrim'], ['Người ẩn tu', 'Hermit']],
  [['Nhà tiên tri', 'Prophet'], ['Nhà ngoại cảm', 'Psychic']],

  // Heroes, villains and legends
  [['Siêu anh hùng', 'Superhero'], ['Người hùng đời thường', 'Everyday hero']],
  [['Kẻ phản bội', 'Traitor'], ['Kẻ chỉ điểm', 'Informant']],
  [['Kẻ đồng lõa', 'Accomplice'], ['Kẻ chủ mưu', 'Mastermind']],
  [['Điệp viên', 'Secret agent'], ['Sát thủ', 'Assassin']],
  [['Tên cướp', 'Robber'], ['Kẻ bắt cóc', 'Kidnapper']],
  [['Thiên thần', 'Angel'], ['Ác quỷ', 'Devil']],
  [['Người khổng lồ', 'Giant'], ['Người tí hon', 'Tiny person']],
  [['Người ngoài hành tinh', 'Alien'], ['Người du hành thời gian', 'Time traveler']],
  [['Ngọc Hoàng', 'Jade Emperor'], ['Thiên Lôi', 'Thunder god']],
  [['Thần Chết', 'Grim Reaper'], ['Diêm Vương', 'King of Hell']],
  [['Ông Tơ', 'Old man of marriage threads'], ['Bà Nguyệt', 'Moon matchmaker lady']],

  // Old times
  [['Thái giám', 'Eunuch'], ['Cung nữ', 'Palace maid']],
  [['Thái hậu', 'Queen mother'], ['Phi tần', 'Royal concubine']],
  [['Tể tướng', 'Chancellor'], ['Quân sư', 'Strategist']],
  [['Quan tham', 'Corrupt mandarin'], ['Quan thanh liêm', 'Honest mandarin']],
  [['Thư sinh', 'Young scholar'], ['Trạng nguyên', 'Top laureate']],
  [['Kiếm khách', 'Swordsman'], ['Đại hiệp', 'Martial hero']],
  [['Thầy đồ', 'Village teacher'], ['Thầy lang', 'Village healer']],
  [['Mõ làng', 'Village crier'], ['Lý trưởng', 'Village chief']],
  [['Sứ giả', 'Envoy'], ['Người đưa tin', 'Messenger']],
  [['Địa chủ', 'Feudal landowner'], ['Tá điền', 'Tenant farmer']],
])
