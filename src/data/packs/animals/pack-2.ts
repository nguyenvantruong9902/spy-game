import { definePack } from '../define'

// Breeds, wild species and less common animals. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Gấu ngựa / Gấu chó),
// never just the same topic (Con cóc / Ao làng) and never the same thing twice (Heo / Lợn).
export default definePack('animals-2', [
  // Wild cats
  [['Báo đen', 'Black panther'], ['Báo đốm', 'Jaguar']],
  [['Báo tuyết', 'Snow leopard'], ['Linh miêu', 'Lynx']],

  // Dog and cat breeds
  [['Chó Husky', 'Husky'], ['Chó Phú Quốc', 'Phu Quoc ridgeback']],
  [['Chó Corgi', 'Corgi'], ['Chó Chihuahua', 'Chihuahua']],
  [['Chó Poodle', 'Poodle'], ['Chó Phốc sóc', 'Pomeranian']],
  [['Mèo Ba Tư', 'Persian cat'], ['Mèo Xiêm', 'Siamese cat']],
  [['Mèo Anh lông ngắn', 'British shorthair'], ['Mèo tai cụp', 'Scottish fold']],

  // Small mammals
  [['Sóc bay', 'Flying squirrel'], ['Sóc chuột', 'Chipmunk']],
  [['Chuột chù', 'Shrew'], ['Chuột chũi', 'Mole']],
  [['Chuột lang', 'Guinea pig'], ['Chồn sương', 'Ferret']],

  // Primates
  [['Tinh tinh', 'Chimpanzee'], ['Khỉ đầu chó', 'Baboon']],
  [['Vượn', 'Gibbon'], ['Voọc', 'Langur']],

  // Hoofed animals
  [['Tuần lộc', 'Reindeer'], ['Nai sừng tấm', 'Moose']],
  [['Hươu sao', 'Sika deer'], ['Con hoẵng', 'Muntjac']],
  [['Bò tót', 'Gaur'], ['Bò rừng bison', 'Bison']],
  [['Bò Tây Tạng', 'Yak'], ['Bò sữa', 'Dairy cow']],
  [['Con lừa', 'Donkey'], ['Con la', 'Mule']],
  [['Lợn rừng', 'Wild boar'], ['Heo vòi', 'Tapir']],

  // Bears and wild dogs
  [['Gấu ngựa', 'Asian black bear'], ['Gấu chó', 'Sun bear']],
  [['Chó rừng', 'Jackal'], ['Sói đồng cỏ', 'Coyote']],
  [['Linh cẩu', 'Hyena'], ['Kền kền', 'Vulture']],

  // Sea
  [['Cá voi xanh', 'Blue whale'], ['Cá voi sát thủ', 'Orca']],
  [['Sư tử biển', 'Sea lion'], ['Hải mã', 'Walrus']],
  [['Cá ngừ', 'Tuna'], ['Cá hồi', 'Salmon']],
  [['Cá kiếm', 'Swordfish'], ['Cá đuối', 'Stingray']],
  [['Cá nóc', 'Pufferfish'], ['Nhím biển', 'Sea urchin']],
  [['Hải sâm', 'Sea cucumber'], ['San hô', 'Coral']],
  [['Con hàu', 'Oyster'], ['Con sò', 'Clam']],
  [['Ốc mượn hồn', 'Hermit crab'], ['Tôm hùm đất', 'Crayfish']],

  // Freshwater and aquarium fish
  [['Cá rô phi', 'Tilapia'], ['Cá lóc', 'Snakehead fish']],
  [['Cá trê', 'Catfish'], ['Cá tra', 'Pangasius']],
  [['Cá trắm', 'Grass carp'], ['Cá mè', 'Silver carp']],
  [['Cá koi', 'Koi'], ['Cá rồng', 'Arowana']],
  [['Cá betta', 'Betta fish'], ['Cá bảy màu', 'Guppy']],

  // Reptiles and amphibians
  [['Rùa biển', 'Sea turtle'], ['Rùa cạn', 'Tortoise']],
  [['Kỳ nhông', 'Iguana'], ['Tắc kè', 'Gecko']],
  [['Con cóc', 'Toad'], ['Ếch cây', 'Tree frog']],
  [['Nòng nọc', 'Tadpole'], ['Kỳ giông', 'Salamander']],

  // Birds
  [['Gà tây', 'Turkey'], ['Gà lôi', 'Pheasant']],
  [['Chim cút', 'Quail'], ['Chim ruồi', 'Hummingbird']],
  [['Con cò', 'Stork'], ['Con diệc', 'Heron']],
  [['Bồ nông', 'Pelican'], ['Mòng biển', 'Seagull']],
  [['Chim họa mi', 'Nightingale'], ['Chim sơn ca', 'Skylark']],
  [['Chim sáo', 'Myna'], ['Chim chích chòe', 'Magpie robin']],
  [['Chim én', 'Swallow'], ['Chim yến', 'Swiftlet']],
  [['Chim ưng', 'Falcon'], ['Diều hâu', 'Hawk']],

  // Bugs and crawlers
  [['Bọ ngựa', 'Praying mantis'], ['Bọ que', 'Stick insect']],
  [['Bọ cánh cứng', 'Beetle'], ['Con dế', 'Cricket']],
  [['Con rết', 'Centipede'], ['Cuốn chiếu', 'Millipede']],
  [['Con đỉa', 'Leech'], ['Sâu bướm', 'Caterpillar']],
])
