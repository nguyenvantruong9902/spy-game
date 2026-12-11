import { definePack } from '../define'

// Everyday wear: tops, jackets, trousers, skirts, shoes, bags and small accessories.
// Each inner list is a group close in meaning: agents get one of them, the spy gets another
// from the same group. Every group is a pair: the same kind of thing with one clear difference
// (Áo sơ mi / Áo polo), never just the same topic (Áo sơ mi / Thắt lưng) and never the same
// thing twice (Quần cargo / Quần túi hộp).
export default definePack('fashion-1', [
  // Tops
  [['Áo sơ mi', 'Button-up shirt'], ['Áo polo', 'Polo shirt']],
  [['Áo cổ lọ', 'Turtleneck'], ['Áo cổ tim', 'V-neck top']],
  [['Áo ba lỗ', 'Tank top'], ['Áo hai dây', 'Camisole']],
  [['Áo croptop', 'Crop top'], ['Áo ống', 'Tube top']],
  [['Áo trễ vai', 'Off-shoulder top'], ['Áo hở lưng', 'Backless top']],
  [['Áo hoodie', 'Hoodie'], ['Áo nỉ', 'Sweatshirt']],
  [['Áo ngực', 'Bra'], ['Áo bra thể thao', 'Sports bra']],

  // Jackets and coats
  [['Áo khoác da', 'Leather jacket'], ['Áo khoác bò', 'Denim jacket']],
  [['Áo bomber', 'Bomber jacket'], ['Áo khoác gió', 'Windbreaker']],
  [['Áo gile', 'Waistcoat'], ['Áo cardigan', 'Cardigan']],
  [['Áo blazer', 'Blazer'], ['Áo măng tô', 'Trench coat']],
  [['Áo lông vũ', 'Down jacket'], ['Áo khoác dạ', 'Wool coat']],
  [['Áo poncho', 'Poncho'], ['Áo choàng', 'Cloak']],
  [['Áo chống nắng', 'Sun-protection jacket'], ['Váy chống nắng', 'Sun-protection wrap skirt']],

  // Trousers
  [['Quần âu', 'Dress trousers'], ['Quần kaki', 'Chinos']],
  [['Quần jogger', 'Joggers'], ['Quần túi hộp', 'Cargo pants']],
  [['Quần ống loe', 'Flared pants'], ['Quần ống rộng', 'Wide-leg pants']],
  [['Quần skinny', 'Skinny pants'], ['Quần ống côn', 'Tapered pants']],
  [['Quần legging', 'Leggings'], ['Quần biker', 'Biker shorts']],
  [['Quần tất', 'Tights'], ['Tất lưới', 'Fishnet stockings']],
  [['Quần yếm', 'Overalls'], ['Váy yếm', 'Pinafore dress']],

  // Skirts and dresses
  [['Chân váy chữ A', 'A-line skirt'], ['Chân váy bút chì', 'Pencil skirt']],
  [['Chân váy xếp ly', 'Pleated skirt'], ['Quần váy', 'Skort']],
  [['Đầm suông', 'Shift dress'], ['Đầm xòe', 'Swing dress']],
  [['Đầm ôm', 'Bodycon dress'], ['Đầm hai dây', 'Slip dress']],
  [['Váy maxi', 'Maxi dress'], ['Váy babydoll', 'Babydoll dress']],

  // Home, underwear, swim and sport
  [['Váy ngủ', 'Nightgown'], ['Đồ bộ', 'Lounge set']],
  [['Quần lót', 'Underpants'], ['Quần gen', 'Shapewear']],
  [['Bikini', 'Bikini'], ['Áo tắm một mảnh', 'One-piece swimsuit']],
  [['Quần bơi', 'Swim trunks'], ['Quần đi biển', 'Board shorts']],
  [['Bộ đồ thể thao', 'Tracksuit'], ['Đồ tập gym', 'Gym wear']],
  [['Đồ bầu', 'Maternity clothes'], ['Đồ sơ sinh', 'Newborn clothes']],

  // Shoes and socks
  [['Giày lười', 'Loafers'], ['Giày búp bê', 'Ballet flats']],
  [['Dép tổ ong', 'Honeycomb sandals'], ['Dép sục', 'Rubber clogs']],
  [['Dép quai hậu', 'Strap sandals'], ['Giày chiến binh', 'Gladiator sandals']],
  [['Giày bốt', 'Boots'], ['Ủng cao su', 'Rubber boots']],
  [['Giày đế xuồng', 'Wedge shoes'], ['Giày đế bánh mì', 'Platform shoes']],
  [['Tất cổ ngắn', 'Ankle socks'], ['Tất cổ cao', 'Knee-high socks']],

  // Bags
  [['Túi đeo chéo', 'Crossbody bag'], ['Túi bao tử', 'Belt bag']],
  [['Ví cầm tay', 'Clutch'], ['Túi kẹp nách', 'Shoulder baguette bag']],
  [['Túi tote', 'Tote bag'], ['Túi rút', 'Drawstring bag']],
  [['Túi cói', 'Straw bag'], ['Túi len móc', 'Crochet bag']],

  // Hats and accessories
  [['Mũ tai bèo', 'Bucket hat'], ['Mũ rộng vành', 'Wide-brim hat']],
  [['Mũ nồi', 'Beret'], ['Mũ phớt', 'Fedora']],
  [['Thắt lưng', 'Belt'], ['Dây đeo quần', 'Suspenders']],
  [['Kẹp cà vạt', 'Tie clip'], ['Khuy măng sét', 'Cufflinks']],
  [['Dây buộc tóc', 'Hair tie'], ['Nơ buộc tóc', 'Hair bow']],
  [['Vòng choker', 'Choker'], ['Mặt dây chuyền', 'Pendant']],
  [['Khuyên mũi', 'Nose ring'], ['Khuyên lưỡi', 'Tongue piercing']],
  [['Lắc chân', 'Anklet'], ['Khuyên rốn', 'Belly button ring']],
])
