import { definePack } from '../define'

// Family, relatives and the people close to us. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Ông nội / Ông ngoại),
// never just the same topic (Cô dâu / Nhà trai) and never the same thing twice (Bố / Ba).
export default definePack('people-1', [
  // Parents and grandparents
  [['Bố', 'Dad'], ['Mẹ', 'Mom']],
  [['Bố dượng', 'Stepdad'], ['Mẹ kế', 'Stepmom']],
  [['Ông nội', 'Paternal grandfather'], ['Ông ngoại', 'Maternal grandfather']],
  [['Bà nội', 'Paternal grandmother'], ['Bà ngoại', 'Maternal grandmother']],
  [['Cháu nội', "Grandchild (son's side)"], ['Cháu ngoại', "Grandchild (daughter's side)"]],
  [['Cụ', 'Great-grandparent'], ['Chắt', 'Great-grandchild']],

  // Brothers and sisters
  [['Anh trai', 'Older brother'], ['Chị gái', 'Older sister']],
  [['Em trai', 'Younger brother'], ['Em gái', 'Younger sister']],
  [['Con cả', 'Eldest child'], ['Con út', 'Youngest child']],
  [['Anh em sinh đôi', 'Twins'], ['Con một', 'Only child']],

  // Uncles, aunts and cousins
  [['Bác', "Parent's older sibling"], ['Chú', "Father's younger brother"]],
  [['Cô', "Father's sister"], ['Dì', "Mother's sister"]],
  [['Cậu', "Mother's brother"], ['Dượng', 'Husband of an aunt']],
  [['Thím', "Wife of father's younger brother"], ['Mợ', "Wife of mother's brother"]],
  [['Anh họ', 'Older male cousin'], ['Chị họ', 'Older female cousin']],

  // Marriage and in-laws
  [['Vợ', 'Wife'], ['Vợ sắp cưới', 'Bride-to-be']],
  [['Chồng', 'Husband'], ['Chồng sắp cưới', 'Groom-to-be']],
  [['Mẹ chồng', "Husband's mother"], ['Mẹ vợ', "Wife's mother"]],
  [['Bố chồng', "Husband's father"], ['Bố vợ', "Wife's father"]],
  [['Con dâu', 'Daughter-in-law'], ['Con rể', 'Son-in-law']],
  [['Chị dâu', "Older brother's wife"], ['Em dâu', "Younger brother's wife"]],
  [['Anh rể', "Older sister's husband"], ['Em rể', "Younger sister's husband"]],
  [['Chị em bạn dâu', 'Wives of brothers'], ['Anh em cột chèo', 'Husbands of sisters']],
  [['Con nuôi', 'Adopted child'], ['Con riêng', 'Stepchild']],
  [['Mẹ đơn thân', 'Single mom'], ['Bố đơn thân', 'Single dad']],

  // Ages and stages
  [['Bà bầu', 'Pregnant woman'], ['Mẹ bỉm sữa', 'New mom']],
  [['Trẻ sơ sinh', 'Newborn'], ['Em bé', 'Baby']],
  [['Trẻ mẫu giáo', 'Preschooler'], ['Học sinh tiểu học', 'Primary schooler']],
  [['Học sinh cấp ba', 'High schooler'], ['Sinh viên', 'University student']],
  [['Thanh niên', 'Young adult'], ['Người trung niên', 'Middle-aged person']],
  [['Người già', 'Elderly person'], ['Cụ già trăm tuổi', 'Centenarian']],

  // Love
  [['Bạn trai', 'Boyfriend'], ['Bạn gái', 'Girlfriend']],
  [['Mối tình đầu', 'First love'], ['Người thầm thương', 'Crush']],
  [['Người yêu cũ', 'Ex'], ['Người yêu xa', 'Long-distance partner']],
  [['Người yêu qua mạng', 'Online romance'], ['Bạn qua mạng', 'Online friend']],

  // Friends and school
  [['Bạn thân', 'Best friend'], ['Bạn nối khố', 'Childhood friend']],
  [['Bạn cùng lớp', 'Classmate'], ['Bạn học cũ', 'Old schoolmate']],
  [['Bạn cùng bàn', 'Deskmate'], ['Bạn cùng phòng', 'Roommate']],
  [['Đàn anh', 'Senior student'], ['Đàn em', 'Junior student']],

  // Work
  [['Đồng nghiệp', 'Coworker'], ['Sếp', 'Boss']],
  [['Trưởng phòng', 'Department head'], ['Phó phòng', 'Deputy department head']],
  [['Thực tập sinh', 'Intern'], ['Nhân viên mới', 'New hire']],

  // Neighbors and others
  [['Hàng xóm', 'Neighbor'], ['Đồng hương', 'Person from your hometown']],
  [['Chủ nhà trọ', 'Landlord'], ['Người thuê nhà', 'Tenant']],
  [['Người lạ', 'Stranger'], ['Người quen', 'Acquaintance']],
  [['Khách', 'Guest'], ['Khách quen', 'Regular customer']],

  // Weddings
  [['Cô dâu', 'Bride'], ['Chú rể', 'Groom']],
  [['Phù dâu', 'Bridesmaid'], ['Phù rể', 'Groomsman']],
  [['Nhà trai', "Groom's family"], ['Nhà gái', "Bride's family"]],
  [['Bà mối', 'Matchmaker'], ['MC đám cưới', 'Wedding MC']],
])
