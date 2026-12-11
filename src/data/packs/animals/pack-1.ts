import { definePack } from '../define'

// Everyday animals everyone knows. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Hổ / Sư tử),
// never just the same topic (Hổ / Chuồng thú) and never the same thing twice (Heo / Lợn).
export default definePack('animals-1', [
  // Big cats and bears
  [['Con hổ', 'Tiger'], ['Sư tử', 'Lion']],
  [['Con báo', 'Leopard'], ['Báo săn', 'Cheetah']],
  [['Con gấu', 'Bear'], ['Gấu Bắc Cực', 'Polar bear']],
  [['Gấu trúc', 'Panda'], ['Con lười', 'Sloth']],
  [['Chuột túi', 'Kangaroo'], ['Gấu túi', 'Koala']],

  // Primates
  [['Đười ươi', 'Orangutan'], ['Khỉ đột', 'Gorilla']],
  [['Con khỉ', 'Monkey'], ['Con sóc', 'Squirrel']],

  // Big animals and farm animals
  [['Con voi', 'Elephant'], ['Tê giác', 'Rhino']],
  [['Hà mã', 'Hippo'], ['Con lợn', 'Pig']],
  [['Hươu cao cổ', 'Giraffe'], ['Ngựa vằn', 'Zebra']],
  [['Con ngựa', 'Horse'], ['Kỳ lân', 'Unicorn']],
  [['Lạc đà', 'Camel'], ['Lạc đà không bướu', 'Llama']],
  [['Con dê', 'Goat'], ['Con cừu', 'Sheep']],
  [['Con trâu', 'Buffalo'], ['Con bò', 'Cow']],
  [['Con hươu', 'Deer'], ['Linh dương', 'Antelope']],

  // Poultry and big birds
  [['Con gà', 'Chicken'], ['Con vịt', 'Duck']],
  [['Con ngỗng', 'Goose'], ['Thiên nga', 'Swan']],
  [['Đà điểu', 'Ostrich'], ['Hồng hạc', 'Flamingo']],
  [['Con vẹt', 'Parrot'], ['Chim công', 'Peacock']],

  // Pets and small mammals
  [['Con chó', 'Dog'], ['Con mèo', 'Cat']],
  [['Con thỏ', 'Rabbit'], ['Chuột hamster', 'Hamster']],
  [['Con chuột', 'Mouse'], ['Con dơi', 'Bat']],
  [['Con nhím', 'Hedgehog'], ['Con tê tê', 'Pangolin']],
  [['Hải ly', 'Beaver'], ['Rái cá', 'Otter']],
  [['Con cáo', 'Fox'], ['Chó sói', 'Wolf']],
  [['Gấu mèo', 'Raccoon'], ['Con chồn', 'Weasel']],

  // Reptiles and amphibians
  [['Con rắn', 'Snake'], ['Con lươn', 'Eel']],
  [['Con trăn', 'Python'], ['Rắn hổ mang', 'Cobra']],
  [['Thằn lằn', 'Lizard'], ['Kỳ đà', 'Monitor lizard']],
  [['Tắc kè hoa', 'Chameleon'], ['Con ếch', 'Frog']],
  [['Con rùa', 'Turtle'], ['Ốc sên', 'Snail']],
  [['Cá sấu', 'Crocodile'], ['Cá mập', 'Shark']],

  // Sea
  [['Cá voi', 'Whale'], ['Cá heo', 'Dolphin']],
  [['Hải cẩu', 'Seal'], ['Chim cánh cụt', 'Penguin']],
  [['Bạch tuộc', 'Octopus'], ['Con mực', 'Squid']],
  [['Con sứa', 'Jellyfish'], ['Sao biển', 'Starfish']],
  [['Cá ngựa', 'Seahorse'], ['Cá hề', 'Clownfish']],
  [['Cá vàng', 'Goldfish'], ['Cá chép', 'Carp']],

  // Small birds
  [['Chim bồ câu', 'Pigeon'], ['Con quạ', 'Crow']],
  [['Chim sẻ', 'Sparrow'], ['Chim gõ kiến', 'Woodpecker']],
  [['Chim chào mào', 'Bulbul'], ['Chim vành khuyên', 'White-eye']],
  [['Đại bàng', 'Eagle'], ['Cú mèo', 'Owl']],

  // Bugs
  [['Con ong', 'Bee'], ['Con kiến', 'Ant']],
  [['Con bướm', 'Butterfly'], ['Chuồn chuồn', 'Dragonfly']],
  [['Đom đóm', 'Firefly'], ['Bọ rùa', 'Ladybug']],
  [['Con muỗi', 'Mosquito'], ['Con ruồi', 'Fly']],
  [['Con nhện', 'Spider'], ['Bọ cạp', 'Scorpion']],
  [['Con giun', 'Earthworm'], ['Con tằm', 'Silkworm']],
  [['Ve sầu', 'Cicada'], ['Châu chấu', 'Grasshopper']],

  // Legends
  [['Khủng long', 'Dinosaur'], ['Con rồng', 'Dragon']],
])
