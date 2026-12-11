import { definePack } from '../define'

// Festivals, holidays and customs, in Vietnam and around the world. Each inner list is a group
// close in meaning: agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Tết Nguyên Đán / Tết Dương lịch),
// never just the same topic (Tết Trung Thu / Đèn ông sao) and never the same thing twice (Tết Nguyên Tiêu / Rằm tháng Giêng).
export default definePack('culture-1', [
  // Vietnamese festivals
  [['Tết Nguyên Đán', 'Lunar New Year'], ['Tết Dương lịch', "New Year's Day"]],
  [['Tết Trung Thu', 'Mid-Autumn Festival'], ['Rằm tháng Giêng', 'First full moon of the year']],
  [['Tết Đoan Ngọ', 'Double Fifth Festival'], ['Tết Hàn Thực', 'Cold Food Festival']],
  [['Tết Thanh Minh', 'Tomb-Sweeping Day'], ['Lễ Vu Lan', 'Vu Lan Festival']],
  [['Giỗ Tổ Hùng Vương', "Hung Kings' Day"], ['Lễ khai ấn Đền Trần', 'Tran Temple seal festival']],
  [['Lễ hội chùa Hương', 'Perfume Pagoda Festival'], ['Lễ hội Yên Tử', 'Yen Tu Festival']],
  [['Festival Huế', 'Hue Festival'], ['Festival Hoa Đà Lạt', 'Da Lat Flower Festival']],
  [['Lễ hội Kate', 'Kate Festival'], ['Lễ hội Ok Om Bok', 'Ok Om Bok Festival']],
  [['Lễ hội chọi trâu', 'Buffalo fighting festival'], ['Hội đua bò', 'Ox racing festival']],
  [['Múa lân', 'Lion dance'], ['Múa rồng', 'Dragon dance']],
  [['Lễ duyệt binh', 'Military parade'], ['Diễu hành xe hoa', 'Float parade']],

  // Holidays and special days
  [['Lễ Phật Đản', "Buddha's Birthday"], ['Lễ Giáng sinh', 'Christmas']],
  [['Lễ Phục sinh', 'Easter'], ['Lễ Tạ ơn', 'Thanksgiving']],
  [['Halloween', 'Halloween'], ['Lễ cúng cô hồn', 'Hungry ghost offering']],
  [['Ngày Valentine', "Valentine's Day"], ['Lễ Thất tịch', 'Qixi Festival']],
  [['Quốc tế Phụ nữ 8/3', "International Women's Day"], ['Ngày Phụ nữ Việt Nam 20/10', "Vietnamese Women's Day"]],
  [['Ngày Nhà giáo Việt Nam', "Teachers' Day"], ['Ngày Thầy thuốc Việt Nam', "Doctors' Day"]],
  [['Ngày của Mẹ', "Mother's Day"], ['Ngày của Cha', "Father's Day"]],
  [['Quốc tế Lao động', 'Labour Day'], ['Quốc tế Thiếu nhi', "Children's Day"]],
  [['Quốc khánh', 'National Day'], ['Ngày Giải phóng miền Nam', 'Reunification Day']],
  [['Ngày Thương binh Liệt sĩ', "War Invalids and Martyrs' Day"], ['Ngày Quân đội Nhân dân', "People's Army Day"]],
  [['Black Friday', 'Black Friday'], ['Ngày Độc thân 11/11', "Singles' Day"]],
  [['Ngày Trái Đất', 'Earth Day'], ['Giờ Trái Đất', 'Earth Hour']],
  [['Cá tháng Tư', "April Fools' Day"], ['Thứ Sáu ngày 13', 'Friday the 13th']],
  [['Tháng Ramadan', 'Ramadan'], ['Mùa Chay', 'Lent']],

  // World festivals
  [['Lễ hội Té nước', 'Water-splashing festival'], ['Lễ hội Ném cà chua', 'Tomato-throwing festival']],
  [['Lễ hội Holi', 'Holi'], ['Lễ hội Diwali', 'Diwali']],
  [['Lễ hội Carnival', 'Carnival'], ['Lễ hội bia Oktoberfest', 'Oktoberfest']],

  // Tet and holiday customs
  [['Xông đất', 'First-footing'], ['Hái lộc đầu năm', 'Picking New Year buds']],
  [['Khai bút đầu năm', 'First writing of the year'], ['Xin chữ đầu năm', 'Asking for New Year calligraphy']],
  [['Thả cá chép', 'Releasing carp'], ['Phóng sinh chim', 'Releasing birds']],
  [['Kiêng quét nhà ngày Tết', 'No sweeping at Tet'], ['Kiêng vay mượn đầu năm', 'No borrowing at New Year']],
  [['Cây nêu ngày Tết', 'Tet bamboo pole'], ['Cây thông Noel', 'Christmas tree']],
  [['Thiệp Giáng sinh', 'Christmas card'], ['Thiệp chúc Tết', 'Tet greeting card']],
  [['Bí ngô Halloween', "Jack-o'-lantern"], ['Trứng Phục sinh', 'Easter egg']],
  [['Treo tất Noel', 'Hanging Christmas stockings'], ['Xin kẹo Halloween', 'Trick-or-treating']],
  [['Rước đèn Trung Thu', 'Lantern procession'], ['Phá cỗ Trung Thu', 'Mid-Autumn feast']],
  [['Đèn ông sao', 'Star lantern'], ['Đèn kéo quân', 'Revolving lantern']],

  // Worship and memorials
  [['Thờ cúng tổ tiên', 'Ancestor worship'], ['Thờ Mẫu', 'Mother Goddess worship']],
  [['Lễ cầu an', 'Prayer for peace'], ['Lễ cầu siêu', 'Prayer for the dead']],
  [['Cúng 49 ngày', '49-day memorial'], ['Cúng 100 ngày', '100-day memorial']],
  [['Lễ rửa tội', 'Baptism'], ['Lễ xưng tội', 'Confession']],

  // Family occasions
  [['Lễ dạm ngõ', 'Pre-engagement visit'], ['Lễ vu quy', "Bride's farewell ceremony"]],
  [['Rước dâu', 'Fetching the bride'], ['Lại mặt', 'Return visit after the wedding']],
  [['Tung hoa cưới', 'Bouquet toss'], ['Trao nhẫn cưới', 'Exchanging rings']],
  [['Lễ đầy tháng', 'One-month celebration'], ['Lễ thôi nôi', 'First birthday ceremony']],
  [['Kỷ niệm ngày cưới', 'Wedding anniversary'], ['Kỷ niệm ngày yêu', 'Dating anniversary']],

  // Community occasions
  [['Khai trương', 'Grand opening'], ['Mở hàng đầu năm', 'First sale of the year']],
  [['Lễ động thổ', 'Groundbreaking ceremony'], ['Lễ cất nóc', 'Topping-out ceremony']],
  [['Lễ cầu mưa', 'Rain prayer ritual'], ['Lễ mừng lúa mới', 'New rice harvest festival']],
])
