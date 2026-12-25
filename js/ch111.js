// 詩篇第一百一十一篇：耶和華的作為本為大；敬畏耶和華是智慧的開端
import { Actor, P2, bg, flock, glint, people, petals, play } from './kit.js';
import { poses, tune } from './psalmthings.js';
import { growUp } from './psalmseasons.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { glimpse } from './visions.js';
import { heaven, holding } from './actors.js';
import { bonfire } from './town.js';
import { cheer, openGround } from './kingdom.js';

const CENTRE = 10.4;

async function greatAreTheWorksOfTheLord() {
  // 夜裡，正直人的大會：大家圍著火坐，一件一件數；數一件，空中就亮起一件
  openGround({ ...SKY.night, stars: 0.6, place: 'hebron' }, { mood: 'psalm', hill: 0.9, grass: 560, flowers: 0.3, trees: [[-10, -6, 'oak'], [29, -6, 'oak']], sun: null }); bonfire(CENTRE + 0.2, -2.4, 0.8); const crowd = people((P2() ? [-2.2, -1.1, 1.1, 2.2, 3.2] : [-3.6, -2.4, -1.2, 1.6, 2.8, 4, 5.2]).map((dx, index) => [['elder', 'father', 'mother', 'youth', 'judge', 'widow', 'maid'][index], CENTRE + dx, -0.9 - index % 2 * 0.3, ['wool', 'ochre', 'teal', 'moss', 'azure', 'sack', 'saffron'][index]])), speaker = people([['scribe', CENTRE + 0.2, -0.6, 'sky']])[0], light = heaven(CENTRE, { z: -5, rest: 0.001, width: 1.5 }), high = P2() ? 6.4 : 5; holding(speaker, 'openscroll', { dx: 0, dy: 0.7, scale: 0.16 }); poses(crowd, 'sit'); speaker.face('down'); await arrive(CENTRE, '走到聚集的人中間', { up: [4.6, 3.8], reach: [6.5, 11.4, 9.6] });
  await tell(1, 2, { '你們要讚美': () => { speaker.face('up'); play('horn'); tune([0, 2, 4]); }, '一心稱謝': () => { poses(crowd, 'up'); play('harp'); }, '本為大': () => { glimpse('star', CENTRE - (P2() ? 2.2 : 4), high, { size: 2.4, seconds: 9 }); play('star'); }, '都必考察': () => { poses(crowd, 'sit'); speaker.face('down'); play('scribble'); } }, { hold: 0.6 });
  await tell(3, 4, { '尊榮和威嚴': () => { glimpse('wavecrest', CENTRE, high + 0.6, { size: 2.6, seconds: 7 }); bg(light.to(0.6, 2)); play('light'); }, '他行了奇事': () => { glimpse('tree:palm:3', CENTRE + (P2() ? 2.2 : 4), high, { size: 2.6, seconds: 6 }); play('chime'); }, '有恩惠': () => { poses(crowd, 'pray'); play('heart'); tune([0, 4, 7]); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function theBeginningOfWisdom() {
  // 籃子裡有糧食，地上有產業，石頭上刻著話；最後，一個孩子俯伏的地方長出一棵樹
  openGround({ ...SKY.morning, place: 'fields' }, { mood: 'pipe', hill: 0.8, grass: 700, flowers: 0.8, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); const wide = P2() ? 1 : 1.5, family = people([['father', CENTRE - 1.6 * wide, -0.8, 'ochre'], ['mother', CENTRE - 0.6 * wide, -0.9, 'teal'], ['boy', CENTRE + 0.5 * wide, -0.5, 'clay', 0.74]]), stone = new Actor('monument', CENTRE + (P2() ? 2.8 : 5), -2.2, { scale: 0.8, birth: 0.001 }), tree = new Actor('tree:oak:3', CENTRE + 0.5 * wide, -2.6, { scale: P2() ? 0.8 : 1, sway: 0.02 }), light = heaven(CENTRE + 0.5 * wide, { z: -2.8, rest: 0.001, width: 1 }); tree.mesh.visible = false; poses(family, 'up'); await arrive(CENTRE, '走到一家人旁邊');
  await tell(5, 6, { '他賜糧食': () => { holding(family[0], 'basketwide', { dx: 0.1, dy: 0.7, scale: 0.46 }); holding(family[1], 'sheaf', { dx: 0.3, dy: 0.5, scale: 0.46 }); play('pop'); }, '記念他的約': 'horn', '為業': () => { petals(18, CENTRE, 16); tune([0, 2, 4]); } }, { hold: 0.6 });
  await tell(7, 8, { '誠實公平': 'chime', '確實的': () => { bg(stone.birth(1)); play('thud'); }, '永永遠遠': () => { glint(stone.p.x, 2, -2, '#ffe2a0', 30); play('light'); } }, { hold: 0.6 });
  await tell(9, 10, { '施行救贖': 'heart', '聖而可畏': () => { poses(family, 'bow'); play('low'); }, '智慧的開端': () => { bg(light.to(0.8, 2)); play('light'); bg(growUp(tree, 4)); play('rise'); }, '是聰明人': () => { family[2].face('up'); play('chime'); }, '永遠當讚美': () => { cheer(family, CENTRE); flock('dove', 6, { y: 8, z: -8 }); petals(24, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [greatAreTheWorksOfTheLord, theBeginningOfWisdom];
