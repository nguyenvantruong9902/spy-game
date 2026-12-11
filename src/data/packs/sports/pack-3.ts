import { definePack } from '../define'

// Sports terms: match moments, team roles, competitions, medals and gear.
// Each inner list is a group close in meaning: agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Đi làm / Đi học),
// never just the same topic (Đi làm / Đổ xăng) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('sports-3', [
  // On the pitch
  [['Phạt đền', 'Penalty kick'], ['Đá phạt', 'Free kick']],
  [['Phạt góc', 'Corner kick'], ['Ném biên', 'Throw-in']],
  [['Thẻ vàng', 'Yellow card'], ['Thẻ đỏ', 'Red card']],
  [['Việt vị', 'Offside'], ['Phạm lỗi', 'Foul']],
  [['Bàn thắng vàng', 'Golden goal'], ['Loạt sút luân lưu', 'Penalty shootout']],
  [['Hiệp phụ', 'Extra time'], ['Bù giờ', 'Stoppage time']],
  [['Hat-trick', 'Hat-trick'], ['Cú đúp', 'Brace']],
  [['Đánh đầu', 'Header'], ['Xe đạp chổng ngược', 'Bicycle kick']],
  [['Lốp bóng', 'Chip shot'], ['Sút xa', 'Long shot']],
  [['Rê bóng', 'Dribbling'], ['Chuyền bóng', 'Passing']],
  [['Pha cứu thua', 'Goalkeeper save'], ['Pha phá bóng', 'Clearance']],
  [['Phản lưới nhà', 'Own goal'], ['Bàn thắng bị từ chối', 'Disallowed goal']],
  [['Lội ngược dòng', 'Comeback win'], ['Giữ sạch lưới', 'Clean sheet']],
  [['Thắng đậm', 'Big win'], ['Thắng sát nút', 'Narrow win']],

  // Other courts
  [['Giao bóng', 'Serve'], ['Đập bóng', 'Smash']],
  [['Ném rổ', 'Shooting a basket'], ['Úp rổ', 'Slam dunk']],
  [['Đánh đơn', 'Singles'], ['Đánh đôi', 'Doubles']],

  // Team and roles
  [['Thủ môn', 'Goalkeeper'], ['Hậu vệ', 'Defender']],
  [['Tiền đạo', 'Striker'], ['Tiền vệ', 'Midfielder']],
  [['Đội trưởng', 'Team captain'], ['Đội phó', 'Vice-captain']],
  [['Cầu thủ dự bị', 'Substitute'], ['Cầu thủ đá chính', 'Starting player']],
  [['Đội chủ nhà', 'Home team'], ['Đội khách', 'Away team']],
  [['Tân binh', 'Rookie'], ['Lão tướng', 'Veteran player']],

  // Competitions
  [['Vòng bảng', 'Group stage'], ['Vòng loại trực tiếp', 'Knockout stage']],
  [['Bán kết', 'Semifinal'], ['Chung kết', 'Final']],
  [['Tứ kết', 'Quarterfinal'], ['Vòng 1/8', 'Round of 16']],
  [['Thăng hạng', 'Promotion'], ['Xuống hạng', 'Relegation']],
  [['Hội thao công ty', 'Company sports day'], ['Hội thao trường', 'School sports day']],
  [['Lễ khai mạc', 'Opening ceremony'], ['Lễ bế mạc', 'Closing ceremony']],
  [['Trận giao hữu', 'Friendly match'], ['Trận derby', 'Derby match']],
  [['Bốc thăm chia bảng', 'Group draw'], ['Tung đồng xu chọn sân', 'Coin toss']],
  [['Thi đấu đồng đội', 'Team event'], ['Thi đấu cá nhân', 'Individual event']],
  [['Doping', 'Doping'], ['Dàn xếp tỷ số', 'Match-fixing']],

  // Winning
  [['Huy chương vàng', 'Gold medal'], ['Huy chương bạc', 'Silver medal']],
  [['Huy chương đồng', 'Bronze medal'], ['Giải khuyến khích', 'Consolation prize']],
  [['Cúp vô địch', 'Trophy'], ['Vòng nguyệt quế', 'Laurel wreath']],
  [['Kỷ lục thế giới', 'World record'], ['Kỷ lục quốc gia', 'National record']],
  [['Đi bão', 'Street celebration after a win'], ['Ăn mừng bàn thắng', 'Goal celebration']],

  // Gear
  [['Găng tay thủ môn', 'Goalkeeper gloves'], ['Găng tay quyền Anh', 'Boxing gloves']],
  [['Bọc ống đồng', 'Shin guards'], ['Bó gối', 'Knee brace']],
  [['Giày đá bóng', 'Soccer cleats'], ['Giày bóng rổ', 'Basketball shoes']],
  [['Vợt bóng bàn', 'Ping-pong paddle'], ['Vợt pickleball', 'Pickleball paddle']],
  [['Quả bóng rổ', 'A basketball'], ['Quả bóng chuyền', 'A volleyball']],
  [['Gậy bi-a', 'Billiard cue'], ['Gậy khúc côn cầu', 'Hockey stick']],
  [['Bàn bóng bàn', 'Ping-pong table'], ['Bàn bi lắc', 'Foosball table']],
  [['Khung thành', 'Soccer goal'], ['Rổ bóng rổ', 'Basketball hoop']],
  [['Bao cát', 'Punching bag'], ['Đích đấm', 'Focus mitts']],
  [['Áo đấu sân nhà', 'Home kit'], ['Áo đấu sân khách', 'Away kit']],
  [['Dây kháng lực', 'Resistance band'], ['Con lăn tập bụng', 'Ab roller']],
  [['Thảm tập yoga', 'Yoga mat'], ['Bóng tập yoga', 'Exercise ball']],
])
