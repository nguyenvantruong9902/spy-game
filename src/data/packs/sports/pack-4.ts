import { definePack } from '../define'

// More hobbies and pastimes: collecting, crafts, outdoor fun, party and trip games, pool and gym moves.
// Each inner list is a group close in meaning: agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Đi làm / Đi học),
// never just the same topic (Đi làm / Đổ xăng) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('sports-4', [
  // Collecting
  [['Sưu tầm nam châm tủ lạnh', 'Fridge magnet collecting'], ['Sưu tầm móc khóa', 'Keychain collecting']],
  [['Sưu tầm đồ cổ', 'Antique collecting'], ['Sưu tầm gốm sứ', 'Ceramics collecting']],
  [['Sưu tầm vỏ lon', 'Can collecting'], ['Sưu tầm nắp chai', 'Bottle cap collecting']],
  [['Ép lá khô', 'Pressing leaves'], ['Ép hoa khô', 'Pressing flowers']],

  // Crafts at home
  [['Làm nến thơm', 'Candle making'], ['Làm xà phòng thủ công', 'Soap making']],
  [['Làm thiệp handmade', 'Handmade card making'], ['Làm scrapbook', 'Scrapbooking']],
  [['Tranh đính đá', 'Diamond painting'], ['Tranh tô màu theo số', 'Paint by numbers']],
  [['Xâu vòng hạt', 'Bead stringing'], ['Tết dây macrame', 'Macrame']],
  [['Làm slime', 'Making slime'], ['Chơi cát động lực', 'Playing with kinetic sand']],

  // Small skills
  [['Xếp hình tangram', 'Tangram'], ['Xếp que diêm', 'Matchstick puzzles']],
  [['Tung hứng', 'Juggling'], ['Xoay bút', 'Pen spinning']],
  [['Xếp bài solitaire', 'Solitaire'], ['Dò mìn', 'Minesweeper']],

  // Outdoors
  [['Ngắm chim', 'Birdwatching'], ['Ngắm sao', 'Stargazing']],
  [['Săn mây', 'Cloud hunting'], ['Săn tuyết', 'Snow chasing']],
  [['Đốt lửa trại', 'Campfire'], ['Nướng kẹo dẻo', 'Roasting marshmallows']],
  [['Thả đèn hoa đăng', 'Floating lanterns'], ['Thả đèn trời', 'Sky lanterns']],
  [['Trượt cỏ', 'Grass sledding'], ['Trượt cát', 'Sand sledding']],
  [['Xây lâu đài cát', 'Building sandcastles'], ['Chôn mình trong cát', 'Getting buried in sand']],
  [['Tắm mưa', 'Playing in the rain'], ['Tắm sông', 'River bathing']],
  [['Ném thia lia', 'Skipping stones'], ['Thả thuyền giấy', 'Floating paper boats']],
  [['Chơi cầu trượt', 'Going down a slide'], ['Chơi nhà banh', 'Ball pit']],
  [['Đi tàu lượn siêu tốc', 'Riding a roller coaster'], ['Đi đu quay', 'Riding a Ferris wheel']],

  // Party and trip games
  [['Nối từ', 'Word chain'], ['Đuổi hình bắt chữ', 'Picture rebus']],
  [['Oẳn tù tì', 'Rock paper scissors'], ['Rút thăm', 'Drawing lots']],
  [['Bài cào', 'Three-card game'], ['Bài mậu binh', 'Chinese poker']],
  [['Mạt chược', 'Mahjong'], ['Bài tứ sắc', 'Four-color cards']],
  [['Cờ nhảy', 'Chinese checkers'], ['Cờ đam', 'Checkers']],
  [['Câu vịt', 'Duck fishing game'], ['Ném vòng cổ chai', 'Ring toss']],
  [['Truy tìm kho báu', 'Treasure hunt'], ['Giải mật thư', 'Code-breaking game']],
  [['Cướp cờ', 'Capture the flag'], ['Chạy tiếp sức', 'Relay race']],
  [['Chạy ba chân', 'Three-legged race'], ['Đua xe đạp chậm', 'Slow bike race']],
  [['Rút gỗ', 'Block tower game'], ['Xếp cốc thi', 'Cup stacking']],
  [['Thi ăn nhanh', 'Eating contest'], ['Thử thách ăn cay', 'Spicy food challenge']],
  [['Bịt mắt đoán đồ vật', 'Blindfolded object guessing'], ['Bịt mắt nếm đồ ăn', 'Blindfolded taste test']],
  [['Chơi đồ hàng', 'Playing shop'], ['Chơi trò cô giáo', 'Playing teacher']],
  [['Đánh khăng', 'Stick-tossing game'], ['Đánh đáo', 'Coin-pitching game']],
  [['Đánh trận giả', 'Playing war'], ['Bắn súng cao su', 'Shooting a slingshot']],
  [['Đánh nhau bằng gối', 'Pillow fight'], ['Đấu súng nước', 'Water gun fight']],

  // Pool and gym moves
  [['Bơi sải', 'Freestyle stroke'], ['Bơi ếch', 'Breaststroke']],
  [['Bơi ngửa', 'Backstroke'], ['Bơi bướm', 'Butterfly stroke']],
  [['Gánh tạ', 'Barbell squat'], ['Chùng chân', 'Lunge']],
  [['Đẩy ngực', 'Bench press'], ['Đẩy vai', 'Shoulder press']],
  [['Deadlift', 'Deadlift'], ['Đẩy hông', 'Hip thrust']],
  [['Kéo xô', 'Lat pulldown'], ['Chèo tạ', 'Bent-over row']],
  [['Tập tay trước', 'Bicep training'], ['Tập tay sau', 'Tricep training']],
  [['Burpee', 'Burpee'], ['Nhảy dang tay chân', 'Jumping jacks']],
  [['Nhảy hộp', 'Box jump'], ['Nhảy cóc', 'Frog jump']],
  [['Đánh dây thừng', 'Battle ropes'], ['Leo dây thừng', 'Rope climb']],
  [['Đạp xe trong nhà', 'Indoor cycling'], ['Chạy máy chạy bộ', 'Treadmill running']],
  [['Xoạc chân', 'Doing the splits'], ['Uốn cầu', 'Backbend bridge']],
])
