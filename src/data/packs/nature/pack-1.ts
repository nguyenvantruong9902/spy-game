import { definePack } from '../define'

// Weather, sky and earth. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Sấm / Sét),
// never just the same topic (Mưa / Cầu vồng) and never the same thing twice.
export default definePack('nature-1', [
  // Rain and storms
  [['Mưa phùn', 'Drizzle'], ['Mưa như trút nước', 'Downpour']],
  [['Mưa rào', 'Rain shower'], ['Giông', 'Thunderstorm']],
  [['Sấm', 'Thunder'], ['Sét', 'Lightning']],
  [['Bão', 'Typhoon'], ['Áp thấp nhiệt đới', 'Tropical depression']],
  [['Lốc xoáy', 'Tornado'], ['Xoáy nước', 'Whirlpool']],
  [['Lốc bụi', 'Dust devil'], ['Bão cát', 'Sandstorm']],
  [['Bão tuyết', 'Blizzard'], ['Mưa đá', 'Hail']],

  // Wind
  [['Gió nhẹ', 'Breeze'], ['Gió giật', 'Gust']],
  [['Gió bấc', 'North wind'], ['Gió mùa', 'Monsoon']],
  [['Gió Lào', 'Hot dry wind'], ['Gió biển', 'Sea breeze']],

  // Cold, dew and mist
  [['Tuyết', 'Snow'], ['Băng', 'Ice']],
  [['Sương giá', 'Frost'], ['Cột băng', 'Icicle']],
  [['Sương sớm', 'Morning dew'], ['Giọt nước', 'Water drop']],
  [['Sương mù', 'Fog'], ['Khói bụi', 'Smog']],
  [['Đám mây', 'Cloud'], ['Hơi nước', 'Steam']],

  // Sun, moon and stars
  [['Mặt trời', 'The Sun'], ['Ngôi sao', 'Star']],
  [['Trăng tròn', 'Full moon'], ['Trăng khuyết', 'Crescent moon']],
  [['Nhật thực', 'Solar eclipse'], ['Nguyệt thực', 'Lunar eclipse']],
  [['Sao băng', 'Shooting star'], ['Thiên thạch', 'Meteorite']],
  [['Sao chổi', 'Comet'], ['Hành tinh', 'Planet']],
  [['Hố đen', 'Black hole'], ['Dải Ngân Hà', 'Milky Way']],

  // Sky and light
  [['Bầu trời', 'Sky'], ['Chân trời', 'Horizon']],
  [['Cầu vồng', 'Rainbow'], ['Cực quang', 'Aurora']],
  [['Bình minh', 'Sunrise'], ['Hoàng hôn', 'Sunset']],
  [['Ánh nắng', 'Sunlight'], ['Ánh trăng', 'Moonlight']],
  [['Bóng râm', 'Shade'], ['Bóng tối', 'Darkness']],

  // Disasters
  [['Nắng nóng', 'Heatwave'], ['Hạn hán', 'Drought']],
  [['Lũ lụt', 'Flood'], ['Sạt lở đất', 'Landslide']],
  [['Động đất', 'Earthquake'], ['Sóng thần', 'Tsunami']],
  [['Núi lửa phun', 'Volcanic eruption'], ['Cháy rừng', 'Wildfire']],
  [['Ô nhiễm không khí', 'Air pollution'], ['Mưa axit', 'Acid rain']],
  [['Hiệu ứng nhà kính', 'Greenhouse effect'], ['Biến đổi khí hậu', 'Climate change']],

  // Water
  [['Biển', 'Sea'], ['Đại dương', 'Ocean']],
  [['Sóng biển', 'Ocean wave'], ['Thủy triều', 'Tide']],
  [['Dòng sông', 'River'], ['Con kênh', 'Canal']],
  [['Cái ao', 'Pond'], ['Vũng nước', 'Puddle']],

  // Land
  [['Cao nguyên', 'Plateau'], ['Đồng bằng', 'Plain']],
  [['Hẻm núi', 'Canyon'], ['Vách đá', 'Cliff']],
  [['Hòn đảo', 'Island'], ['Quần đảo', 'Archipelago']],
  [['Bán đảo', 'Peninsula'], ['Bờ biển', 'Coastline']],
  [['Hòn đá', 'Rock'], ['Sỏi', 'Pebble']],
  [['Cát', 'Sand'], ['Bùn', 'Mud']],

  // Metals and gems
  [['Vàng', 'Gold'], ['Bạc', 'Silver']],
  [['Quặng sắt', 'Iron ore'], ['Than đá', 'Coal']],
  [['Kim cương', 'Diamond'], ['Hồng ngọc', 'Ruby']],
  [['Thạch anh', 'Quartz'], ['Pha lê', 'Crystal']],
  [['Ngọc trai', 'Pearl'], ['Ngọc bích', 'Jade']],
  [['Hổ phách', 'Amber'], ['Nhựa thông', 'Pine resin']],

  // Seasons
  [['Mùa xuân', 'Spring'], ['Mùa thu', 'Autumn']],
  [['Mùa hè', 'Summer'], ['Mùa đông', 'Winter']],
])
