import { definePack } from '../define'

// Music, instruments, singing, dance and the stage. Each inner list is a group close in meaning:
// agents get one of them, the spy gets another from the same group.
// Every group is a pair: the same kind of thing with one clear difference (Nhạc rock / Nhạc metal),
// never just the same topic (Nhạc rock / Đàn cello) and never the same thing twice.
export default definePack('arts-1', [
  // Music genres
  [['Nhạc rock', 'Rock music'], ['Nhạc metal', 'Heavy metal']],
  [['Nhạc jazz', 'Jazz'], ['Nhạc blues', 'Blues']],
  [['Nhạc pop', 'Pop music'], ['Nhạc ballad', 'Ballads']],
  [['Nhạc EDM', 'EDM'], ['Nhạc lofi', 'Lo-fi music']],
  [['Nhạc cổ điển', 'Classical music'], ['Nhạc không lời', 'Instrumental music']],
  [['Nhạc bolero', 'Bolero'], ['Nhạc trữ tình', 'Sentimental folk-pop']],
  [['Nhạc phim', 'Film soundtrack'], ['Nhạc quảng cáo', 'Advertising jingle']],
  [['Nhạc K-pop', 'K-pop'], ['Nhạc J-pop', 'J-pop']],
  [['Nhạc remix', 'Remix'], ['Nhạc mashup', 'Mashup']],

  // Instruments
  [['Đàn contrabass', 'Double bass'], ['Đàn bass', 'Bass guitar']],
  [['Đàn organ', 'Electric organ'], ['Đàn accordion', 'Accordion']],
  [['Kèn harmonica', 'Harmonica'], ['Kèn pianica', 'Melodica']],
  [['Đàn hạc', 'Harp'], ['Đàn lia', 'Lyre']],
  [['Xắc xô', 'Tambourine'], ['Lục lạc', 'Maracas']],
  [['Kèn tuba', 'Tuba'], ['Kèn trombone', 'Trombone']],
  [['Đàn mandolin', 'Mandolin'], ['Đàn banjo', 'Banjo']],
  [['Đàn kalimba', 'Kalimba'], ['Hộp nhạc', 'Music box']],

  // Singing and music terms
  [['Song ca', 'Duet'], ['Đơn ca', 'Solo singing']],
  [['Hát nhép', 'Lip-syncing'], ['Hát live', 'Singing live']],
  [['Lạc tông', 'Singing off-key'], ['Hụt hơi', 'Running out of breath']],
  [['Hát cover', 'Cover song'], ['Hát chế', 'Parody song']],
  [['Điệp khúc', 'Chorus of a song'], ['Đoạn dạo đầu', 'Song intro']],
  [['Lời bài hát', 'Lyrics'], ['Giai điệu', 'Melody']],
  [['Nốt nhạc', 'Musical note'], ['Khuông nhạc', 'Music staff']],
  [['Đĩa đơn', 'Single'], ['Album nhạc', 'Music album']],
  [['Máy đếm nhịp', 'Metronome'], ['Âm thoa', 'Tuning fork']],
  [['Ban nhạc', 'Band'], ['Nhóm nhạc', 'Vocal group']],
  [['Dàn hợp xướng', 'Choir'], ['Dàn nhạc giao hưởng', 'Symphony orchestra']],
  [['Sáng tác nhạc', 'Songwriting'], ['Phối nhạc', 'Arranging music']],
  [['Giọng nam cao', 'Tenor'], ['Giọng nữ cao', 'Soprano']],
  [['Beatbox', 'Beatboxing'], ['Hát a cappella', 'A cappella']],
  [['Hát tặng', 'Dedicating a song'], ['Hát theo yêu cầu', 'Singing a request']],
  [['MV ca nhạc', 'Music video'], ['Video lyric', 'Lyric video']],
  [['Đĩa than', 'Vinyl record'], ['Băng cát-xét', 'Cassette tape']],

  // Dance
  [['Điệu tango', 'Tango'], ['Điệu valse', 'Waltz']],
  [['Nhảy cha cha cha', 'Cha-cha'], ['Nhảy rumba', 'Rumba']],
  [['Nhảy salsa', 'Salsa'], ['Nhảy samba', 'Samba']],
  [['Múa cột', 'Pole dancing'], ['Múa bụng', 'Belly dancing']],
  [['Nhảy cover', 'Dance cover'], ['Nhảy flashmob', 'Flash mob']],
  [['Nhảy disco', 'Disco dancing'], ['Nhảy shuffle', 'Shuffle dance']],
  [['Nhảy robot', 'Robot dance'], ['Nhảy moonwalk', 'Moonwalk']],

  // Stage and performance
  [['Thôi miên', 'Hypnosis'], ['Đọc suy nghĩ', 'Mind reading']],
  [['Hài độc thoại', 'Stand-up comedy'], ['Tiểu phẩm hài', 'Comedy sketch']],
  [['Kịch câm', 'Mime'], ['Tượng người sống', 'Living statue']],
  [['Hậu trường', 'Backstage'], ['Cánh gà sân khấu', 'Stage wings']],
  [['Đèn sân khấu', 'Stage lights'], ['Máy phun khói', 'Fog machine']],
  [['Màn nhung', 'Stage curtain'], ['Phông nền', 'Backdrop']],
  [['Tập dượt', 'Rehearsal'], ['Tổng duyệt', 'Dress rehearsal']],
  [['Tràng pháo tay', 'Round of applause'], ['Bị la ó', 'Getting booed']],
  [['Cuộc thi hát', 'Singing contest'], ['Cuộc thi nhảy', 'Dance contest']],
])
