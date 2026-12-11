import { definePack } from '../define'

// Special transport: work and emergency vehicles, old-fashioned and fun rides, rarer boats,
// trains and planes, and the parts and signs most people only half know.
// Each inner list is a group close in meaning: agents get one of them, the spy gets another.
// Every group is a pair: the same kind of thing with one clear difference (Xe tang / Xe cưới),
// never just the same topic (Xe tang / Mỏ neo) and never the same thing twice (Xe lu / Xe hủ lô).
export default definePack('transport-2', [
  // Work vehicles
  [['Xe cứu hộ', 'Tow truck'], ['Xe chở ô tô', 'Car carrier truck']],
  [['Xe rác', 'Garbage truck'], ['Xe hút bể phốt', 'Septic truck']],
  [['Xe quét đường', 'Street sweeper truck'], ['Xe phun nước', 'Water truck']],
  [['Xe chở tiền', 'Armored cash truck'], ['Xe cảnh sát', 'Police car']],
  [['Xe bồn', 'Tanker truck'], ['Xe đông lạnh', 'Refrigerated truck']],
  [['Xe tăng', 'Tank'], ['Xe bọc thép', 'Armored vehicle']],
  [['Xe lu', 'Road roller'], ['Xe ủi', 'Bulldozer']],
  [['Xe xúc', 'Excavator'], ['Xe nâng', 'Forklift']],
  [['Máy cày', 'Tractor'], ['Máy gặt đập', 'Combine harvester']],
  [['Đầu máy xe lửa', 'Locomotive'], ['Xe đầu kéo', 'Semi-truck tractor']],

  // Special cars and bikes
  [['Xe mui trần', 'Convertible'], ['Xe limousine', 'Limousine']],
  [['Siêu xe', 'Supercar'], ['Xe cổ', 'Vintage car']],
  [['Xe tang', 'Hearse'], ['Xe cưới', 'Wedding car']],
  [['Xe golf', 'Golf cart'], ['Xe điện du lịch', 'Sightseeing electric cart']],
  [['Xe bay', 'Flying car'], ['Ba lô phản lực', 'Jetpack']],
  [['Xe cắm trại', 'Camper van'], ['Xe bán đồ ăn lưu động', 'Food truck']],
  [['Xe phân khối lớn', 'Big motorbike'], ['Xe mô tô thùng', 'Sidecar motorcycle']],
  [['Xe cào cào', 'Dirt bike'], ['Xe địa hình bốn bánh', 'Quad bike']],
  [['Xe đạp đôi', 'Tandem bike'], ['Xe đạp gấp', 'Folding bike']],
  [['Xe điện cân bằng', 'Hoverboard'], ['Xe điện một bánh', 'Electric unicycle']],
  [['Xe trượt tuyết', 'Sled'], ['Mô tô trượt tuyết', 'Snowmobile']],

  // Old-fashioned
  [['Xe ngựa', 'Horse carriage'], ['Xe bò', 'Ox cart']],
  [['Kiệu', 'Palanquin'], ['Xe kéo tay', 'Rickshaw']],
  [['Xích lô', 'Cyclo'], ['Xe lôi', 'Motorized rickshaw']],
  [['Xe công nông', 'Farm truck'], ['Xe lam', 'Three-wheeled minibus']],

  // Trains
  [['Tàu cao tốc', 'Bullet train'], ['Tàu đệm từ', 'Maglev train']],
  [['Tàu hơi nước', 'Steam train'], ['Tàu hàng', 'Freight train']],
  [['Tàu điện trên cao', 'Elevated train'], ['Tàu một ray', 'Monorail']],
  [['Toa giường nằm', 'Sleeper car'], ['Toa ăn', 'Dining car']],

  // Boats
  [['Thuyền rồng', 'Dragon boat'], ['Ghe ngo', 'Ngo boat']],
  [['Bè tre', 'Bamboo raft'], ['Thuyền độc mộc', 'Dugout canoe']],
  [['Tàu phá băng', 'Icebreaker'], ['Tàu chở dầu', 'Oil tanker']],
  [['Tàu kéo', 'Tugboat'], ['Sà lan', 'Barge']],
  [['Tàu đệm khí', 'Hovercraft'], ['Tàu cánh ngầm', 'Hydrofoil']],
  [['Thủy phi cơ', 'Seaplane'], ['Xe lội nước', 'Amphibious vehicle']],
  [['Bánh lái', 'Rudder'], ['Chân vịt', 'Ship propeller']],
  [['Mỏ neo', 'Anchor'], ['Phao tiêu', 'Buoy']],

  // Planes
  [['Máy bay phản lực', 'Jet plane'], ['Máy bay cánh quạt', 'Propeller plane']],
  [['Máy bay chiến đấu', 'Fighter jet'], ['Máy bay ném bom', 'Bomber plane']],
  [['Máy bay vận tải', 'Cargo plane'], ['Máy bay cứu hỏa', 'Firefighting plane']],
  [['Buồng lái', 'Cockpit'], ['Khoang hành khách', 'Passenger cabin']],

  // Parts, sounds and signs
  [['Phanh đĩa', 'Disc brake'], ['Phanh cơ', 'Drum brake']],
  [['Mâm xe', 'Wheel rim'], ['Nan hoa', 'Spokes']],
  [['Bugi', 'Spark plug'], ['Bình xăng con', 'Carburetor']],
  [['Giảm xóc', 'Shock absorber'], ['Ống bô', 'Exhaust pipe']],
  [['Còi tàu', 'Train whistle'], ['Còi hú', 'Siren']],
  [['Biển báo thú qua đường', 'Animal crossing sign'], ['Biển báo đá lở', 'Falling rocks sign']],
  [['Biển cấm còi', 'No horn sign'], ['Biển hạn chế trọng tải', 'Weight limit sign']],
  [['Thẻ thu phí không dừng', 'Electronic toll tag'], ['Vé cầu đường', 'Toll ticket']],
  [['Biển báo đường sắt', 'Railway crossing sign'], ['Biển báo người đi bộ', 'Pedestrian crossing sign']],
])
