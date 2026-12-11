import { definePack } from '../define'

// Life at home. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Đi làm / Đi học),
// never just the same topic (Đi làm / Đổ xăng) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('daily-3', [
  // Cooking
  [['Luộc rau', 'Boiling vegetables'], ['Xào rau', 'Stir-frying vegetables']],
  [['Nấu canh', 'Making soup'], ['Kho cá', 'Braising fish']],
  [['Rán trứng', 'Frying eggs'], ['Pha mì tôm', 'Making instant noodles']],
  [['Ướp thịt', 'Marinating meat'], ['Rã đông', 'Defrosting']],
  [['Nêm gia vị', 'Seasoning food'], ['Nếm thử', 'Tasting the food']],
  [['Cất đồ ăn vào tủ lạnh', 'Putting food in the fridge'], ['Hâm nóng đồ ăn', 'Reheating food']],

  // Mealtime
  [['Xới cơm', 'Scooping rice'], ['Gắp thức ăn', 'Serving food with chopsticks']],
  [['Bày mâm cơm', 'Setting the table'], ['Cả nhà ăn cơm', 'Family dinner']],
  [['Mời cả nhà ăn cơm', 'Inviting everyone to eat'], ['Mời nước', 'Offering drinks']],
  [['Gọi điện cho mẹ', 'Calling mom'], ['Mẹ gọi về ăn cơm', 'Mom calling you to dinner']],
  [['Gửi tiền về nhà', 'Sending money home'], ['Xin tiền tiêu vặt', 'Asking for pocket money']],

  // Kids, praise and punishment
  [['Bị bố mẹ mắng', 'Getting scolded by parents'], ['Bị phạt úp mặt vào tường', 'Standing in the corner']],
  [['Bị tịch thu điện thoại', 'Phone being taken away'], ['Bị cắt tiền tiêu vặt', 'Losing pocket money']],
  [['Được khen', 'Getting praised'], ['Được thưởng', 'Getting a reward']],
  [['Tranh điều khiển tivi', 'Fighting over the remote'], ['Giành đồ chơi', 'Fighting over toys']],
  [['Tranh nhau phòng tắm', 'Fighting over the bathroom'], ['Giành chỗ ngồi', 'Fighting over a seat']],

  // Looking after little ones
  [['Thay tã', 'Changing a diaper'], ['Ru con ngủ', 'Rocking a baby to sleep']],
  [['Hát ru', 'Singing a lullaby'], ['Kể chuyện cổ tích', 'Telling a bedtime story']],
  [['Pha sữa cho con', 'Making baby formula'], ['Pha trà mời khách', 'Serving tea to guests']],
  [['Tắm cho con', 'Bathing the baby'], ['Tắm cho chó', 'Bathing the dog']],
  [['Cắt tóc cho con', "Cutting a child's hair"], ['Lấy ráy tai', 'Cleaning ears']],
  [['Dạy con đi xe đạp', 'Teaching a kid to ride a bike'], ['Dạy con bơi', 'Teaching a kid to swim']],
  [['Trông em', 'Looking after a sibling'], ['Trông nhà', 'House-sitting']],

  // Free time
  [['Vừa ăn vặt vừa xem phim', 'Snacking in front of the TV'], ['Cả nhà xem phim', 'Family movie night']],
  [['Nằm dài trên sofa', 'Lounging on the sofa'], ['Ngủ quên trên sofa', 'Falling asleep on the sofa']],

  // Safety
  [['Khóa cửa', 'Locking the door'], ['Kiểm tra bếp ga', 'Checking the gas stove']],
  [['Tắt đèn', 'Turning off the lights'], ['Rút phích điện', 'Unplugging appliances']],

  // Visitors
  [['Đón khách', 'Welcoming guests'], ['Tiễn khách', 'Seeing guests off']],
  [['Người bán hàng gõ cửa', 'Door-to-door salesman'], ['Người ghi số điện', 'Meter reader']],
  [['Hàng xóm sang chơi', 'Neighbor dropping by'], ['Hàng xóm sang mượn đồ', 'Neighbor borrowing something']],

  // Pets and garden
  [['Cho mèo ăn', 'Feeding the cat'], ['Cho cá ăn', 'Feeding the fish']],
  [['Dọn cát cho mèo', 'Cleaning the litter box'], ['Đưa chó đi tiêm', 'Taking the dog to the vet']],
  [['Nuôi gà', 'Raising chickens'], ['Nhặt trứng gà', 'Collecting eggs']],
  [['Nhổ cỏ', 'Pulling weeds'], ['Cắt tỉa cây', 'Pruning plants']],
  [['Bón phân', 'Fertilizing plants'], ['Trồng rau', 'Growing vegetables']],
  [['Cắm hoa', 'Arranging flowers'], ['Thay nước bình hoa', 'Changing the vase water']],

  // Fixing and cleaning
  [['Sửa vòi nước', 'Fixing a tap'], ['Thay bóng đèn', 'Changing a light bulb']],
  [['Đóng đinh', 'Hammering a nail'], ['Lắp kệ', 'Putting up a shelf']],
  [['Thông tắc bồn cầu', 'Unclogging the toilet'], ['Tràn nước bồn rửa', 'Overflowing sink']],
  [['Sơn tường', 'Painting the walls'], ['Dán giấy dán tường', 'Wallpapering']],
  [['Lau quạt', 'Cleaning the fan'], ['Vệ sinh điều hòa', 'Servicing the AC']],
  [['Bật quạt', 'Turning on the fan'], ['Bật điều hòa', 'Turning on the AC']],
  [['Dọn tủ quần áo', 'Tidying the wardrobe'], ['Dọn kho', 'Clearing the storeroom']],
  [['Bán đồ cũ', 'Selling old stuff'], ['Quyên góp đồ cũ', 'Donating old stuff']],

  // Blankets, curtains, windows
  [['Gấp chăn màn', 'Folding the blankets'], ['Phơi chăn', 'Airing the blankets']],
  [['Giặt rèm', 'Washing the curtains'], ['Giặt giày', 'Washing shoes']],
  [['Đắp chăn', 'Pulling up the blanket'], ['Mặc thêm áo ấm', 'Putting on a warm layer']],
  [['Kéo rèm', 'Closing the curtains'], ['Mở cửa sổ', 'Opening the windows']],

  // Kitchen accidents
  [['Đổ sữa', 'Spilled milk'], ['Vỡ bát', 'Breaking a bowl']],
  [['Nồi bị cháy', 'Burnt pot'], ['Đồ ăn bị thiu', 'Food going bad']],
])
