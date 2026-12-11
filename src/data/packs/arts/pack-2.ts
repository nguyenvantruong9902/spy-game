import { definePack } from '../define'

// Visual arts, film, TV, books and stories. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Phần tiếp theo / Phần tiền truyện),
// never just the same topic (Phim kinh dị / Phụ đề) and never the same thing twice.
export default definePack('arts-2', [
  // Painting and drawing
  [['Tranh sơn dầu', 'Oil painting'], ['Tranh màu nước', 'Watercolor painting']],
  [['Tranh chân dung', 'Portrait'], ['Tranh phong cảnh', 'Landscape painting']],
  [['Tranh tĩnh vật', 'Still life'], ['Tranh trừu tượng', 'Abstract painting']],
  [['Tranh tường', 'Mural'], ['Tranh graffiti', 'Graffiti']],
  [['Tranh biếm họa', 'Caricature'], ['Tranh minh họa', 'Illustration']],
  [['Tranh ký họa', 'Quick sketch'], ['Tranh than chì', 'Charcoal drawing']],
  [['Tượng thạch cao', 'Plaster statue'], ['Tượng đồng', 'Bronze statue']],
  [['Giá vẽ', 'Easel'], ['Bảng pha màu', 'Palette']],
  [['Giấy vẽ', 'Drawing paper'], ['Toan vẽ', 'Canvas']],
  [['Màu acrylic', 'Acrylic paint'], ['Màu bột', 'Poster paint']],
  [['Tranh in', 'Art print'], ['Tranh vẽ tay', 'Hand-painted picture']],

  // Film genres
  [['Phim kinh dị', 'Horror film'], ['Phim giật gân', 'Thriller']],
  [['Phim hành động', 'Action film'], ['Phim võ thuật', 'Martial arts film']],
  [['Phim khoa học viễn tưởng', 'Sci-fi film'], ['Phim siêu anh hùng', 'Superhero film']],
  [['Phim cổ trang', 'Period drama'], ['Phim chiến tranh', 'War film']],
  [['Phim tài liệu', 'Documentary'], ['Phóng sự', 'News feature']],
  [['Phim hài', 'Comedy film'], ['Phim tình cảm', 'Romance film']],
  [['Phim câm', 'Silent film'], ['Phim đen trắng', 'Black-and-white film']],
  [['Phim ngắn', 'Short film'], ['Phim điện ảnh', 'Feature film']],
  [['Phim Hàn', 'Korean drama'], ['Phim Hoa ngữ', 'Chinese drama']],
  [['Phim Ấn Độ', 'Indian film'], ['Phim Thái Lan', 'Thai film']],
  [['Phim tội phạm', 'Crime film'], ['Phim xã hội đen', 'Gangster film']],
  [['Phim lậu', 'Pirated movie'], ['Phim bản quyền', 'Licensed movie']],

  // Watching a film
  [['Phim chiếu rạp', 'Theatrical release'], ['Phim chiếu mạng', 'Streaming-only movie']],
  [['Trailer phim', 'Movie trailer'], ['Poster phim', 'Movie poster']],
  [['Cảnh after-credit', 'Post-credits scene'], ['Cảnh bị cắt', 'Deleted scene']],
  [['Cảnh đánh nhau', 'Fight scene'], ['Cảnh rượt đuổi', 'Chase scene']],
  [['Kỹ xảo điện ảnh', 'Special effects'], ['Hóa trang', 'Prosthetic makeup']],
  [['Kịch bản', 'Script'], ['Phân cảnh', 'Storyboard']],
  [['Liên hoan phim', 'Film festival'], ['Buổi công chiếu', 'Movie premiere']],
  [['Phần tiếp theo', 'Sequel'], ['Phần tiền truyện', 'Prequel']],
  [['Bản làm lại', 'Remake'], ['Bản chuyển thể', 'Adaptation']],

  // TV
  [['Gameshow', 'Game show'], ['Talkshow', 'Talk show']],
  [['Chương trình nấu ăn', 'Cooking show'], ['Chương trình du lịch', 'Travel show']],
  [['Tập cuối', 'Season finale'], ['Tập đầu tiên', 'Pilot episode']],
  [['Bản tin thời sự', 'News bulletin'], ['Bản tin thể thao', 'Sports news']],

  // Story elements
  [['Nhân vật chính', 'Main character'], ['Nhân vật phản diện', 'Villain']],
  [['Người dẫn chuyện', 'Narrator'], ['Nhân vật phụ', 'Side character']],
  [['Cốt truyện', 'Plot'], ['Bối cảnh truyện', 'Story setting']],
  [['Kết mở', 'Open ending'], ['Kết có hậu', 'Happy ending']],
  [['Cú twist', 'Plot twist'], ['Đoạn hồi tưởng', 'Flashback']],

  // Books
  [['Truyện trinh thám', 'Detective story'], ['Truyện gián điệp', 'Spy story']],
  [['Truyện thần thoại', 'Myth'], ['Truyện phiêu lưu', 'Adventure story']],
  [['Truyện ngụ ngôn', 'Fable'], ['Truyện thiếu nhi', "Children's book"]],
  [['Tiểu thuyết', 'Novel'], ['Truyện ngắn', 'Short story']],
  [['Truyện kiếm hiệp', 'Martial arts novel'], ['Truyện ngôn tình', 'Romance novel']],
  [['Tự truyện', 'Autobiography'], ['Tiểu sử', 'Biography']],
  [['Lời tựa', 'Preface'], ['Lời bạt', 'Afterword']],
  [['Bìa sách', 'Book cover'], ['Gáy sách', 'Book spine']],
  [['Truyện online', 'Web novel'], ['Fanfic', 'Fan fiction']],
])
