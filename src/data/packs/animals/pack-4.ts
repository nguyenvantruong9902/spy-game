import { definePack } from '../define'

// More birds, bugs, sea life, Vietnamese breeds and animal sounds. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Bò biển / Lợn biển),
// never just the same topic (Chó sủa / Chuồng chó) and never the same thing twice (Heo / Lợn).
export default definePack('animals-4', [
  // Birds
  [['Chim khướu', 'Laughingthrush'], ['Chim chích bông', 'Tailorbird']],
  [['Chim cu gáy', 'Spotted dove'], ['Chim cuốc', 'Waterhen']],
  [['Chim bìm bịp', 'Coucal'], ['Chim chèo bẻo', 'Drongo']],
  [['Con vạc', 'Night heron'], ['Chim le le', 'Little grebe']],
  [['Chim hoàng yến', 'Canary'], ['Vẹt yến phụng', 'Budgie']],
  [['Chim ác là', 'Magpie'], ['Chim giẻ cùi', 'Jay']],
  [['Chim bạc má', 'Great tit'], ['Chim chìa vôi', 'Wagtail']],
  [['Chim đầu rìu', 'Hoopoe'], ['Chim vàng anh', 'Oriole']],

  // Bugs
  [['Con gián', 'Cockroach'], ['Con mọt', 'Weevil']],
  [['Cánh cam', 'Green chafer beetle'], ['Con xén tóc', 'Longhorn beetle']],
  [['Kiến lửa', 'Fire ant'], ['Kiến ba khoang', 'Rove beetle']],
  [['Con cà niễng', 'Diving beetle'], ['Con gọng vó', 'Water strider']],
  [['Con muỗm', 'Katydid'], ['Bọ lá', 'Leaf insect']],
  [['Con tò vò', 'Mud dauber'], ['Ong bầu', 'Carpenter bee']],

  // Sea
  [['Cá mặt trăng', 'Ocean sunfish'], ['Cá bơn', 'Flounder']],
  [['Cá chuồn', 'Flying fish'], ['Cá buồm', 'Sailfish']],
  [['Cá mao tiên', 'Lionfish'], ['Cá mặt quỷ', 'Stonefish']],
  [['Rắn biển', 'Sea snake'], ['Cá chình biển', 'Moray eel']],
  [['Bò biển', 'Dugong'], ['Lợn biển', 'Manatee']],
  [['Kỳ lân biển', 'Narwhal'], ['Cá voi trắng', 'Beluga']],
  [['Hải quỳ', 'Sea anemone'], ['Bọt biển', 'Sea sponge']],
  [['Con sam', 'Horseshoe crab'], ['Tôm tít', 'Mantis shrimp']],
  [['Cá nhà táng', 'Sperm whale'], ['Cá voi lưng gù', 'Humpback whale']],
  [['Ốc anh vũ', 'Nautilus'], ['Sên biển', 'Sea slug']],
  [['Cua dừa', 'Coconut crab'], ['Cua nhện', 'Spider crab']],

  // Odd fish
  [['Cá piranha', 'Piranha'], ['Cá sấu hỏa tiễn', 'Alligator gar']],
  [['Cá thòi lòi', 'Mudskipper'], ['Cá phổi', 'Lungfish']],

  // Wild mammals
  [['Cầy mangut', 'Mongoose'], ['Lửng mật', 'Honey badger']],
  [['Thú ăn kiến', 'Anteater'], ['Con tatu', 'Armadillo']],
  [['Khỉ vòi', 'Proboscis monkey'], ['Khỉ mũi hếch', 'Snub-nosed monkey']],
  [['Sao la', 'Saola'], ['Hươu xạ', 'Musk deer']],
  [['Chuột lang nước', 'Capybara'], ['Con dúi', 'Bamboo rat']],
  [['Chuột đồng', 'Field rat'], ['Chuột cống', 'Sewer rat']],
  [['Dơi quỷ', 'Vampire bat'], ['Cáo bay', 'Flying fox']],

  // Baby animals
  [['Hổ con', 'Tiger cub'], ['Gấu con', 'Bear cub']],
  [['Ngựa con', 'Foal'], ['Nghé', 'Buffalo calf']],

  // Farm animals and breeds
  [['Gà Đông Tảo', 'Dong Tao chicken'], ['Gà tre', 'Bantam']],
  [['Ngựa lùn', 'Pony'], ['Ngựa đua', 'Racehorse']],
  [["Chó H'Mông cộc đuôi", 'Hmong bobtail dog'], ['Chó Bắc Hà', 'Bac Ha dog']],
  [['Chó đốm', 'Dalmatian'], ['Chó Bulldog', 'Bulldog']],
  [['Mèo Bengal', 'Bengal cat'], ['Mèo Ragdoll', 'Ragdoll cat']],

  // Reptiles and frogs
  [['Rắn ráo', 'Rat snake'], ['Rắn nước', 'Water snake']],
  [['Rắn cạp nong', 'Banded krait'], ['Rắn san hô', 'Coral snake']],
  [['Ễnh ương', 'Bullfrog'], ['Con nhái', 'Little frog']],

  // Legends
  [['Nhân mã', 'Centaur'], ['Nhân sư', 'Sphinx']],
  [['Thủy quái', 'Sea monster'], ['Rắn chín đầu', 'Hydra']],

  // Animal sounds
  [['Chó tru', 'Dog howling'], ['Sói hú', 'Wolf howling']],
  [['Mèo kêu meo meo', 'Meowing'], ['Lợn kêu ụt ịt', 'Oinking']],
  [['Gà gáy', 'Crowing'], ['Vịt kêu quạc quạc', 'Quacking']],
  [['Ngựa hí', 'Neighing'], ['Bò rống', 'Mooing']],
])
