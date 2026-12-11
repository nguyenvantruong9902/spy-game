import { definePack } from '../define'

// Landscapes, space and the turning year. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Sao Mộc / Sao Thổ),
// never just the same topic (Ngọn núi / Hang động) and never the same thing twice.
export default definePack('nature-3', [
  // Planets and space
  [['Sao Thủy', 'Mercury'], ['Sao Kim', 'Venus']],
  [['Sao Mộc', 'Jupiter'], ['Sao Thổ', 'Saturn']],
  [['Sao Thiên Vương', 'Uranus'], ['Sao Hải Vương', 'Neptune']],
  [['Tinh vân', 'Nebula'], ['Siêu tân tinh', 'Supernova']],
  [['Sao Diêm Vương', 'Pluto'], ['Tiểu hành tinh', 'Asteroid']],
  [['Chòm sao', 'Constellation'], ['Thiên hà', 'Galaxy']],
  [['Chòm Bắc Đẩu', 'Big Dipper'], ['Sao Bắc Cực', 'North Star']],
  [['Siêu trăng', 'Supermoon'], ['Trăng máu', 'Blood moon']],
  [['Vũ trụ', 'Universe'], ['Hệ Mặt Trời', 'Solar System']],
  [['Trọng lực', 'Gravity'], ['Từ trường', 'Magnetic field']],
  [['Tia cực tím', 'UV rays'], ['Tia hồng ngoại', 'Infrared rays']],

  // Times of day and the year
  [['Ban ngày', 'Daytime'], ['Ban đêm', 'Nighttime']],
  [['Giữa trưa', 'Noon'], ['Nửa đêm', 'Midnight']],
  [['Ban mai', 'Early morning'], ['Xế chiều', 'Late afternoon']],
  [['Mùa mưa', 'Rainy season'], ['Mùa khô', 'Dry season']],
  [['Hạ chí', 'Summer solstice'], ['Đông chí', 'Winter solstice']],
  [['Xuân phân', 'Spring equinox'], ['Thu phân', 'Autumn equinox']],
  [['Năm nhuận', 'Leap year'], ['Tháng nhuận', 'Leap month']],

  // Weather moods
  [['Rét nàng Bân', 'Late spring chill'], ['Trời nồm', 'Damp spell']],
  [['Trời âm u', 'Overcast sky'], ['Trời quang mây', 'Clear sky']],
  [['Oi bức', 'Muggy heat'], ['Hanh khô', 'Dry weather']],
  [['Rét đậm', 'Bitter cold'], ['Se lạnh', 'Chilly']],
  [['Mưa bóng mây', 'Sun shower'], ['Mưa dầm', 'Steady rain']],
  [['Quầng trăng', 'Moon halo'], ['Quầng mặt trời', 'Sun halo']],
  [['Độ ẩm', 'Humidity'], ['Nhiệt độ', 'Temperature']],
  [['El Nino', 'El Nino'], ['La Nina', 'La Nina']],

  // Water
  [['Sóng bạc đầu', 'Whitecaps'], ['Sóng lừng', 'Ocean swell']],
  [['Vịnh', 'Bay'], ['Eo biển', 'Strait']],
  [['Cửa sông', 'Estuary'], ['Mũi đất', 'Headland']],
  [['Dòng hải lưu', 'Ocean current'], ['Sóng ngầm', 'Rip current']],

  // Land
  [['Ngọn núi', 'Mountain'], ['Ngọn đồi', 'Hill']],
  [['Thạch nhũ', 'Stalactite'], ['Măng đá', 'Stalagmite']],
  [['Rừng già', 'Old-growth forest'], ['Rừng non', 'Young forest']],
  [['Bãi bồi', 'River sandbank'], ['Cù lao', 'River island']],
  [['Miệng núi lửa', 'Volcanic crater'], ['Hố thiên thạch', 'Impact crater']],
  [['Dung nham', 'Lava'], ['Tro núi lửa', 'Volcanic ash']],
  [['Bắc bán cầu', 'Northern Hemisphere'], ['Nam bán cầu', 'Southern Hemisphere']],
  [['Kinh tuyến', 'Meridian'], ['Vĩ tuyến', 'Parallel']],

  // Rocks, soil and gems
  [['Đá vôi', 'Limestone'], ['Đá ong', 'Laterite']],
  [['Đá cẩm thạch', 'Marble'], ['Đá hoa cương', 'Granite']],
  [['Đá bọt', 'Pumice'], ['Đá lửa', 'Flint']],
  [['Đất phù sa', 'Alluvial soil'], ['Đất đỏ bazan', 'Red basalt soil']],
  [['Lam ngọc', 'Sapphire'], ['Ngọc lục bảo', 'Emerald']],
  [['Mã não', 'Agate'], ['Ngọc lam', 'Turquoise']],
  [['Đồng', 'Copper'], ['Thiếc', 'Tin']],
  [['Hóa thạch', 'Fossil'], ['Gỗ hóa đá', 'Petrified wood']],
  [['Đất sét', 'Clay'], ['Thạch cao', 'Gypsum']],
  [['Ngọc mắt mèo', "Cat's eye stone"], ['Đá mặt trăng', 'Moonstone']],
  [['Nhôm', 'Aluminium'], ['Kẽm', 'Zinc']],
  [['Lưu huỳnh', 'Sulfur'], ['Thủy ngân', 'Quicksilver']],
])
