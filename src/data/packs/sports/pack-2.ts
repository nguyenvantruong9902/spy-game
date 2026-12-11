import { definePack } from '../define'

// Games and hobbies. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Đi làm / Đi học),
// never just the same topic (Đi làm / Đổ xăng) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('sports-2', [
  // Board and card games
  [['Cờ vua', 'Chess'], ['Cờ tướng', 'Chinese chess']],
  [['Cờ vây', 'Go'], ['Cờ caro', 'Gomoku']],
  [['Cờ cá ngựa', 'Ludo'], ['Bầu cua', 'Bau cua dice game']],
  [['Bài tiến lên', 'Tien len'], ['Bài phỏm', 'Phom']],
  [['Xì dách', 'Blackjack'], ['Poker', 'Poker']],
  [['Xổ số', 'Lottery'], ['Lô tô', 'Bingo']],

  // Folk and playground games
  [['Đánh chuyền', 'Jacks'], ['Ô ăn quan', 'Mandarin square capturing']],
  [['Bắn bi', 'Marbles'], ['Đá cầu', 'Shuttlecock kicking']],
  [['Nhảy dây', 'Rope skipping'], ['Kéo co', 'Tug of war']],
  [['Nhảy lò cò', 'Hopscotch'], ['Nhảy bao bố', 'Sack race']],
  [['Trốn tìm', 'Hide and seek'], ['Đuổi bắt', 'Tag']],
  [['Mèo đuổi chuột', 'Cat and mouse'], ['Rồng rắn lên mây', 'Dragon and snake game']],
  [['Bịt mắt bắt dê', "Blind man's buff"], ['Đập niêu', 'Pot smashing']],
  [['Leo cột mỡ', 'Greasy pole climbing'], ['Đi cà kheo', 'Stilt walking']],
  [['Đánh đu', 'Bamboo swing'], ['Bập bênh', 'Seesaw']],
  [['Thả diều', 'Kite flying'], ['Thổi bong bóng xà phòng', 'Blowing bubbles']],

  // Puzzles and party games
  [['Giải ô chữ', 'Crossword'], ['Tìm chữ', 'Word search']],
  [['Sudoku', 'Sudoku'], ['Giải mê cung', 'Maze']],
  [['Thật hay thách', 'Truth or dare'], ['Xoay chai', 'Spin the bottle']],
  [['Đoán chữ qua hành động', 'Charades'], ['Đố vui', 'Riddles']],
  [['Ma sói', 'Werewolf'], ['Bài Uno', 'Uno']],
  [['Xếp domino', 'Domino toppling'], ['Xếp tháp bài', 'Card tower building']],

  // Video games and arcade
  [['Game bắn súng', 'Shooter game'], ['Bắn cá', 'Fish shooting game']],
  [['Game đua xe', 'Racing game'], ['Game đối kháng', 'Fighting game']],
  [['Game nhập vai', 'RPG'], ['Game kinh dị', 'Horror game']],
  [['Gắp thú', 'Claw machine'], ['Khúc côn cầu bàn', 'Air hockey']],
  [['Máy nhảy', 'Dance machine'], ['Hát karaoke', 'Singing karaoke']],

  // Music and dance
  [['Chơi đàn guitar', 'Playing guitar'], ['Chơi đàn ukulele', 'Playing ukulele']],
  [['Chơi piano', 'Playing piano'], ['Đánh trống', 'Playing drums']],
  [['Khiêu vũ', 'Ballroom dance'], ['Nhảy zumba', 'Zumba']],

  // Crafts
  [['Vẽ tranh', 'Drawing'], ['Tô màu', 'Coloring']],
  [['Nặn đất sét', 'Clay modeling'], ['Lắp ráp mô hình', 'Model building']],
  [['Đan len', 'Knitting'], ['Móc len', 'Crochet']],
  [['Thêu thùa', 'Embroidery'], ['May vá', 'Sewing']],
  [['Gấp giấy origami', 'Origami'], ['Phóng máy bay giấy', 'Paper plane flying']],

  // Collecting, plants and pets
  [['Sưu tầm tem', 'Stamp collecting'], ['Sưu tầm tiền xu', 'Coin collecting']],
  [['Sưu tầm thẻ bài', 'Card collecting'], ['Sưu tầm mô hình', 'Figure collecting']],
  [['Trồng cây', 'Gardening'], ['Chơi bonsai', 'Bonsai']],
  [['Nuôi cá cảnh', 'Fishkeeping'], ['Nuôi chim cảnh', 'Bird keeping']],

  // Reading, writing and watching
  [['Đọc sách', 'Reading'], ['Đọc truyện tranh', 'Reading comics']],
  [['Viết nhật ký', 'Journaling'], ['Viết blog', 'Blogging']],
  [['Xem phim', 'Watching movies'], ['Cày phim bộ', 'Binge-watching']],
  [['Xem anime', 'Watching anime'], ['Xem phim hoạt hình', 'Watching cartoons']],

  // Food and drink
  [['Làm bánh', 'Baking'], ['Nấu ăn', 'Cooking']],
  [['Pha chế', 'Mixology'], ['Pha cà phê', 'Coffee brewing']],

  // Photos and video
  [['Chụp ảnh', 'Photography'], ['Chụp ảnh tự sướng', 'Taking selfies']],
  [['Quay vlog', 'Vlogging'], ['Phát trực tiếp', 'Livestreaming']],

  // Trips
  [['Du lịch bụi', 'Backpacking'], ['Du lịch trên du thuyền', 'Cruise trip']],
  [['Phượt xe máy', 'Motorbike touring'], ['Đi road trip', 'Road trip']],
  [['Câu cá', 'Fishing'], ['Câu mực', 'Squid fishing']],
])
