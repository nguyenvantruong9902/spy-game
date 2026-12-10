import { definePack } from '../define'

// Weather, sky and earth. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
export default definePack('nature-1', [
  [['Mưa phùn', 'Drizzle'], ['Mưa rào', 'Rain shower'], ['Mưa đá', 'Hail'], ['Mưa như trút nước', 'Downpour']],
  [['Bão', 'Typhoon'], ['Lốc xoáy', 'Tornado'], ['Áp thấp nhiệt đới', 'Tropical depression'], ['Gió mùa', 'Monsoon']],
  [['Sấm', 'Thunder'], ['Sét', 'Lightning'], ['Giông', 'Thunderstorm']],
  [['Tuyết', 'Snow'], ['Băng', 'Ice'], ['Sương giá', 'Frost'], ['Bão tuyết', 'Blizzard']],
  [['Sương mù', 'Fog'], ['Sương sớm', 'Morning dew'], ['Khói bụi', 'Smog'], ['Đám mây', 'Cloud']],
  [['Mặt trời', 'The Sun'], ['Nắng nóng', 'Heatwave'], ['Hạn hán', 'Drought'], ['Gió Lào', 'Hot dry wind']],
  [['Cầu vồng', 'Rainbow'], ['Cực quang', 'Aurora'], ['Hoàng hôn', 'Sunset'], ['Bình minh', 'Sunrise']],
  [['Ngôi sao', 'Star'], ['Sao băng', 'Shooting star'], ['Trăng tròn', 'Full moon'], ['Trăng khuyết', 'Crescent moon'], ['Nhật thực', 'Solar eclipse']],
  [['Sao chổi', 'Comet'], ['Thiên thạch', 'Meteorite'], ['Hố đen', 'Black hole'], ['Dải Ngân Hà', 'Milky Way'], ['Hành tinh', 'Planet']],
  [['Động đất', 'Earthquake'], ['Sóng thần', 'Tsunami'], ['Núi lửa phun', 'Volcanic eruption'], ['Lũ lụt', 'Flood'], ['Sạt lở đất', 'Landslide']],
  [['Cháy rừng', 'Wildfire'], ['Bão cát', 'Sandstorm'], ['Lốc bụi', 'Dust devil']],
  [['Sóng biển', 'Ocean wave'], ['Thủy triều', 'Tide'], ['Xoáy nước', 'Whirlpool']],
  [['Hòn đá', 'Rock'], ['Cát', 'Sand'], ['Bùn', 'Mud'], ['Sỏi', 'Pebble']],
  [['Kim cương', 'Diamond'], ['Vàng', 'Gold'], ['Ngọc trai', 'Pearl'], ['Hồng ngọc', 'Ruby']],
  [['Dòng sông', 'River'], ['Biển', 'Sea'], ['Đại dương', 'Ocean'], ['Cái ao', 'Pond']],
  [['Đồi', 'Hill'], ['Cao nguyên', 'Plateau'], ['Đồng bằng', 'Plain'], ['Hẻm núi', 'Canyon'], ['Vách đá', 'Cliff']],
  [['Mùa xuân', 'Spring'], ['Mùa hè', 'Summer'], ['Mùa thu', 'Autumn'], ['Mùa đông', 'Winter']],
  [['Gió nhẹ', 'Breeze'], ['Gió bấc', 'North wind'], ['Gió biển', 'Sea breeze'], ['Gió giật', 'Gust']],
  [['Ánh trăng', 'Moonlight'], ['Ánh nắng', 'Sunlight'], ['Bóng râm', 'Shade'], ['Bóng tối', 'Darkness']],
  [['Hơi nước', 'Steam'], ['Giọt nước', 'Water drop'], ['Vũng nước', 'Puddle'], ['Cột băng', 'Icicle']],
  [['Bạc', 'Silver'], ['Đồng', 'Copper'], ['Quặng sắt', 'Iron ore'], ['Than đá', 'Coal']],
  [['Thạch anh', 'Quartz'], ['Ngọc bích', 'Jade'], ['Hổ phách', 'Amber'], ['Pha lê', 'Crystal']],
  [['Bờ biển', 'Coastline'], ['Hòn đảo', 'Island'], ['Bán đảo', 'Peninsula'], ['Quần đảo', 'Archipelago']],
  [['Bầu trời', 'Sky'], ['Chân trời', 'Horizon'], ['Không khí', 'Air']],
  [['Ô nhiễm không khí', 'Air pollution'], ['Hiệu ứng nhà kính', 'Greenhouse effect'], ['Biến đổi khí hậu', 'Climate change'], ['Mưa axit', 'Acid rain']],
])
