import { definePack } from '../define'

// Body parts, organs and common illnesses. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Đi làm / Đi học),
// never just the same topic (Đi làm / Đổ xăng) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('health-1', [
  // Arms, legs, hands and feet
  [['Khuỷu tay', 'Elbow'], ['Đầu gối', 'Knee']],
  [['Cổ tay', 'Wrist'], ['Cổ chân', 'Ankle']],
  [['Móng tay', 'Fingernail'], ['Móng chân', 'Toenail']],
  [['Ngón cái', 'Thumb'], ['Ngón út', 'Little finger']],
  [['Lòng bàn tay', 'Palm'], ['Lòng bàn chân', 'Sole of the foot']],
  [['Bắp tay', 'Biceps'], ['Bắp chân', 'Calf muscle']],
  [['Vai', 'Shoulder'], ['Hông', 'Hip']],
  [['Đùi', 'Thigh'], ['Mông', 'Buttocks']],

  // Face and looks
  [['Lông mày', 'Eyebrow'], ['Lông mi', 'Eyelash']],
  [['Má', 'Cheek'], ['Cằm', 'Chin']],
  [['Môi', 'Lips'], ['Lưỡi', 'Tongue']],
  [['Trán', 'Forehead'], ['Gáy', 'Nape']],
  [['Mắt một mí', 'Monolid eyes'], ['Mắt hai mí', 'Double eyelids']],
  [['Lúm đồng tiền', 'Dimple'], ['Răng khểnh', 'Snaggletooth']],
  [['Nốt ruồi', 'Beauty mark'], ['Tàn nhang', 'Freckles']],
  [['Răng sữa', 'Baby tooth'], ['Răng khôn', 'Wisdom tooth']],
  [['Răng cửa', 'Front tooth'], ['Răng hàm', 'Molar']],
  [['Bụng sáu múi', 'Six-pack abs'], ['Bụng bia', 'Beer belly']],

  // Inside the body
  [['Tim', 'Heart'], ['Phổi', 'Lungs']],
  [['Gan', 'Liver'], ['Thận', 'Kidney']],
  [['Dạ dày', 'Stomach'], ['Ruột', 'Intestines']],
  [['Ruột thừa', 'Appendix'], ['Túi mật', 'Gallbladder']],
  [['Não', 'Brain'], ['Tủy sống', 'Spinal cord']],
  [['Khí quản', 'Windpipe'], ['Thực quản', 'Esophagus']],
  [['Xương sườn', 'Rib'], ['Xương đòn', 'Collarbone']],
  [['Hộp sọ', 'Skull'], ['Xương chậu', 'Pelvis']],
  [['Mạch máu', 'Blood vessel'], ['Dây thần kinh', 'Nerve']],
  [['Amidan', 'Tonsils'], ['Yết hầu', "Adam's apple"]],
  [['Hồng cầu', 'Red blood cell'], ['Bạch cầu', 'White blood cell']],
  [['Nhóm máu O', 'Blood type O'], ['Nhóm máu AB', 'Blood type AB']],

  // Common illnesses
  [['Covid', 'Covid'], ['Cúm A', 'Influenza A']],
  [['Sốt xuất huyết', 'Dengue fever'], ['Sốt rét', 'Malaria']],
  [['Thủy đậu', 'Chickenpox'], ['Sởi', 'Measles']],
  [['Quai bị', 'Mumps'], ['Tay chân miệng', 'Hand, foot and mouth disease']],
  [['Viêm xoang', 'Sinusitis'], ['Viêm tai giữa', 'Ear infection']],
  [['Hen suyễn', 'Asthma'], ['Viêm phế quản', 'Bronchitis']],
  [['Ngộ độc thực phẩm', 'Food poisoning'], ['Rối loạn tiêu hóa', 'Indigestion']],
  [['Huyết áp cao', 'High blood pressure'], ['Tiểu đường', 'Diabetes']],
  [['Thiếu máu', 'Anemia'], ['Hạ đường huyết', 'Low blood sugar']],
  [['Bệnh gút', 'Gout'], ['Viêm khớp', 'Arthritis']],
  [['Thoát vị đĩa đệm', 'Slipped disc'], ['Gai cột sống', 'Spinal bone spur']],
  [['Béo phì', 'Obesity'], ['Suy dinh dưỡng', 'Malnutrition']],

  // Eyes, teeth, skin and hair
  [['Cận thị', 'Nearsightedness'], ['Viễn thị', 'Farsightedness']],
  [['Đau mắt đỏ', 'Pink eye'], ['Lẹo mắt', 'Stye']],
  [['Sâu răng', 'Tooth decay'], ['Viêm lợi', 'Gum disease']],
  [['Lang ben', 'Tinea versicolor'], ['Hắc lào', 'Ringworm']],
  [['Gàu', 'Dandruff'], ['Tóc chẻ ngọn', 'Split ends']],
  [['Hôi chân', 'Smelly feet'], ['Hôi nách', 'Body odor']],
  [['Rụng tóc', 'Hair loss'], ['Tóc bạc', 'Gray hair']],
  [['Mộng du', 'Sleepwalking'], ['Nói mớ', 'Sleep talking']],
])
