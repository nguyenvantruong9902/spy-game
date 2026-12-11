import { definePack } from '../define'

// Rare, exotic, baby and legendary animals. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Chó con / Mèo con),
// never just the same topic (Gà con / Trứng) and never the same thing twice (Heo / Lợn).
export default definePack('animals-3', [
  // Birds
  [['Chim hồng hoàng', 'Hornbill'], ['Chim toucan', 'Toucan']],
  [['Chim bói cá', 'Kingfisher'], ['Chim cốc', 'Cormorant']],
  [['Chim tu hú', 'Cuckoo'], ['Cú lợn', 'Barn owl']],
  [['Con sếu', 'Crane'], ['Hải âu', 'Albatross']],
  [['Vịt trời', 'Wild duck'], ['Con ngan', 'Muscovy duck']],
  [['Gà ác', 'Silkie chicken'], ['Gà chọi', 'Fighting rooster']],

  // Bugs and pests
  [['Ong bắp cày', 'Wasp'], ['Ong vò vẽ', 'Hornet']],
  [['Con mối', 'Termite'], ['Bướm đêm', 'Moth']],
  [['Con rệp', 'Bedbug'], ['Con chấy', 'Louse']],
  [['Bọ chét', 'Flea'], ['Con ve', 'Tick']],
  [['Con mạt', 'Mite'], ['Sán dây', 'Tapeworm']],
  [['Con giòi', 'Maggot'], ['Con lăng quăng', 'Mosquito larva']],
  [['Nhện góa phụ đen', 'Black widow'], ['Nhện tarantula', 'Tarantula']],
  [['Bọ xít', 'Stink bug'], ['Cào cào', 'Locust']],
  [['Bọ hung', 'Dung beetle'], ['Cà cuống', 'Giant water bug']],

  // Legends and extinct animals
  [['Phượng hoàng', 'Phoenix'], ['Ngựa có cánh', 'Pegasus']],
  [['Nàng tiên cá', 'Mermaid'], ['Người tuyết', 'Yeti']],
  [['Voi ma mút', 'Mammoth'], ['Hổ răng kiếm', 'Sabertooth tiger']],
  [['Khủng long bạo chúa', 'T-rex'], ['Rồng Komodo', 'Komodo dragon']],

  // Exotic mammals
  [['Thú mỏ vịt', 'Platypus'], ['Chuột túi nhỏ', 'Wallaby']],
  [['Gấu trúc đỏ', 'Red panda'], ['Vượn cáo', 'Lemur']],
  [['Cu li', 'Slow loris'], ['Khỉ đuôi dài', 'Macaque']],
  [['Lạc đà một bướu', 'Dromedary'], ['Cáo sa mạc', 'Fennec fox']],
  [['Chồn đất', 'Meerkat'], ['Lợn bướu', 'Warthog']],
  [['Linh dương đầu bò', 'Wildebeest'], ['Hươu đùi vằn', 'Okapi']],
  [['Chồn hôi', 'Skunk'], ['Cầy hương', 'Civet']],
  [['Báo gấm', 'Clouded leopard'], ['Mèo rừng', 'Wild cat']],

  // Dog and cat looks
  [['Chó Shiba', 'Shiba Inu'], ['Chó Pug', 'Pug']],
  [['Chó Golden', 'Golden retriever'], ['Chó Béc-giê', 'German shepherd']],
  [['Mèo mướp', 'Tabby cat'], ['Mèo tam thể', 'Calico cat']],
  [['Mèo đen', 'Black cat'], ['Mèo Sphynx', 'Sphynx cat']],

  // Baby animals
  [['Gà con', 'Chick'], ['Vịt con', 'Duckling']],
  [['Chó con', 'Puppy'], ['Mèo con', 'Kitten']],
  [['Bê con', 'Calf'], ['Lợn con', 'Piglet']],
  [['Cừu non', 'Lamb'], ['Dê con', 'Baby goat']],

  // Sea
  [['Cá mập voi', 'Whale shark'], ['Cá đuối manta', 'Manta ray']],
  [['Mực khổng lồ', 'Giant squid'], ['Cá cần câu', 'Anglerfish']],
  [['Ốc hương', 'Spotted babylon'], ['Bào ngư', 'Abalone']],
  [['Sò điệp', 'Scallop'], ['Con vẹm', 'Mussel']],
  [['Cua hoàng đế', 'King crab'], ['Con ghẹ', 'Blue swimming crab']],
  [['Cua đồng', 'Rice field crab'], ['Con còng', 'Fiddler crab']],
  [['Cá mú', 'Grouper'], ['Cá thu', 'Mackerel']],
  [['Cá cơm', 'Anchovy'], ['Cá mòi', 'Sardine']],
  [['Cá bướm', 'Butterflyfish'], ['Cá thần tiên', 'Angelfish']],

  // Freshwater fish
  [['Cá diêu hồng', 'Red tilapia'], ['Cá rô đồng', 'Climbing perch']],
  [['Cá chạch', 'Loach'], ['Cá bống', 'Goby']],

  // Reptiles
  [['Rắn mối', 'Skink'], ['Thằn lằn bay', 'Flying lizard']],
  [['Rắn lục', 'Green pit viper'], ['Rắn chuông', 'Rattlesnake']],
  [['Ba ba', 'Softshell turtle'], ['Rùa Hồ Gươm', 'Hoan Kiem turtle']],
  [['Rùa hộp', 'Box turtle'], ['Rùa tai đỏ', 'Red-eared slider']],
])
