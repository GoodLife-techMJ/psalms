// 詩篇第四十七篇：萬民都要拍掌；上帝坐在他的聖寶座上
import { Actor, G, P2, bg, flock, glint, later, people, petals, play } from './kit.js';
import { arcOfLight, zionAfar } from './psalmland.js';
import { poses, skyTo, tune } from './psalmthings.js';
import { israelites, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, sway, tell } from './narrate.js';
import { glimpse } from './visions.js';
import { heaven, holding } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { dance } from './choir.js';
import { farLights } from './battle.js';

const CENTRE = 10.4, NATIONS = [['egyptw', 'linen'], ['philistine', 'crimson'], ['cushite', 'saffron'], ['merchant', 'purple'], ['aramean', 'turquoise'], ['lady', 'lilac'], ['elder', 'wool'], ['mother', 'teal'], ['youth', 'moss'], ['woman', 'rose'], ['father', 'ochre']];

async function clapYourHands() {
  // 各國的人一齊拍掌，手上迸出光
  openGround({ ...SKY.gold, place: 'canaan' }, { mood: 'psalm', hill: 0.7, grass: 520, flowers: 0.5, trees: [[-10, -6, 'palm'], [29, -6, 'cypress']] }); const count = P2() ? 7 : 11, crowd = people(Array.from({ length: count }, (_, index) => { const [kind, garb] = NATIONS[index % NATIONS.length]; return [kind, CENTRE + (index - (count - 1) / 2) * (P2() ? 1.1 : 1.3), -0.8 - index % 2 * 0.7, garb]; })); poses(crowd, 'down'); const clap = rounds => { for (let i = 0; i < rounds; i++) later(i * 0.42, () => { play('pop'); crowd.forEach((person, index) => { if ((index + i) % 2) return; glint(person.p.x, 1.7, person.p.z + 0.4, '#fff0b0', 5); }); }); }; await arrive(CENTRE, '走到萬民中間');
  await tell(1, 1, { '（可拉後裔的詩': 'harp', '你們都要拍掌': () => { poses(crowd, 'up'); dance(crowd, 0.16); clap(9); play('drum'); }, '誇勝的聲音': () => { play('horn'); cheer(crowd, CENTRE); } }, { hold: 1.6 });
  await tell(2, 4, { '是可畏的': () => { play('thunder'); skyTo('bronze', 3); }, '治理全地的': () => { const light = heaven(CENTRE, { z: -5, rest: 0.001, width: 1.3 }); bg(light.to(1, 2.4)); play('light'); }, '服在我們腳下': () => { poses(crowd, 'bow'); play('low'); }, '選擇產業': () => { poses(crowd, 'up'); glimpse('cluster', CENTRE, P2() ? 6.6 : 5.6, { size: 1.8, colour: '#d0b8ff' }); play('chime'); }, '雅各的榮耀': () => { tune([0, 2, 4, 5, 7]); petals(24, CENTRE, 16); } }, { hold: 1, endHold: 1 }); await close();
}

