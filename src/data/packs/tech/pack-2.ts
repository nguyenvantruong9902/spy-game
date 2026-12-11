import { definePack } from '../define'

// Internet culture, gaming and advanced tech. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Thực tế ảo / Thực tế tăng cường),
// never just the same topic (Trùm cuối / Thanh máu) and never the same thing twice (Meme / Ảnh chế).
export default definePack('tech-2', [
  // Social media
  [['Meme', 'Meme'], ['Ảnh động GIF', 'GIF']],
  [['Nút like', 'Like button'], ['Nút thả tim', 'Heart reaction']],
  [['Lượt xem', 'View count'], ['Lượt chia sẻ', 'Share count']],
  [['Tích xanh', 'Verified badge'], ['Huy hiệu fan cứng', 'Top fan badge']],
  [['Acc clone', 'Alt account'], ['Acc chính', 'Main account']],
  [['Like ảo', 'Fake likes'], ['Bình luận ảo', 'Fake comments']],
  [['Cày view', 'Farming views'], ['Câu like', 'Like-baiting']],
  [['Hội nhóm kín', 'Private group'], ['Trang fanpage', 'Fan page']],
  [['Hashtag', 'Hashtag'], ['Từ khóa tìm kiếm', 'Search keyword']],
  [['Quảng cáo tài trợ', 'Sponsored ad'], ['Bài PR', 'Paid promo post']],
  [['Giật tít', 'Clickbait'], ['Tin đồn thất thiệt', 'Hoax']],
  [['Từ lóng Gen Z', 'Gen Z slang'], ['Teencode', 'Teencode']],
  [['Thuật toán gợi ý', 'Recommendation algorithm'], ['Bảng xếp hạng thịnh hành', 'Trending chart']],
  [['Bình chọn online', 'Online poll'], ['Khảo sát online', 'Online survey']],

  // Games
  [['Thanh máu', 'Health bar'], ['Thanh năng lượng', 'Energy bar']],
  [['Trùm cuối', 'Final boss'], ['Quái vật thường', 'Regular monster']],
  [['Điểm kinh nghiệm', 'Experience points'], ['Điểm kỹ năng', 'Skill points']],
  [['Chế độ chơi đơn', 'Single-player mode'], ['Chế độ nhiều người chơi', 'Multiplayer mode']],
  [['Game chiến thuật', 'Strategy game'], ['Game sinh tồn', 'Survival game']],
  [['Game xếp gạch', 'Block-stacking game'], ['Game rắn săn mồi', 'Snake game']],
  [['Game thế giới mở', 'Open-world game'], ['Game nông trại', 'Farming game']],
  [['Skin nhân vật', 'Character skin'], ['Vật phẩm hiếm', 'Rare item']],
  [['Hộp quà ngẫu nhiên', 'Loot box'], ['Vòng quay may mắn', 'Lucky spin']],
  [['Điểm lưu game', 'Save point'], ['Điểm hồi sinh', 'Respawn point']],
  [['Dùng hack game', 'Using game cheats'], ['Lỗi game', 'Game glitch']],
  [['Người chơi mới', 'Newbie'], ['Người chơi kỳ cựu', 'Seasoned gamer']],
  [['Nhiệm vụ hằng ngày', 'Daily quest'], ['Nhiệm vụ chính', 'Main quest']],
  [['Bảo trì máy chủ', 'Server maintenance'], ['Sập web', 'Website crash']],

  // AI and the future
  [['Trí tuệ nhân tạo', 'Artificial intelligence'], ['Học máy', 'Machine learning']],
  [['Ảnh tạo bằng AI', 'AI-generated image'], ['Video deepfake', 'Deepfake video']],
  [['Trợ lý ảo', 'Virtual assistant'], ['Nhận diện giọng nói', 'Voice recognition']],
  [['Thực tế ảo', 'Virtual reality'], ['Thực tế tăng cường', 'Augmented reality']],
  [['Xe tự lái', 'Self-driving car'], ['Robot giao hàng', 'Delivery robot']],
  [['Nhà thông minh', 'Smart home'], ['Thành phố thông minh', 'Smart city']],
  [['In 3D', '3D printing'], ['Cắt laser', 'Laser cutting']],
  [['Tiền điện tử', 'Cryptocurrency'], ['NFT', 'NFT']],
  [['Siêu máy tính', 'Supercomputer'], ['Máy tính lượng tử', 'Quantum computer']],
  [['Dịch máy', 'Machine translation'], ['Phụ đề tự động', 'Auto-generated subtitles']],

  // How the internet works
  [['Tên miền', 'Domain name'], ['Địa chỉ IP', 'IP address']],
  [['Máy chủ', 'Server'], ['Trung tâm dữ liệu', 'Data center']],
  [['Cáp quang', 'Fiber optic cable'], ['Mạng 5G', '5G network']],
  [['Mã nguồn', 'Source code'], ['Ngôn ngữ lập trình', 'Programming language']],
  [['Lỗi phần mềm', 'Software bug'], ['Bản vá lỗi', 'Patch']],
  [['Phần mềm lậu', 'Pirated software'], ['Phần mềm miễn phí', 'Freeware']],

  // Online safety
  [['Virus máy tính', 'Computer virus'], ['Mã độc tống tiền', 'Ransomware']],
  [['Tường lửa', 'Firewall'], ['Mã hóa dữ liệu', 'Data encryption']],
  [['Rò rỉ dữ liệu', 'Data leak'], ['Đánh cắp danh tính', 'Identity theft']],
  [['Website giả mạo', 'Phishing website'], ['Email lừa đảo', 'Phishing email']],
  [['Cookie trình duyệt', 'Browser cookies'], ['Bộ nhớ đệm', 'Cache']],
  [['Mạng riêng ảo', 'VPN'], ['Wifi công cộng', 'Public Wi-Fi']],
])
