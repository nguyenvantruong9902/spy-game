import { POINTS } from '../game/engine'
import type { Lang } from '../game/types'

const vi = {
  appTitle: 'Ai Là Gián Điệp?',
  tagline: 'Ai đang giữ một từ khác với mọi người?',
  language: 'Ngôn ngữ',

  // Setup
  players: 'Người chơi',
  playerName: 'Tên người chơi',
  tableFull: 'Đã đủ người chơi',
  add: 'Thêm',
  nameTaken: 'Tên này đã có người dùng.',
  remove: (name: string) => `Xóa ${name}`,
  needPlayers: (n: number) => `Cần ít nhất ${n} người chơi.`,
  points: (n: number) => `${n} điểm`,
  resetScores: 'Đặt lại điểm',
  spies: 'Số gián điệp',
  minutes: 'Số phút',
  noTimeLimit: 'Không giới hạn thời gian. Bỏ phiếu khi cả nhóm sẵn sàng.',
  fewer: (label: string) => `Giảm ${label.toLowerCase()}`,
  more: (label: string) => `Tăng ${label.toLowerCase()}`,
  bankSummary: (packs: number, words: number, left: number) =>
    `${packs} gói · ${words.toLocaleString('vi-VN')} từ · còn ${left.toLocaleString('vi-VN')} từ mới`,
  resetUsed: 'Làm mới',
  room: 'Phòng',
  share: 'Chia sẻ',
  changeRoom: 'Đổi phòng',
  roomCodePlaceholder: 'Nhập mã phòng',
  joinRoom: 'Vào phòng',
  newRoom: 'Tạo phòng mới',
  cancel: 'Hủy',
  invalidRoom: 'Mã phòng gồm 4–8 chữ cái hoặc số.',
  roomHint: 'Cả nhóm dùng chung mã phòng để không lặp lại từ đã chơi, trên mọi điện thoại.',
  roomOffline: 'Không kết nối được máy chủ. Từ đã chơi chỉ được nhớ đến khi tải lại trang.',
  linkCopied: 'Đã sao chép link phòng.',
  copyThisLink: 'Sao chép link phòng:',
  shareText: (room: string) => `Vào phòng ${room} chơi Ai Là Gián Điệp nhé!`,
  howToPlay: 'Cách chơi',
  rules: [
    'Chuyền điện thoại cho từng người. Mỗi người xem riêng từ của mình.',
    'Dân thường nhận cùng một từ. Gián điệp nhận một từ gần nghĩa, và không biết mình là gián điệp.',
    'Lần lượt mô tả từ của mình bằng một câu, không nói thẳng ra. Đủ mơ hồ để không lộ từ, đủ rõ để tìm ra người khác biệt.',
    'Khi đã nghi ngờ ai đó (hoặc hết giờ), cả nhóm cùng bỏ phiếu chọn ra gián điệp.',
    'Chọn nhầm người? Gián điệp thắng. Bắt đúng gián điệp? Họ được đoán từ của dân thường một lần để lật ngược thế cờ.',
    `Tính điểm: dân thường thắng thì mỗi người +${POINTS.agentWin}, gián điệp thắng thì mỗi gián điệp +${POINTS.spyWin}.`,
  ],
  start: 'Bắt đầu chơi',

  // Reveal
  playerOf: (i: number, n: number) => `Người chơi ${i}/${n}`,
  passTo: 'Chuyền điện thoại cho',
  noPeeking: 'Đừng để ai khác nhìn thấy màn hình.',
  reveal: (name: string) => `Mình là ${name}, xem từ`,
  yourWordIs: 'Từ của bạn là',
  wordTip: 'Có một người đang giữ từ hơi khác. Biết đâu đó là bạn!',
  hideLast: 'Ẩn đi, mọi người đã xem xong',
  hidePass: (name: string) => `Ẩn đi & chuyền cho ${name}`,

  // Discuss
  timeUp: 'Hết giờ!',
  startTimer: 'Bắt đầu đếm giờ',
  pause: 'Tạm dừng',
  resume: 'Tiếp tục',
  asksFirst: 'mô tả đầu tiên.',
  discussTip: 'Lần lượt mô tả từ của mình bằng một câu, không nói thẳng ra. Ai mô tả hơi lệch?',
  voteNow: 'Bỏ phiếu ngay',
  voteEarly: 'Đã biết ai là gián điệp, bỏ phiếu',

  // Vote
  whoIsSpy: 'Ai là gián điệp?',
  voteHint: 'Cả nhóm thống nhất và chọn một người.',
  multiSpy: (n: number) => ` (Có ${n} gián điệp. Bắt được một người là đủ.)`,
  accuse: (name: string) => `Tố cáo ${name}`,
  backToDiscuss: '← Quay lại thảo luận',

  // Guess
  wasSpy: (name: string) => `${name} là gián điệp!`,
  lastChance: (name: string, spyWord: string) =>
    `${name}, từ của bạn là "${spyWord}". Đoán đúng từ của dân thường thì gián điệp vẫn thắng.`,
  finalAnswer: (w: string) => `Chốt đáp án: ${w}`,

  // Results
  spiesWin: 'Gián điệp thắng!',
  agentsWin: 'Dân thường thắng!',
  wrongAccusation: (name: string) => `${name} vô tội!`,
  spyGuessed: (name: string) => `${name} bị bắt nhưng đã đoán đúng từ của dân thường.`,
  spyMissed: (name: string, guess: string) => `${name} bị bắt và đoán sai: "${guess}".`,
  agentsWord: 'Từ của dân thường:',
  spiesWord: 'Từ của gián điệp:',
  spy: 'Gián điệp:',
  spiesLabel: 'Gián điệp:',
  scoreboard: 'Bảng điểm',
  nextRound: 'Ván tiếp theo',
  changeSetup: 'Đổi người chơi hoặc cài đặt',

  // App
  quitConfirm: 'Kết thúc ván này và quay về màn hình cài đặt? Điểm vẫn được giữ.',
  endRound: 'Kết thúc ván',
}