async function goneUpWithAShout() {
  // 不畫上帝的樣子：只有一道光從人群中往上升，角聲跟著
  openGround({ ...SKY.dawn, place: 'salem' }, { mood: 'psalm', hill: 1.4, grass: 420, flowers: 0.2, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const hill = zionAfar(CENTRE, -16, { y: 1, scale: P2() ? 0.54 : 0.74 }), blowers = people((P2() ? [-3.2, 3.2] : [-5.6, -4.2, 4.2, 5.6]).map((dx, index) => [['priest', 'priestb'][index % 2], CENTRE + dx, -1.1, 'linen'])), folk = israelites(P2() ? 4 : 6, CENTRE - (P2() ? 1.8 : 2.8), { z: -1.4, spacing: 1.1 }), steps = farLights(300); blowers.forEach(person => holding(person, 'silvertrumpet', { dx: 0.44, dy: 1.1, scale: 0.62 })); poses(folk, 'up'); await arrive(CENTRE, '走到吹角的人身邊', { up: [5.4, 4.4], reach: [6.6, 11.6, 10] });
  await tell(5, 5, { '上升，有喊聲': () => { hill.shine(2); for (let i = 0; i < 70; i++) steps.add(CENTRE + Math.sin(i * 1.7) * (0.9 - i * 0.009), 2.4 + i * (P2() ? 0.16 : 0.12), -5 - i * 0.1, '#ffe8a8', G.time + i * 0.045, 0.3 - i * 0.002); play('light'); play('drum'); cheer(folk, CENTRE); }, '有角聲相送': () => { poses(blowers, 'up'); play('horn'); later(0.9, () => play('horn')); arcOfLight([CENTRE - (P2() ? 5 : 11), 3, -11], [CENTRE + (P2() ? 5 : 11), 3, -11], { high: P2() ? 8 : 6, seconds: 3 }); } }, { hold: 2 });
  await tell(6, 7, { '你們要向　神歌頌，歌頌': () => { tune([0, 2, 4, 5, 7]); sway(folk); }, '向我們王歌頌，歌頌': () => { tune([4, 5, 7, 9, 11]); petals(20, CENTRE, 14); }, '全地的王': () => { play('horn'); skyTo('gold', 3); }, '用悟性歌頌': () => { poses(folk, 'pray'); tune([0, 4, 7, 12]); } }, { hold: 1, endHold: 3.6 }); await close();
}

async function onHisHolyThrone() {
  // 光中的寶座；列邦的君王把盾牌放在地上
  openGround({ ...SKY.glory, place: 'moriah' }, { mood: 'light', hill: 0.9, grass: 420, flowers: 0.3, trees: [[-10, -6, 'cypress'], [29, -6, 'cypress']] }); const throne = heaven(CENTRE, { z: -5, rest: 0.6, width: 1.6 }), rings = [2.2, 3.1, 4].map((high, index) => ({ high, index })), kings = people([['pharaoh', CENTRE - (P2() ? 3.6 : 5.6), -1.2, 'linen'], ['hiram', CENTRE - (P2() ? 2.2 : 3.6), -0.9, 'purple'], ['benhadad', CENTRE + (P2() ? 2.2 : 3.6), -0.9, 'crimson'], ['xerxes', CENTRE + (P2() ? 3.6 : 5.6), -1.2, 'azure']]), folk = people([['elder', CENTRE - 0.8, -0.6, 'wool'], ['mother', CENTRE + 0.5, -0.7, 'teal']]); poses(kings, 'side', index => index > 1); poses(folk, 'up'); await arrive(CENTRE, '走到列國的君王那裡', { up: [4.4, 3.6] });
  await tell(8, 8, { '治理萬國': () => { play('horn'); bg(throne.to(1.1, 2)); }, '坐在他的聖寶座': () => { rings.forEach(({ high, index }) => later(index * 0.5, () => arcOfLight([CENTRE - 1.6 - index * 0.8, 2.6, -5], [CENTRE + 1.6 + index * 0.8, 2.6, -5], { high, seconds: 1.4 }))); play('light'); play('chime'); } }, { hold: 1.8 });
  await tell(9, 9, { '列邦的君王聚集': () => { kings.forEach((king, index) => bg(walkTo(king, CENTRE + [-2.5, -1.6, 1.6, 2.5][index] * (P2() ? 1 : 1.4), king.p.z + 0.1).then(() => king.face('up')))); play('step'); }, '世界的盾牌': () => { kings.forEach((king, index) => later(index * 0.3, () => { new Actor('shield', king.p.x + 0.1, 0.2, { scale: 0.7, shadow: false }); king.face('bow'); play('clang'); })); }, '他為至高': () => { throne.pulse(1.6); flock('dove', 7, { y: 8, z: -8 }); petals(36, CENTRE, 18); tune([0, 2, 4, 5, 7, 9, 11, 12]); } }, { hold: 2, endHold: 5 }); await close(1.8);
}

export const SCENES = [clapYourHands, goneUpWithAShout, onHisHolyThrone];
