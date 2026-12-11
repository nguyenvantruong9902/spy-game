import { definePack } from '../define'

// Out and about: errands, traffic, going out. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Đi làm / Đi học),
// never just the same topic (Đi làm / Đổ xăng) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('daily-4', [
  // Banks and paperwork
  [['Đi ngân hàng', 'Going to the bank'], ['Đi bưu điện', 'Going to the post office']],
  [['Mở tài khoản', 'Opening an account'], ['Gửi tiết kiệm', 'Making a deposit']],
  [['Làm thẻ ATM', 'Getting an ATM card'], ['Làm căn cước', 'Getting an ID card']],
  [['Làm hộ chiếu', 'Getting a passport'], ['Xin visa', 'Applying for a visa']],
  [['Công chứng giấy tờ', 'Notarizing documents'], ['Đăng ký tạm trú', 'Registering residence']],
  [['Gửi hàng', 'Sending a parcel'], ['Gửi thư', 'Mailing a letter']],

  // Vehicles and traffic
  [['Thi bằng lái', 'Driving test'], ['Học lái xe', 'Driving lessons']],
  [['Đăng kiểm xe', 'Vehicle inspection'], ['Đăng ký xe', 'Registering a vehicle']],
  [['Rửa xe máy', 'Washing the bike'], ['Sửa xe', 'Repairing the bike']],
  [['Thay dầu xe', 'Oil change'], ['Bơm lốp', 'Pumping up tires']],
  [['Vượt đèn đỏ', 'Running a red light'], ['Đi ngược chiều', 'Driving the wrong way']],
  [['Leo vỉa hè', 'Riding on the sidewalk'], ['Quay đầu xe', 'Making a U-turn']],
  [['Va quẹt xe', 'Fender bender'], ['Ngã xe', 'Falling off the bike']],

  // Getting around
  [['Đi taxi', 'Taking a taxi'], ['Đi xe ôm', 'Taking a motorbike taxi']],
  [['Đi tàu hỏa', 'Taking the train'], ['Đi tàu điện', 'Riding the metro']],
  [['Đi máy bay', 'Flying'], ['Bắt xe khách', 'Catching a coach']],
  [['Đi phà', 'Taking the ferry'], ['Đi đò', 'Taking a small boat']],
  [['Hỏi đường', 'Asking for directions'], ['Xem bản đồ', 'Checking the map']],
  [['Lạc đường', 'Getting lost'], ['Đi nhầm đường', 'Taking a wrong turn']],
  [['Trú mưa', 'Sheltering from rain'], ['Mặc áo mưa', 'Putting on a raincoat']],
  [['Lội nước', 'Wading through floodwater'], ['Đội nắng', 'Riding in the hot sun']],

  // Clinic and pharmacy
  [['Lấy số khám', 'Getting a queue number'], ['Chờ khám bệnh', 'Waiting to see the doctor']],
  [['Mua thuốc', 'Buying medicine'], ['Đo huyết áp', 'Checking blood pressure']],

  // Pampering
  [['Gội đầu ngoài tiệm', 'Salon hair wash'], ['Đi massage', 'Getting a massage']],
  [['Đi spa', 'Going to the spa'], ['Đi xông hơi', 'Sauna session']],

  // Shopping and paying
  [['Thử quần áo', 'Trying on clothes'], ['Đổi size', 'Exchanging for another size']],
  [['Tích điểm', 'Collecting points'], ['Dùng mã giảm giá', 'Using a coupon']],
  [['Quẹt thẻ', 'Paying by card'], ['Trả tiền mặt', 'Paying cash']],
  [['Trả góp', 'Paying in installments'], ['Mua chịu', 'Buying on credit']],
  [['Bị lừa', 'Getting scammed'], ['Mua phải hàng giả', 'Buying a fake']],

  // Eating out
  [['Đi ăn quán', 'Eating out'], ['Đi ăn buffet', 'Going to a buffet']],
  [['Ăn vỉa hè', 'Street eating'], ['Ăn vặt cổng trường', 'Snacks at the school gate']],
  [['Ngồi trà đá vỉa hè', 'Sidewalk iced tea'], ['Ngồi cà phê bệt', 'Sidewalk coffee']],
  [['Xin thêm đá', 'Asking for more ice'], ['Gọi món', 'Ordering food']],
  [['Xin hóa đơn', 'Asking for a receipt'], ['Tính tiền', 'Asking for the bill']],
  [['Chia tiền', 'Splitting the bill'], ['Bao cả bàn', 'Treating everyone']],

  // Shows, outings and sport
  [['Đi xem phim', 'Going to the movies'], ['Đi xem kịch', 'Going to a play']],
  [['Đi xem ca nhạc', 'Going to a live show'], ['Xem bóng đá ở sân', 'Watching a match at the stadium']],
  [['Đi sở thú', 'Going to the zoo'], ['Đi khu vui chơi', 'Going to an amusement park']],
  [['Đi bảo tàng', 'Visiting a museum'], ['Đi triển lãm', 'Visiting an exhibition']],
  [['Tập thể dục ở công viên', 'Exercising in the park'], ['Đi bơi', 'Going swimming']],
  [['Đá bóng với bạn', 'Playing football with friends'], ['Đánh cầu lông ngoài ngõ', 'Badminton in the alley']],

  // Community and visits
  [['Đi họp tổ dân phố', 'Neighborhood meeting'], ['Đi bầu cử', 'Voting in an election']],
  [['Đi thăm người ốm', 'Visiting a sick friend'], ['Đi thăm em bé mới sinh', 'Visiting a newborn']],
  [['Đi đám tang', 'Attending a funeral'], ['Đi tảo mộ', 'Tending family graves']],
  [['Đi liên hoan công ty', 'Company party'], ['Đi họp lớp', 'Class reunion']],
  [['Đi team building', 'Team building trip'], ['Đi dã ngoại', 'Going on a picnic']],
  [['Gặp người quen', 'Bumping into someone you know'], ['Chào hỏi hàng xóm', 'Greeting the neighbors']],

  // Luck on the street
  [['Nhặt được tiền', 'Finding money on the street'], ['Trúng số', 'Winning the lottery']],
  [['Bị móc túi', 'Getting pickpocketed'], ['Bị giật điện thoại', 'Phone snatching']],
])
