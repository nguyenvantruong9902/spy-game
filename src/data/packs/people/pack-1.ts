import { definePack } from '../define'

// Family, relatives and the people close to us. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
export default definePack('people-1', [
  [['Bố', 'Dad'], ['Mẹ', 'Mom'], ['Bố dượng', 'Stepdad'], ['Mẹ kế', 'Stepmom']],
  [['Ông nội', 'Paternal grandfather'], ['Bà nội', 'Paternal grandmother'], ['Ông ngoại', 'Maternal grandfather'], ['Bà ngoại', 'Maternal grandmother']],
  [['Cụ', 'Great-grandparent'], ['Chắt', 'Great-grandchild'], ['Cháu nội', "Grandchild (son's side)"], ['Cháu ngoại', "Grandchild (daughter's side)"]],
  [['Anh trai', 'Older brother'], ['Chị gái', 'Older sister'], ['Em trai', 'Younger brother'], ['Em gái', 'Younger sister']],
  [['Anh em sinh đôi', 'Twins'], ['Con một', 'Only child'], ['Con cả', 'Eldest child'], ['Con út', 'Youngest child']],
  [['Bác', "Parent's older sibling"], ['Chú', "Father's younger brother"], ['Cô', "Father's sister"], ['Dì', "Mother's sister"], ['Cậu', "Mother's brother"]],
  [['Thím', "Wife of father's younger brother"], ['Mợ', "Wife of mother's brother"], ['Dượng', 'Husband of an aunt']],
  [['Anh họ', 'Older male cousin'], ['Chị họ', 'Older female cousin'], ['Em họ', 'Younger cousin']],
  [['Vợ', 'Wife'], ['Chồng', 'Husband'], ['Vợ sắp cưới', 'Bride-to-be'], ['Chồng sắp cưới', 'Groom-to-be']],
  [['Mẹ chồng', "Husband's mother"], ['Bố chồng', "Husband's father"], ['Mẹ vợ', "Wife's mother"], ['Bố vợ', "Wife's father"]],
  [['Con dâu', 'Daughter-in-law'], ['Con rể', 'Son-in-law'], ['Chị dâu', "Older brother's wife"], ['Anh rể', "Older sister's husband"]],
  [['Em dâu', "Younger brother's wife"], ['Em rể', "Younger sister's husband"], ['Chị em bạn dâu', 'Wives of brothers'], ['Anh em cột chèo', 'Husbands of sisters']],
  [['Con nuôi', 'Adopted child'], ['Con riêng', 'Stepchild'], ['Mẹ đơn thân', 'Single mom'], ['Bố đơn thân', 'Single dad'], ['Bố mẹ nuôi', 'Adoptive parents']],
  [['Bà bầu', 'Pregnant woman'], ['Trẻ sơ sinh', 'Newborn'], ['Em bé', 'Baby'], ['Mẹ bỉm sữa', 'New mom']],
  [['Trẻ mẫu giáo', 'Preschooler'], ['Học sinh tiểu học', 'Primary schooler'], ['Học sinh cấp ba', 'High schooler'], ['Sinh viên', 'University student']],
  [['Thanh niên', 'Young adult'], ['Người trung niên', 'Middle-aged person'], ['Người già', 'Elderly person'], ['Cụ già trăm tuổi', 'Centenarian']],
  [['Bạn trai', 'Boyfriend'], ['Bạn gái', 'Girlfriend'], ['Người yêu cũ', 'Ex'], ['Người thầm thương', 'Crush']],
  [['Mối tình đầu', 'First love'], ['Người yêu qua mạng', 'Online romance'], ['Người yêu xa', 'Long-distance partner']],
  [['Bạn thân', 'Best friend'], ['Bạn nối khố', 'Childhood friend'], ['Bạn qua mạng', 'Online friend'], ['Bạn cùng phòng', 'Roommate']],
  [['Bạn cùng lớp', 'Classmate'], ['Bạn cùng bàn', 'Deskmate'], ['Bạn học cũ', 'Old schoolmate'], ['Đàn anh', 'Senior student'], ['Đàn em', 'Junior student']],
  [['Đồng nghiệp', 'Coworker'], ['Sếp', 'Boss'], ['Thực tập sinh', 'Intern'], ['Nhân viên mới', 'New hire'], ['Trưởng phòng', 'Department head']],
  [['Hàng xóm', 'Neighbor'], ['Chủ nhà trọ', 'Landlord'], ['Người thuê nhà', 'Tenant']],
  [['Khách', 'Guest'], ['Người lạ', 'Stranger'], ['Người quen', 'Acquaintance'], ['Khách quen', 'Regular customer']],
  [['Phù dâu', 'Bridesmaid'], ['Phù rể', 'Groomsman'], ['Bà mối', 'Matchmaker'], ['MC đám cưới', 'Wedding MC']],
  [['Cô dâu', 'Bride'], ['Chú rể', 'Groom'], ['Nhà trai', "Groom's family"], ['Nhà gái', "Bride's family"]],
])
