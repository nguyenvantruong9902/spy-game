import { definePack } from '../define'

// Medicines, treatments, medical tests, fitness and healthy habits. Each inner list is a group
// close in meaning: agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Đi làm / Đi học),
// never just the same topic (Đi làm / Đổ xăng) and never the same thing twice (Kẹt xe / Tắc đường).
export default definePack('health-2', [
  // Medicines
  [['Thuốc hạ sốt', 'Fever reducer'], ['Thuốc giảm đau', 'Painkiller']],
  [['Thuốc kháng sinh', 'Antibiotics'], ['Men vi sinh', 'Probiotics']],
  [['Thuốc nhỏ mắt', 'Eye drops'], ['Thuốc nhỏ mũi', 'Nose drops']],
  [['Siro ho', 'Cough syrup'], ['Viên ngậm ho', 'Throat lozenge']],
  [['Thuốc viên', 'Pill'], ['Thuốc con nhộng', 'Capsule']],
  [['Vitamin C', 'Vitamin C'], ['Canxi', 'Calcium']],
  [['Dầu cá Omega-3', 'Fish oil'], ['Collagen', 'Collagen']],
  [['Thuốc bổ', 'Tonic'], ['Thực phẩm chức năng', 'Dietary supplement']],
  [['Thuốc đông y', 'Traditional medicine'], ['Thuốc tây', 'Western medicine']],
  [['Thuốc mỡ', 'Ointment'], ['Thuốc xịt', 'Medicated spray']],
  [['Kem trị mụn', 'Acne cream'], ['Kem trị sẹo', 'Scar cream']],
  [['Oresol', 'Oral rehydration salts'], ['Nước muối sinh lý', 'Saline solution']],

  // Treatments
  [['Truyền nước', 'IV drip'], ['Truyền máu', 'Blood transfusion']],
  [['Hiến máu', 'Donating blood'], ['Hiến tiểu cầu', 'Donating platelets']],
  [['Châm cứu', 'Acupuncture'], ['Bấm huyệt', 'Acupressure']],
  [['Giác hơi', 'Cupping'], ['Cạo gió', 'Coin rubbing']],
  [['Chườm nóng', 'Hot compress'], ['Chườm lạnh', 'Cold compress']],
  [['Xông lá', 'Herbal steam'], ['Ngâm chân thảo dược', 'Herbal foot soak']],
  [['Bó bột', 'Plaster cast'], ['Nẹp', 'Splint']],
  [['Gây mê', 'General anesthesia'], ['Gây tê', 'Local anesthesia']],
  [['Niềng răng', 'Braces'], ['Trám răng', 'Tooth filling']],
  [['Lấy cao răng', 'Teeth scaling'], ['Tẩy trắng răng', 'Teeth whitening']],
  [['Tiêm botox', 'Botox'], ['Tiêm filler', 'Filler injection']],
  [['Hô hấp nhân tạo', 'CPR'], ['Sơ cứu hóc nghẹn', 'Heimlich maneuver']],
  [['Nhập viện', 'Being admitted to hospital'], ['Xuất viện', 'Being discharged']],
  [['Khám tổng quát', 'General check-up'], ['Tái khám', 'Follow-up visit']],
  [['Đơn thuốc', 'Prescription'], ['Sổ khám bệnh', 'Medical record book']],
  [['Bảo hiểm y tế', 'Health insurance'], ['Bảo hiểm nhân thọ', 'Life insurance']],

  // Tests
  [['Xét nghiệm nước tiểu', 'Urine test'], ['Xét nghiệm ADN', 'DNA test']],
  [['Chụp CT', 'CT scan'], ['Chụp MRI', 'MRI scan']],
  [['Siêu âm', 'Ultrasound'], ['Nội soi', 'Endoscopy']],
  [['Đo đường huyết', 'Blood sugar test'], ['Đo nhịp tim', 'Heart rate check']],
  [['Test nhanh', 'Rapid test'], ['Xét nghiệm PCR', 'PCR test']],
  [['Đo thị lực', 'Eye test'], ['Đo thính lực', 'Hearing test']],
  [['Điện tâm đồ', 'ECG'], ['Điện não đồ', 'EEG']],
  [['Đo chiều cao', 'Measuring height'], ['Đo cân nặng', 'Weighing yourself']],

  // Fitness and healthy habits
  [['Đi bộ 10.000 bước', 'Walking 10,000 steps'], ['Leo cầu thang', 'Taking the stairs']],
  [['Khởi động', 'Warming up'], ['Thả lỏng sau tập', 'Cooling down']],
  [['Tập cardio', 'Cardio'], ['Tập tạ', 'Lifting weights']],
  [['Tăng cơ', 'Bulking'], ['Giảm mỡ', 'Cutting fat']],
  [['Bỏ thuốc lá', 'Quitting smoking'], ['Bỏ rượu bia', 'Quitting alcohol']],
  [['Rửa tay', 'Washing hands'], ['Xịt cồn sát khuẩn', 'Hand sanitizer']],
  [['Tắm nắng', 'Sunbathing'], ['Tắm nước lạnh', 'Cold shower']],
  [['Ngủ đủ 8 tiếng', 'Sleeping 8 hours'], ['Ngủ trước 11 giờ', 'Sleeping before 11pm']],

  // Eating habits
  [['Nhịn ăn gián đoạn', 'Intermittent fasting'], ['Chế độ Keto', 'Keto diet']],
  [['Ăn ít đường', 'Cutting sugar'], ['Ăn ít muối', 'Cutting salt']],
  [['Ăn ít tinh bột', 'Low-carb eating'], ['Ăn nhiều đạm', 'High-protein eating']],
  [['Ăn đúng giờ', 'Eating on schedule'], ['Ăn chậm nhai kỹ', 'Chewing slowly']],
  [['Bỏ bữa', 'Skipping meals'], ['Ăn quá no', 'Overeating']],
  [['Uống đủ nước', 'Staying hydrated'], ['Bỏ nước ngọt', 'Quitting soda']],
])