export type Strings = typeof vi

const en: Strings = {
  appTitle: "Who's the Spy?",
  tagline: "Who's holding a different word?",
  language: 'Language',

  players: 'Players',
  playerName: 'Player name',
  tableFull: 'Table is full',
  add: 'Add',
  nameTaken: 'That name is already taken.',
  remove: (name) => `Remove ${name}`,
  needPlayers: (n) => `Add at least ${n} players.`,
  points: (n) => `${n} pts`,
  resetScores: 'Reset scores',
  spies: 'Spies',
  minutes: 'Minutes',
  noTimeLimit: 'No time limit. Vote whenever the group is ready.',
  fewer: (label) => `Fewer ${label.toLowerCase()}`,
  more: (label) => `More ${label.toLowerCase()}`,
  bankSummary: (packs, words, left) =>
    `${packs} packs · ${words.toLocaleString('en-US')} words · ${left.toLocaleString('en-US')} new left`,
  resetUsed: 'Reset',
  room: 'Room',
  share: 'Share',
  changeRoom: 'Change room',
  roomCodePlaceholder: 'Enter room code',
  joinRoom: 'Join',
  newRoom: 'Create a new room',
  cancel: 'Cancel',
  invalidRoom: 'Room codes are 4–8 letters or digits.',
  roomHint: 'Everyone in your group uses the same room code, so played words never repeat on any phone.',
  roomOffline: "Can't reach the server. Played words are only remembered until the page reloads.",
  linkCopied: 'Room link copied.',
  copyThisLink: 'Copy the room link:',
  shareText: (room) => `Join room ${room} for a game of Who's the Spy?`,
  howToPlay: 'How to play',
  rules: [
    'Pass the phone around. Each player privately sees their own word.',
    "Agents all get the same word. The spy gets a word close in meaning, and doesn't know they're the spy.",
    'Take turns describing your word in one sentence without saying it. Be vague enough not to give it away, but clear enough to spot the odd one out.',
    "When you're suspicious (or time runs out), vote together on who the spy is.",
    "Wrong person? The spies win. Caught the spy? They get one guess at the agents' word to steal the win.",
    `Scoring: agents +${POINTS.agentWin} each on a win, spies +${POINTS.spyWin} each on a win.`,
  ],
  start: 'Start round',

  playerOf: (i, n) => `Player ${i} of ${n}`,
  passTo: 'Pass the phone to',
  noPeeking: 'Make sure nobody else can see the screen.',
  reveal: (name) => `I'm ${name}, show my word`,
  yourWordIs: 'Your word is',
  wordTip: 'Someone has a slightly different word. It might be you!',
  hideLast: 'Hide, everyone has seen their card',
  hidePass: (name) => `Hide & pass to ${name}`,

  timeUp: "Time's up!",
  startTimer: 'Start timer',
  pause: 'Pause',
  resume: 'Resume',
  asksFirst: 'describes first.',
  discussTip: 'Take turns describing your word in one sentence without saying it. Whose description feels a little off?',
  voteNow: 'Vote now',
  voteEarly: 'We know who the spy is, vote',

  whoIsSpy: 'Who is the spy?',
  voteHint: 'Agree as a group and pick one player.',
  multiSpy: (n) => ` (There are ${n} spies. Catching any one of them counts.)`,
  accuse: (name) => `Accuse ${name}`,
  backToDiscuss: '← Back to discussion',

  wasSpy: (name) => `${name} was a spy!`,
  lastChance: (name, spyWord) =>
    `${name}, your word was "${spyWord}". Guess the agents' word and the spies still win.`,
  finalAnswer: (w) => `Final answer: ${w}`,

  spiesWin: 'Spies win!',
  agentsWin: 'Agents win!',
  wrongAccusation: (name) => `${name} was innocent!`,
  spyGuessed: (name) => `${name} was caught but guessed the agents' word.`,
  spyMissed: (name, guess) => `${name} was caught and guessed "${guess}".`,
  agentsWord: "Agents' word:",
  spiesWord: "Spy's word:",
  spy: 'Spy:',
  spiesLabel: 'Spies:',
  scoreboard: 'Scoreboard',
  nextRound: 'Next round',
  changeSetup: 'Change players or settings',

  quitConfirm: 'End this round and go back to setup? Scores are kept.',
  endRound: 'End round',
}

export const STRINGS: Record<Lang, Strings> = { vi, en }

export const LANGS: { id: Lang; label: string }[] = [
  { id: 'vi', label: 'VI' },
  { id: 'en', label: 'EN' },
]
