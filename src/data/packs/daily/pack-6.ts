import { definePack } from '../define'

// Feelings, the body and gestures. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Đi làm / Đi học),
// never just the same topic (Đi làm / Đổ xăng) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('daily-6', [
  // Feelings
  [['Vui vẻ', 'Happy'], ['Buồn bã', 'Sad']],
  [['Tức giận', 'Angry'], ['Ghen tuông', 'Jealous']],
  [['Sợ hãi', 'Scared'], ['Lo lắng', 'Worried']],
  [['Hồi hộp', 'Nervous'], ['Căng thẳng', 'Stressed']],
  [['Sốc', 'Shocked'], ['Hoảng loạn', 'Panicking']],
  [['Bất ngờ', 'Surprised'], ['Ngơ ngác', 'Dazed']],
  [['Ngại ngùng', 'Shy'], ['Bối rối', 'Confused']],
  [['Tự hào', 'Proud'], ['Xấu hổ', 'Embarrassed']],
  [['Cảm động', 'Touched'], ['Biết ơn', 'Grateful']],
  [['Hạnh phúc', 'Blissful'], ['Yêu đời', 'Cheerful']],
  [['Uể oải', 'Sluggish'], ['Lười biếng', 'Lazy']],
  [['Chán nản', 'Bored'], ['Cô đơn', 'Lonely']],
  [['Nhớ nhà', 'Homesick'], ['Nhớ người yêu', 'Missing your partner']],
  [['Thất tình', 'Heartbroken'], ['Tương tư', 'Pining for someone']],
  [['Mệt mỏi', 'Tired'], ['Buồn ngủ', 'Sleepy']],

  // The body
  [['Đói bụng', 'Hungry'], ['Khát nước', 'Thirsty']],
  [['No căng bụng', 'Stuffed'], ['Đầy bụng', 'Bloating']],
  [['Nóng bức', 'Feeling hot'], ['Đổ mồ hôi', 'Sweating']],
  [['Lạnh run', 'Shivering'], ['Nổi da gà', 'Goosebumps']],
  [['Hắt hơi', 'Sneezing'], ['Ho', 'Coughing']],
  [['Sổ mũi', 'Runny nose'], ['Nghẹt mũi', 'Stuffy nose']],
  [['Đánh rắm', 'Farting'], ['Ợ hơi', 'Burping']],
  [['Nấc cụt', 'Hiccups'], ['Ngáy', 'Snoring']],
  [['Đau răng', 'Toothache'], ['Đau họng', 'Sore throat']],
  [['Đau lưng', 'Backache'], ['Mỏi vai gáy', 'Stiff neck']],
  [['Chuột rút', 'Cramp'], ['Tê chân', 'Numb leg']],
  [['Bong gân', 'Sprained ankle'], ['Trật khớp', 'Dislocation']],
  [['Chóng mặt', 'Dizziness'], ['Buồn nôn', 'Nausea']],
  [['Say nắng', 'Heatstroke'], ['Ngất xỉu', 'Fainting']],
  [['Tiêu chảy', 'Diarrhea'], ['Táo bón', 'Constipation']],

  // Bites and small injuries
  [['Muỗi đốt', 'Mosquito bite'], ['Kiến cắn', 'Ant bite']],
  [['Ong đốt', 'Bee sting'], ['Chó cắn', 'Dog bite']],
  [['Đứt tay', 'Cutting your finger'], ['Bỏng', 'Burn']],
  [['Trầy xước', 'Scrape'], ['Bầm tím', 'Bruise']],
  [['Nổi mụn', 'Pimple'], ['Rôm sảy', 'Heat rash']],
  [['Dị ứng', 'Allergy'], ['Ngứa', 'Itch']],

  // Faces and voices
  [['Cười', 'Laughing'], ['Mỉm cười', 'Smiling']],
  [['Khóc', 'Crying'], ['Cười ra nước mắt', 'Laughing to tears']],
  [['Hét lên', 'Screaming'], ['Thì thầm', 'Whispering']],
  [['Thở dài', 'Sighing'], ['Huýt sáo', 'Whistling']],
  [['Nháy mắt', 'Winking'], ['Lườm', 'Glaring']],
  [['Bĩu môi', 'Pouting'], ['Nhăn mặt', 'Frowning']],

  // Gestures and habits
  [['Ôm', 'Hugging'], ['Hôn', 'Kissing']],
  [['Nắm tay', 'Holding hands'], ['Bắt tay', 'Shaking hands']],
  [['Vỗ tay', 'Clapping'], ['Đập tay', 'High five']],
  [['Giơ ngón cái', 'Thumbs up'], ['Vẫy tay chào', 'Waving']],
  [['Gãi đầu', 'Scratching your head'], ['Cắn móng tay', 'Biting your nails']],
  [['Rung chân', 'Jiggling your leg'], ['Bẻ khớp tay', 'Cracking your knuckles']],

  // Sitting and lying
  [['Ngồi xổm', 'Squatting'], ['Ngồi bắt chéo chân', 'Crossing your legs']],
  [['Nằm sấp', 'Lying on your stomach'], ['Nằm nghiêng', 'Lying on your side']],
])
