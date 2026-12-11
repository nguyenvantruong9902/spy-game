import { definePack } from '../define'

// Plants and flowers. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Hoa sen / Hoa súng),
// never just the same topic (Hoa hồng / Gai) and never the same thing twice.
export default definePack('nature-2', [
  // Flowers
  [['Hoa sen', 'Lotus'], ['Hoa súng', 'Water lily']],
  [['Hoa đào', 'Peach blossom'], ['Hoa anh đào', 'Cherry blossom']],
  [['Hoa mai', 'Apricot blossom'], ['Cây quất', 'Kumquat tree']],
  [['Lan hồ điệp', 'Moth orchid'], ['Hoa thủy tiên', 'Daffodil']],
  [['Hoa phượng', 'Flame tree'], ['Hoa ban', 'Bauhinia']],
  [['Hoa hồng', 'Rose'], ['Hoa lan', 'Orchid']],
  [['Hoa tulip', 'Tulip'], ['Hoa loa kèn', 'Easter lily']],
  [['Hoa cúc', 'Daisy'], ['Hoa hướng dương', 'Sunflower']],
  [['Hoa vạn thọ', 'Marigold'], ['Hoa đồng tiền', 'Gerbera']],
  [['Hoa lay ơn', 'Gladiolus'], ['Hoa thược dược', 'Dahlia']],
  [['Hoa nhài', 'Jasmine'], ['Hoa oải hương', 'Lavender']],
  [['Hoa sữa', 'Milkwood flower'], ['Hoa ngọc lan', 'Champak']],
  [['Hoa quỳnh', 'Queen of the night'], ['Hoa xác thối', 'Corpse flower']],
  [['Hoa dại', 'Wildflower'], ['Bồ công anh', 'Dandelion']],
  [['Hoa mười giờ', 'Moss rose'], ['Hoa giấy', 'Bougainvillea']],

  // Vines and climbers
  [['Hoa thiên lý', 'Tonkin jasmine'], ['Hoa bìm bìm', 'Morning glory']],
  [['Cây nho', 'Grapevine'], ['Cây thường xuân', 'Ivy']],
  [['Cây trầu không', 'Betel plant'], ['Cây hồ tiêu', 'Pepper vine']],
  [['Cây tầm gửi', 'Mistletoe'], ['Dây tơ hồng', 'Dodder']],

  // Trees
  [['Cây dừa', 'Coconut palm'], ['Cây cau', 'Areca palm']],
  [['Cây thốt nốt', 'Sugar palm'], ['Cây cọ', 'Fan palm']],
  [['Cây bàng', 'Tropical almond tree'], ['Cây phong', 'Maple tree']],
  [['Cây đa', 'Banyan tree'], ['Cây bao báp', 'Baobab']],
  [['Cây thông', 'Pine tree'], ['Cây bạch đàn', 'Eucalyptus']],
  [['Cây sồi', 'Oak tree'], ['Cây liễu', 'Willow']],
  [['Cây tre', 'Bamboo'], ['Cây phát tài', 'Lucky bamboo']],

  // Fruit trees and crops
  [['Cây xoài', 'Mango tree'], ['Cây mít', 'Jackfruit tree']],
  [['Cây vải', 'Lychee tree'], ['Cây nhãn', 'Longan tree']],
  [['Cây ổi', 'Guava tree'], ['Cây chuối', 'Banana tree']],
  [['Cây lúa', 'Rice plant'], ['Cây ngô', 'Corn plant']],
  [['Cây mía', 'Sugarcane'], ['Cây sắn', 'Cassava']],
  [['Cây cà phê', 'Coffee plant'], ['Cây chè', 'Tea plant']],
  [['Cây cao su', 'Rubber tree'], ['Cây điều', 'Cashew tree']],

  // Water and wild plants
  [['Rong biển', 'Seaweed'], ['Tảo', 'Algae']],
  [['Lục bình', 'Water hyacinth'], ['Bèo', 'Duckweed']],
  [['Cây đước', 'Mangrove tree'], ['Lau sậy', 'Reeds']],
  [['Cỏ', 'Grass'], ['Cây xấu hổ', 'Mimosa']],
  [['Rêu', 'Moss'], ['Dương xỉ', 'Fern']],
  [['Cây bắt ruồi', 'Venus flytrap'], ['Cây nắp ấm', 'Pitcher plant']],

  // Houseplants and herbs
  [['Xương rồng', 'Cactus'], ['Sen đá', 'Succulent']],
  [['Cây nha đam', 'Aloe vera'], ['Cây lưỡi hổ', 'Snake plant']],
  [['Cây kim tiền', 'ZZ plant'], ['Cây kim ngân', 'Money tree']],
  [['Cây trầu bà', 'Pothos'], ['Cây lan ý', 'Peace lily']],
  [['Tía tô', 'Perilla'], ['Bạc hà', 'Mint']],
  [['Nhân sâm', 'Ginseng'], ['Ngải cứu', 'Mugwort']],

  // Parts of a plant
  [['Hạt giống', 'Seed'], ['Mầm cây', 'Sprout']],
  [['Thân cây', 'Tree trunk'], ['Cành cây', 'Branch']],
  [['Gốc cây', 'Tree stump'], ['Rễ cây', 'Root']],
  [['Phấn hoa', 'Pollen'], ['Cánh hoa', 'Petal']],
  [['Khúc gỗ', 'Log'], ['Quả thông', 'Pine cone']],
])
