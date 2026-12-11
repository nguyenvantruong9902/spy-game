import { definePack } from '../define'

// Kinds of people we all know. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Cú đêm / Người dậy sớm),
// never just the same topic (Người mê du lịch / Người hay say xe) and never the same thing twice.
export default definePack('people-2', [
  // Talking and mood
  [['Người hướng nội', 'Introvert'], ['Người hướng ngoại', 'Extrovert']],
  [['Người nhút nhát', 'Shy person'], ['Người ít nói', 'Quiet person']],
  [['Người hoạt ngôn', 'Smooth talker'], ['Người nói nhiều', 'Chatterbox']],
  [['Người lạc quan', 'Optimist'], ['Người vô tư', 'Carefree person']],
  [['Người bi quan', 'Pessimist'], ['Người hay lo', 'Worrier']],
  [['Người hoài nghi', 'Skeptic'], ['Người hay phán xét', 'Judgmental person']],
  [['Người hay than', 'Complainer'], ['Người hay cáu', 'Irritable person']],
  [['Người nóng tính', 'Hot-tempered person'], ['Người cục cằn', 'Grumpy person']],
  [['Người hay ganh tị', 'Envious person'], ['Người thù dai', 'Grudge holder']],
  [['Người nhiều chuyện', 'Gossip'], ['Người hay hóng', 'Nosy person']],

  // Money and shopping
  [['Người keo kiệt', 'Stingy person'], ['Người hào phóng', 'Generous person']],
  [['Người tiêu hoang', 'Big spender'], ['Người hay vay tiền', 'Habitual borrower']],
  [['Tín đồ mua sắm', 'Shopaholic'], ['Người săn sale', 'Bargain hunter']],
  [['Người tiêu dùng thông thái', 'Smart shopper'], ['Người hay mặc cả', 'Haggler']],

  // Liars and thieves
  [['Kẻ nói dối', 'Liar'], ['Kẻ lừa đảo', 'Scammer']],
  [['Kẻ trộm', 'Thief'], ['Kẻ móc túi', 'Pickpocket']],

  // Habits
  [['Người hay đến muộn', 'Always-late person'], ['Người đúng giờ', 'Punctual person']],
  [['Người hay quên', 'Forgetful person'], ['Người bừa bộn', 'Messy person']],
  [['Người cầu toàn', 'Perfectionist'], ['Người sạch sẽ quá mức', 'Neat freak']],
  [['Người cẩn thận', 'Careful person'], ['Người chu đáo', 'Thoughtful person']],
  [['Thánh ăn', 'Big eater'], ['Người kén ăn', 'Picky eater']],
  [['Người ăn chay', 'Vegetarian'], ['Người ăn kiêng', 'Dieter']],
  [['Cú đêm', 'Night owl'], ['Người dậy sớm', 'Early bird']],
  [['Người mất ngủ', 'Insomniac'], ['Người ngủ nhiều', 'Sleepyhead']],

  // At work and school
  [['Người tham công tiếc việc', 'Workaholic'], ['Người lười biếng', 'Lazy person']],
  [['Người hay trốn việc', 'Slacker'], ['Người nịnh sếp', "Boss's pet"]],
  [['Con nhà người ta', 'The perfect kid'], ['Học sinh giỏi', 'Top student']],
  [['Học sinh cá biệt', 'Troublemaker student'], ['Học sinh mới chuyển đến', 'New transfer student']],

  // Fans and hobbies
  [['Mọt sách', 'Bookworm'], ['Mọt phim', 'Movie buff']],
  [['Mọt game', 'Gamer'], ['Người nghiện điện thoại', 'Phone addict']],
  [['Fan cuồng', 'Superfan'], ['Người mê thể thao', 'Sports fan']],
  [['Dân chơi', 'Party animal'], ['Người mê du lịch', 'Travel lover']],
  [['Người yêu chó', 'Dog lover'], ['Người yêu mèo', 'Cat lover']],

  // Fame and the internet
  [['Người nổi tiếng', 'Celebrity'], ['Ngôi sao mạng', 'Internet celebrity']],
  [['Hot girl', 'It girl'], ['Hot boy', 'Heartthrob']],
  [['Anh hùng bàn phím', 'Keyboard warrior'], ['Người hay chia sẻ tin giả', 'Fake news spreader']],
  [['Người hay sống ảo', 'Social media poser'], ['Người hay nói phét', 'Bragger']],
  [['Người hay khoe', 'Show-off'], ['Người khiêm tốn', 'Humble person']],
  [['Người tự tin', 'Confident person'], ['Người tự cao', 'Arrogant person']],
  [['Người mê tín', 'Superstitious person'], ['Người tin phong thủy', 'Feng shui believer']],

  // Kind and funny
  [['Người hay giúp đỡ', 'Helpful person'], ['Người nhiệt tình', 'Enthusiastic person']],
  [['Người tốt bụng', 'Kind-hearted person'], ['Người hiền lành', 'Gentle person']],
  [['Người ga lăng', 'Gentleman'], ['Người tâm lý', 'Understanding person']],
  [['Người hài hước', 'Funny person'], ['Người hay pha trò nhạt', 'Bad joke teller']],
  [['Người hay chọc ghẹo', 'Teaser'], ['Người hay chơi khăm', 'Prankster']],

  // Love
  [['Người lãng mạn', 'Romantic'], ['Người si tình', 'Lovesick person']],
  [['Người đào hoa', 'Charmer'], ['Kẻ bắt cá hai tay', 'Two-timer']],

  // Fears
  [['Người sợ độ cao', 'Person afraid of heights'], ['Người sợ nước', 'Person afraid of water']],
  [['Người sợ ma', 'Person afraid of ghosts'], ['Người sợ kim tiêm', 'Person afraid of needles']],
  [['Người hay say xe', 'Person who gets carsick'], ['Người hay say sóng', 'Person who gets seasick']],
])
