import { definePack } from '../define'

// Each inner list is a group of sports close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Đi làm / Đi học),
// never just the same topic (Đi làm / Đổ xăng) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('sports-1', [
  // Ball games
  [['Bóng đá', 'Soccer'], ['Bóng đá trong nhà', 'Futsal']],
  [['Bóng chuyền', 'Volleyball'], ['Cầu mây', 'Sepak takraw']],
  [['Bóng chuyền bãi biển', 'Beach volleyball'], ['Bóng đá bãi biển', 'Beach soccer']],
  [['Bóng ném', 'Handball'], ['Bóng nước', 'Water polo']],
  [['Bóng bầu dục', 'Rugby'], ['Bóng chày', 'Baseball']],
  [['Khúc côn cầu', 'Ice hockey'], ['Polo', 'Polo']],
  [['Golf', 'Golf'], ['Bi-a', 'Billiards']],
  [['Bowling', 'Bowling'], ['Bi sắt', 'Petanque']],

  // Rackets
  [['Cầu lông', 'Badminton'], ['Bóng bàn', 'Table tennis']],
  [['Quần vợt', 'Tennis'], ['Pickleball', 'Pickleball']],

  // Water
  [['Bơi lội', 'Swimming'], ['Lặn biển', 'Scuba diving']],
  [['Nhảy cầu', 'Diving'], ['Bơi nghệ thuật', 'Artistic swimming']],
  [['Lướt sóng', 'Surfing'], ['Lướt ván diều', 'Kitesurfing']],
  [['Chèo thuyền kayak', 'Kayaking'], ['Chèo SUP', 'Paddleboarding']],
  [['Đua thuyền', 'Boat racing'], ['Chèo thuyền buồm', 'Sailing']],

  // Wheels and engines
  [['Mô tô nước', 'Jet skiing'], ['Đua mô tô', 'Motorcycle racing']],
  [['Đua xe F1', 'Formula 1'], ['Đua xe kart', 'Go-kart']],
  [['Đua xe địa hình', 'Off-road racing'], ['Đạp xe địa hình', 'Mountain biking']],
  [['Đạp xe', 'Cycling'], ['Đua xe đạp', 'Bike race']],
  [['Xe đạp BMX', 'BMX'], ['Trượt ván', 'Skateboarding']],
  [['Trượt patin', 'Roller skating'], ['Trượt băng', 'Ice skating']],
  [['Trượt tuyết', 'Skiing'], ['Trượt ván tuyết', 'Snowboarding']],

  // Outdoors and heights
  [['Leo núi', 'Mountain climbing'], ['Leo vách đá', 'Rock climbing']],
  [['Đi bộ đường dài', 'Hiking'], ['Cắm trại', 'Camping']],
  [['Nhảy dù', 'Skydiving'], ['Dù lượn', 'Paragliding']],
  [['Nhảy bungee', 'Bungee jumping'], ['Đu dây zipline', 'Zipline']],
  [['Cưỡi ngựa', 'Horse riding'], ['Đua ngựa', 'Horse racing']],

  // Martial arts and combat
  [['Karate', 'Karate'], ['Taekwondo', 'Taekwondo']],
  [['Judo', 'Judo'], ['Đấu vật', 'Wrestling']],
  [['Võ cổ truyền', 'Traditional martial arts'], ['Vovinam', 'Vovinam']],
  [['Quyền Anh', 'Boxing'], ['Kickboxing', 'Kickboxing']],
  [['Muay Thái', 'Muay Thai'], ['Võ tổng hợp', 'MMA']],
  [['Đấu kiếm', 'Fencing'], ['Kiếm đạo', 'Kendo']],
  [['Vịnh Xuân quyền', 'Wing Chun'], ['Thái cực quyền', 'Tai chi']],

  // Track and field
  [['Chạy bộ', 'Jogging'], ['Chạy marathon', 'Marathon']],
  [['Chạy nước rút', 'Sprint'], ['Chạy vượt rào', 'Hurdles']],
  [['Nhảy cao', 'High jump'], ['Nhảy sào', 'Pole vault']],
  [['Nhảy xa', 'Long jump'], ['Nhảy ba bước', 'Triple jump']],
  [['Ném lao', 'Javelin'], ['Ném đĩa', 'Discus']],
  [['Đẩy tạ', 'Shot put'], ['Ném búa', 'Hammer throw']],
  [['Ba môn phối hợp', 'Triathlon'], ['Hai môn phối hợp', 'Biathlon']],

  // Aiming
  [['Bắn cung', 'Archery'], ['Phi tiêu', 'Darts']],
  [['Bắn súng thể thao', 'Sport shooting'], ['Bắn súng sơn', 'Paintball']],

  // Fitness
  [['Cử tạ', 'Weightlifting'], ['Thể hình', 'Bodybuilding']],
  [['Hít đất', 'Push-ups'], ['Gập bụng', 'Sit-ups']],
  [['Plank', 'Plank'], ['Giãn cơ', 'Stretching']],
  [['Yoga', 'Yoga'], ['Pilates', 'Pilates']],
  [['Thể dục dụng cụ', 'Gymnastics'], ['Thể dục nhịp điệu', 'Aerobics']],

  // Dance
  [['Breakdance', 'Breakdance'], ['Nhảy hip hop', 'Hip hop dance']],
  [['Khiêu vũ thể thao', 'Dancesport'], ['Múa ba lê', 'Ballet']],
])
