import { definePack } from '../define'

// Life moments, big and small. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Đi làm / Đi học),
// never just the same topic (Đi làm / Đổ xăng) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('daily-2', [
  // Tet and family
  [['Gói bánh chưng', 'Wrapping chung cakes'], ['Dọn nhà đón Tết', 'Tet cleaning']],
  [['Chúc Tết', 'Tet greetings'], ['Đi chùa đầu năm', 'New Year pagoda visit']],
  [['Mừng tuổi', 'Giving lucky money'], ['Mừng cưới', 'Wedding gift money']],
  [['Về quê', 'Visiting hometown'], ['Thăm ông bà', 'Visiting grandparents']],
  [['Thắp hương', 'Burning incense'], ['Cúng rằm', 'Full moon offering']],
  [['Xem bói', 'Fortune telling'], ['Xin xăm', 'Drawing a fortune stick']],

  // Celebrations
  [['Thổi nến', 'Blowing out candles'], ['Hát chúc mừng sinh nhật', 'Singing happy birthday']],
  [['Mở quà', 'Opening presents'], ['Gói quà', 'Wrapping presents']],
  [['Ăn tân gia', 'Housewarming'], ['Đi ăn cưới', 'Attending a wedding']],
  [['Chụp ảnh cưới', 'Wedding photoshoot'], ['Chụp ảnh kỷ yếu', 'Yearbook photoshoot']],

  // Love
  [['Hẹn hò', 'Going on a date'], ['Tỏ tình', 'Confessing love']],
  [['Đám hỏi', 'Engagement ceremony'], ['Cầu hôn', 'Proposing']],
  [['Chia tay', 'Breaking up'], ['Cãi nhau', 'Arguing']],

  // Going out
  [['Đi nhậu', 'Drinking with friends'], ['Đi chơi đêm', 'Night out']],
  [['Đi cà phê', 'Hanging out at a cafe'], ['Tụ tập ăn vặt', 'Snack gathering']],

  // Home
  [['Chuyển nhà', 'Moving house'], ['Sửa nhà', 'Home renovation']],
  [['Thuê trọ', 'Renting a room'], ['Tìm phòng trọ', 'Room hunting']],
  [['Hàng xóm ồn ào', 'Noisy neighbors'], ['Chó sủa đêm', 'Dog barking at night']],

  // Work
  [['Phỏng vấn xin việc', 'Job interview'], ['Viết CV', 'Writing a CV']],
  [['Nhận lương', 'Payday'], ['Nhận thưởng Tết', 'Getting a Tet bonus']],
  [['Được tăng lương', 'Getting a raise'], ['Được thăng chức', 'Getting promoted']],
  [['Bị sếp mắng', 'Getting scolded by the boss'], ['Bị trừ lương', 'Getting your pay docked']],
  [['Xin nghỉ phép', 'Asking for leave'], ['Nghỉ việc', 'Quitting a job']],

  // School
  [['Thi đại học', 'University entrance exam'], ['Xem điểm thi', 'Getting exam results']],
  [['Ngày khai giảng', 'First day of school'], ['Họp phụ huynh', 'Parent-teacher meeting']],
  [['Đi học muộn', 'Being late for class'], ['Trốn học', 'Skipping class']],
  [['Quay cóp', 'Cheating on a test'], ['Nhắc bài', 'Whispering answers']],

  // Health and looks
  [['Đi khám bệnh', "Doctor's visit"], ['Nhổ răng', 'Getting a tooth pulled']],
  [['Tiêm phòng', 'Getting vaccinated'], ['Xét nghiệm máu', 'Blood test']],
  [['Bị cảm', 'Catching a cold'], ['Bị sốt', 'Having a fever']],
  [['Đau bụng', 'Stomachache'], ['Đau đầu', 'Headache']],
  [['Say xe', 'Car sickness'], ['Say sóng', 'Seasickness']],
  [['Cắt tóc', 'Getting a haircut'], ['Nhuộm tóc', 'Dyeing hair']],
  [['Làm móng', 'Getting nails done'], ['Đắp mặt nạ', 'Applying a sheet mask']],

  // Mishaps
  [['Xe chết máy', 'Bike breakdown'], ['Hết xăng', 'Running out of gas']],
  [['Thủng lốp', 'Flat tire'], ['Tuột xích', 'Slipped bike chain']],
  [['Bị phạt giao thông', 'Traffic ticket'], ['Bị phạt nguội', 'Camera traffic fine']],
  [['Mất điện', 'Power outage'], ['Mất nước', 'Water cut']],
  [['Rớt mạng', 'Internet outage'], ['Điện thoại hết pin', 'Dead phone battery']],
  [['Quên chìa khóa', 'Forgetting your keys'], ['Quên mật khẩu', 'Forgetting a password']],
  [['Mất ví', 'Losing your wallet'], ['Quên mang ví', 'Leaving your wallet at home']],

  // Travel
  [['Đặt vé máy bay', 'Booking flights'], ['Trễ chuyến bay', 'Missing a flight']],
  [['Nhận phòng khách sạn', 'Hotel check-in'], ['Trả phòng khách sạn', 'Hotel check-out']],
  [['Ngắm hoàng hôn', 'Watching the sunset'], ['Ngắm bình minh', 'Watching the sunrise']],

  // Waiting and shopping
  [['Xếp hàng', 'Waiting in line'], ['Chen ngang', 'Cutting in line']],
  [['Chờ thang máy', 'Waiting for the elevator'], ['Chờ xe buýt', 'Waiting for the bus']],
  [['Nhận hàng', 'Receiving a package'], ['Đổi trả hàng', 'Returning an item']],

  // Social media and money
  [['Đăng ảnh', 'Posting a photo'], ['Chia sẻ bài viết', 'Sharing a post']],
  [['Thả tim', 'Liking a post'], ['Bình luận', 'Commenting']],
  [['Vay tiền', 'Borrowing money'], ['Đòi nợ', 'Collecting a debt']],
])
