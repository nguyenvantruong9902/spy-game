import { definePack } from '../define'

// More plants, natural materials and the environment. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Tái chế / Ủ phân),
// never just the same topic (Phá rừng / Cây keo) and never the same thing twice.
export default definePack('nature-4', [
  // Trees
  [['Cây bằng lăng', 'Crape myrtle'], ['Cây gạo', 'Kapok tree']],
  [['Cây si', 'Weeping fig'], ['Cây bồ đề', 'Bodhi tree']],
  [['Cây xà cừ', 'Mahogany tree'], ['Cây long não', 'Camphor tree']],
  [['Cây tùng', 'Cypress'], ['Cây tuyết tùng', 'Cedar']],
  [['Cây keo', 'Acacia'], ['Cây tràm', 'Melaleuca']],
  [['Cây trúc đào', 'Oleander'], ['Cây lá ngón', 'Heartbreak grass']],

  // Flowers
  [['Hoa sứ', 'Frangipani'], ['Hoa dâm bụt', 'Hibiscus']],
  [['Hoa mẫu đơn', 'Peony'], ['Hoa trà', 'Camellia']],
  [['Hoa cẩm tú cầu', 'Hydrangea'], ['Hoa tử đằng', 'Wisteria']],
  [['Hoa cẩm chướng', 'Carnation'], ['Hoa baby', "Baby's breath"]],
  [['Hoa violet', 'Violet'], ['Hoa thạch thảo', 'Heather']],
  [['Hoa sim', 'Rose myrtle'], ['Hoa mua', 'Melastoma']],
  [['Hoa mào gà', 'Cockscomb'], ['Hoa trạng nguyên', 'Poinsettia']],
  [['Hoa diên vĩ', 'Iris'], ['Hoa linh lan', 'Lily of the valley']],
  [['Hoa cát tường', 'Lisianthus'], ['Hoa đỗ quyên', 'Azalea']],
  [['Hoa bỉ ngạn', 'Red spider lily'], ['Hoa tigon', 'Coral vine']],

  // Other plants
  [['Cây hồng môn', 'Anthurium'], ['Cây vạn niên thanh', 'Chinese evergreen']],
  [['Cây lộc vừng', 'Barringtonia tree'], ['Cây muồng hoàng yến', 'Golden shower tree']],
  [['Cây ké đầu ngựa', 'Cocklebur'], ['Cỏ may', 'Love grass']],
  [['Cây bông', 'Cotton plant'], ['Cây lanh', 'Flax']],
  [['Cây lúa mì', 'Wheat plant'], ['Cây lúa mạch', 'Barley plant']],
  [['Cây cói', 'Sedge'], ['Cây mây', 'Rattan']],
  [['Nấm độc', 'Toadstool'], ['Nấm linh chi', 'Lingzhi mushroom']],
  [['Nấm mốc', 'Mold'], ['Địa y', 'Lichen']],

  // Parts of a plant
  [['Vỏ cây', 'Tree bark'], ['Nhựa cây', 'Tree sap']],
  [['Gai', 'Thorn'], ['Tua cuốn', 'Tendril']],
  [['Nụ hoa', 'Flower bud'], ['Nhụy hoa', 'Pistil']],
  [['Vòng tuổi cây', 'Tree ring'], ['Vân gỗ', 'Wood grain']],
  [['Lá vàng', 'Yellow leaf'], ['Lộc non', 'New shoots']],

  // Natural materials
  [['Gỗ lim', 'Ironwood'], ['Gỗ sưa', 'Rosewood']],
  [['Lông vũ', 'Feather'], ['Lông cừu', 'Wool']],
  [['Than củi', 'Charcoal'], ['Củi', 'Firewood']],
  [['Rơm', 'Straw'], ['Trấu', 'Rice husk']],
  [['Gạc nai', 'Antler'], ['Mai rùa', 'Turtle shell']],
  [['Ngà voi', 'Ivory'], ['Sừng tê giác', 'Rhino horn']],

  // Environment
  [['Rác thải nhựa', 'Plastic waste'], ['Rác hữu cơ', 'Organic waste']],
  [['Tái chế', 'Recycling'], ['Ủ phân', 'Composting']],
  [['Năng lượng mặt trời', 'Solar power'], ['Năng lượng gió', 'Wind power']],
  [['Thủy điện', 'Hydropower'], ['Nhiệt điện than', 'Coal power']],
  [['Phá rừng', 'Deforestation'], ['Trồng rừng', 'Reforestation']],
  [['Ô nhiễm nguồn nước', 'Water pollution'], ['Ô nhiễm tiếng ồn', 'Noise pollution']],
  [['Tầng ozone', 'Ozone layer'], ['Bầu khí quyển', 'Atmosphere']],
  [['Băng tan', 'Melting ice caps'], ['Nước biển dâng', 'Rising sea levels']],
  [['Xâm nhập mặn', 'Saltwater intrusion'], ['Sa mạc hóa', 'Desertification']],
  [['Loài nguy cấp', 'Endangered species'], ['Loài tuyệt chủng', 'Extinct species']],
  [['Phân bón hóa học', 'Chemical fertilizer'], ['Thuốc trừ sâu', 'Pesticide']],

  // How nature works
  [['Quang hợp', 'Photosynthesis'], ['Thụ phấn', 'Pollination']],
  [['Ngủ đông', 'Hibernation'], ['Di cư', 'Migration']],
  [['Khí oxy', 'Oxygen'], ['Khí CO2', 'Carbon dioxide']],
  [['Nước ngầm', 'Groundwater'], ['Nước mưa', 'Rainwater']],
])
