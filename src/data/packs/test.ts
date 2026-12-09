import { definePack } from './define'

/**
 * Test words: online rooms deal only these while the server runs with TEST_MODE=true
 * (see worker/onlineGame.ts). Kept small on purpose, so the list runs out after a few
 * rounds and starting over can be checked too. Not part of PACKS, so normal games never use it.
 */
export const TEST_PACK = definePack('test', [
  [['Mèo', 'Cat'], ['Chó', 'Dog'], ['Thỏ', 'Rabbit']],
  [['Phở', 'Pho'], ['Bún bò', 'Beef noodles'], ['Hủ tiếu', 'Hu tieu']],
  [['Biển', 'Beach'], ['Núi', 'Mountain']],
])
