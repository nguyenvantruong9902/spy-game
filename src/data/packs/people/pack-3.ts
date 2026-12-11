import { definePack } from '../define'

// The roles people take: at school, in a team, on the road, in court and at each stage of life.
// Each inner list is a group close in meaning: agents get one of them, the spy gets another.
// Every group is a pair: the same kind of thing with one clear difference (Lớp trưởng / Lớp phó),
// never just the same topic (Lớp trưởng / Giám thị) and never the same thing twice.
export default definePack('people-3', [
  // School and class
  [['Lớp trưởng', 'Class monitor'], ['Lớp phó', 'Vice class monitor']],
  [['Bí thư chi đoàn', 'Youth union secretary'], ['Thủ quỹ lớp', 'Class treasurer']],
  [['Đội cờ đỏ', 'Hall monitor'], ['Giám thị', 'School supervisor']],
  [['Học sinh lưu ban', 'Held-back student'], ['Học sinh nhảy lớp', 'Grade skipper']],
  [['Thủ khoa', 'Top exam scorer'], ['Thí sinh đỗ vớt', 'Student who barely passed']],
  [['Tân sinh viên', 'Freshman'], ['Cựu sinh viên', 'Alumnus']],
  [['Du học sinh', 'Student abroad'], ['Lao động xuất khẩu', 'Overseas worker']],
  [['Thí sinh', 'Contestant'], ['Giám khảo', 'Contest judge']],

  // Teams and crowds
  [['Trưởng nhóm', 'Team leader'], ['Người thuyết trình', 'Presenter']],
  [['Chủ nhiệm câu lạc bộ', 'Club president'], ['Hội viên', 'Club member']],
  [['Quán quân', 'Champion'], ['Á quân', 'Runner-up']],
  [['Khán giả', 'Audience member'], ['Thính giả', 'Radio listener']],
  [['Người bản xứ', 'Native local'], ['Người mới chuyển đến', 'Newcomer to town']],
  [['Người sáng lập', 'Founder'], ['Cổ đông', 'Shareholder']],
  [['Chủ tiệc', 'Party host'], ['Khách không mời', 'Party crasher']],
  [['Người tổ chức', 'Organizer'], ['Người tham gia', 'Participant']],
  [['Người qua đường', 'Passerby'], ['Người hiếu kỳ', 'Onlooker']],
  [['Người đại diện', 'Representative'], ['Người phát ngôn', 'Spokesperson']],

  // On the road and far from home
  [['Hành khách', 'Passenger'], ['Người đi nhờ xe', 'Hitchhiker']],
  [['Người đi bộ', 'Pedestrian'], ['Người đi xe đạp', 'Bike rider']],
  [['Khách du lịch', 'Tourist'], ['Dân phượt', 'Backpacker']],
  [['Khách Tây', 'Western tourist'], ['Việt kiều', 'Overseas Vietnamese']],
  [['Người nhập cư', 'Immigrant'], ['Người tị nạn', 'Refugee']],
  [['Dân thành phố', 'City folk'], ['Dân quê', 'Country folk']],
  [['Người miền Bắc', 'Northerner'], ['Người miền Nam', 'Southerner']],
  [['Người xa quê', 'Person far from home'], ['Người hồi hương', 'Returnee']],

  // Giving and needing help
  [['Tình nguyện viên', 'Volunteer'], ['Nhà hảo tâm', 'Benefactor']],
  [['Người hiến tạng', 'Organ donor'], ['Người chờ ghép tạng', 'Transplant patient']],
  [['Nhà tài trợ', 'Sponsor'], ['Người gây quỹ', 'Fundraiser']],
  [['Người ăn xin', 'Beggar'], ['Người vô gia cư', 'Homeless person']],
  [['Người khiếm thị', 'Blind person'], ['Người khiếm thính', 'Deaf person']],
  [['Người sống sót', 'Survivor'], ['Người mất tích', 'Missing person']],
  [['Cựu chiến binh', 'Veteran'], ['Thương binh', 'Wounded veteran']],

  // Law, money and votes
  [['Nhân chứng', 'Witness'], ['Nghi phạm', 'Suspect']],
  [['Nạn nhân', 'Victim'], ['Con tin', 'Hostage']],
  [['Bị cáo', 'Defendant'], ['Nguyên đơn', 'Plaintiff']],
  [['Tù nhân', 'Prisoner'], ['Kẻ bị truy nã', 'Wanted fugitive']],
  [['Người thừa kế', 'Heir'], ['Người giám hộ', 'Guardian']],
  [['Chủ nợ', 'Creditor'], ['Con nợ', 'Debtor']],
  [['Cử tri', 'Voter'], ['Ứng cử viên', 'Candidate']],

  // Stages of life
  [['Trẻ vị thành niên', 'Minor'], ['Người trưởng thành', 'Adult']],
  [['Thần đồng', 'Child prodigy'], ['Thiên tài', 'Genius']],
  [['Trẻ mồ côi', 'Orphan'], ['Trẻ lang thang', 'Street kid']],
  [['Người độc thân', 'Single person'], ['Người mới cưới', 'Newlywed']],
  [['Góa phụ', 'Widow'], ['Người ly hôn', 'Divorcee']],
  [['Người mới ra trường', 'Fresh graduate'], ['Người tìm việc', 'Job seeker']],
  [['Người làm thuê', 'Hired hand'], ['Người tự làm chủ', 'Self-employed person']],
  [['Người làm tự do', 'Freelancer'], ['Người làm thêm', 'Part-timer']],
  [['Người nội trợ', 'Homemaker'], ['Người làm việc tại nhà', 'Remote worker']],
  [['Người về hưu', 'Retiree'], ['Người thất nghiệp', 'Unemployed person']],
])
