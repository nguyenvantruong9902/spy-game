import { definePack } from '../define'

// Fashion styles, fabrics, patterns, hairstyles, and special-occasion and traditional outfits.
// Each inner list is a group close in meaning: agents get one of them, the spy gets another
// from the same group. Every group is a pair: the same kind of thing with one clear difference
// (Kimono / Hanbok), never just the same topic (Kimono / Vải voan) and never the same thing
// twice (Tóc tém / Tóc pixie).
export default definePack('fashion-2', [
  // Traditional outfits
  [['Áo long bào', 'Dragon robe'], ['Áo nhật bình', 'Nhat binh robe']],
  [['Kimono', 'Kimono'], ['Hanbok', 'Hanbok']],
  [['Hán phục', 'Hanfu'], ['Sườn xám', 'Cheongsam']],

  // Special occasions and uniforms
  [['Váy cưới', 'Wedding dress'], ['Đầm dạ hội', 'Evening gown']],
  [['Bộ vest', 'Suit'], ['Bộ tuxedo', 'Tuxedo']],
  [['Áo cử nhân', 'Graduation gown'], ['Đồng phục học sinh', 'School uniform']],
  [['Đồng phục công ty', 'Company uniform'], ['Quần áo bảo hộ lao động', 'Work overalls']],
  [['Áo lớp', 'Class T-shirt'], ['Áo đấu', 'Sports jersey']],
  [['Áo tang', 'Mourning clothes'], ['Áo lam đi chùa', 'Grey pagoda robe']],

  // Styles
  [['Phong cách vintage', 'Vintage style'], ['Phong cách Y2K', 'Y2K style']],
  [['Phong cách công sở', 'Office style'], ['Phong cách học đường', 'Preppy style']],
  [['Phong cách tối giản', 'Minimalist style'], ['Phong cách thanh lịch', 'Elegant style']],
  [['Phong cách đường phố', 'Streetwear'], ['Phong cách thể thao', 'Sporty style']],
  [['Phong cách bánh bèo', 'Girly style'], ['Phong cách nàng thơ', 'Dreamy muse style']],
  [['Phong cách tiểu thư', 'Ladylike style'], ['Phong cách quý tộc', 'Old money style']],
  [['Phong cách tomboy', 'Tomboy style'], ['Phong cách cá tính', 'Edgy style']],
  [['Phong cách punk', 'Punk style'], ['Phong cách gothic', 'Gothic style']],
  [['Phong cách boho', 'Boho style'], ['Phong cách hippie', 'Hippie style']],
  [['Phong cách Hàn Quốc', 'Korean style'], ['Phong cách Nhật Bản', 'Japanese style']],
  [['Đồ đôi', 'Couple outfits'], ['Đồ gia đình', 'Matching family outfits']],
  [['Đồ si', 'Second-hand clothes'], ['Đồ hiệu', 'Designer clothes']],
  [['Đồ oversize', 'Oversized fit'], ['Đồ ôm body', 'Slim fit']],
  [['Đồ may đo', 'Made-to-measure clothes'], ['Đồ may sẵn', 'Ready-to-wear clothes']],

  // Fabrics
  [['Vải voan', 'Chiffon'], ['Vải phi bóng', 'Satin']],
  [['Vải ren', 'Lace'], ['Vải lưới', 'Mesh fabric']],
  [['Vải đũi', 'Dui fabric'], ['Vải lanh', 'Linen']],
  [['Vải cotton', 'Cotton fabric'], ['Vải thun', 'Stretch jersey']],
  [['Vải nhung', 'Velvet'], ['Vải gấm', 'Brocade']],
  [['Vải nỉ', 'Fleece'], ['Vải dạ', 'Wool felt']],
  [['Vải dù', 'Nylon fabric'], ['Vải bạt', 'Canvas fabric']],
  [['Da thật', 'Genuine leather'], ['Da giả', 'Faux leather']],

  // Patterns
  [['Họa tiết kẻ sọc', 'Stripes'], ['Họa tiết kẻ caro', 'Plaid']],
  [['Họa tiết chấm bi', 'Polka dots'], ['Họa tiết hoa nhí', 'Ditsy floral']],
  [['Họa tiết da báo', 'Leopard print'], ['Họa tiết ngựa vằn', 'Zebra print']],
  [['Họa tiết da rắn', 'Snakeskin print'], ['Họa tiết da cá sấu', 'Crocodile print']],
  [['Họa tiết rằn ri', 'Camouflage'], ['Họa tiết loang màu', 'Tie-dye']],

  // Hairstyles
  [['Tóc đuôi ngựa', 'Ponytail'], ['Tóc búi', 'Hair bun']],
  [['Tóc xõa', 'Hair down'], ['Tóc buộc nửa đầu', 'Half-up hair']],
  [['Tóc tết', 'Braid'], ['Tóc hai chùm', 'Pigtails']],
  [['Tóc duỗi thẳng', 'Straightened hair'], ['Tóc uốn xoăn', 'Permed hair']],
  [['Tóc mái bằng', 'Blunt bangs'], ['Tóc mái thưa', 'Wispy bangs']],
  [['Tóc rẽ ngôi giữa', 'Middle part'], ['Tóc rẽ ngôi lệch', 'Side part']],
  [['Tóc vuốt dựng', 'Spiked hair'], ['Tóc vuốt ngược', 'Slicked-back hair']],
  [['Đầu đinh', 'Buzz cut'], ['Đầu trọc', 'Shaved head']],
  [['Tóc mohican', 'Mohawk'], ['Tóc undercut', 'Undercut']],
  [['Tóc tém', 'Pixie cut'], ['Tóc bob', 'Bob cut']],
  [['Tóc nấm', 'Mushroom cut'], ['Tóc mullet', 'Mullet']],
  [['Tóc afro', 'Afro'], ['Tóc dreadlock', 'Dreadlocks']],
  [['Tóc giả', 'Wig'], ['Tóc nối', 'Hair extensions']],
  [['Tóc bạch kim', 'Platinum blonde hair'], ['Tóc highlight', 'Highlighted hair']],
])
