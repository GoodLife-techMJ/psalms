// 詩篇第八十七篇：耶和華所立的根基在聖山上；當耶和華記錄萬民的時候
import { Actor, P2, bg, flock, glint, later, people, petals, play } from './kit.js';
import { stirDust } from './psalmland.js';
import { gush, poses, risingGate, skyTo, tune } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { standards } from './names.js';
import { dance } from './choir.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function foundedOnTheHolyMountain() {
  // 山上的城；牆腳的大石頭一塊一塊亮起來，城門開了
  openGround({ ...SKY.dawn, place: 'ridge' }, { mood: 'still', hill: 1, grass: 520, flowers: 0.6, trees: [[-10, -6, 'olive'], [29, -6, 'cypress']] }); const gate = risingGate(CENTRE + (P2() ? 0 : 0.6), { z: -4.4 }), blocks = (P2() ? [-3.2, -1.7, 1.7, 3.2] : [-7, -5.2, -3.4, 4.2, 6, 7.8]).map((dx, index) => { return new Actor('hallstone', CENTRE + dx, -3.2 + index % 2 * 0.1, { scale: P2() ? 0.42 : 0.5, birth: 0.001 }); }), pilgrim = people([['levite', CENTRE - (P2() ? 1.2 : 1.8), -0.7, 'linen'], ['girl', CENTRE - (P2() ? 0.4 : 0.9), -0.5, 'rose', 0.74]]), light = heaven(CENTRE + (P2() ? 0 : 0.6), { z: -5.4, rest: 0.001, width: 1.4 }); poses(pilgrim, 'up'); await arrive(CENTRE, '走到聖山的城門前', { up: [4.4, 3.6] });
  await tell(1, 1, { '（可拉後裔的詩歌': 'harp', '所立的根基': () => { blocks.forEach((block, index) => later(index * 0.36, () => { bg(block.birth(0.5)); play('thud'); stirDust(block.p.x, 12, 1.4); glint(block.p.x, 1.2, -2.6, '#ffe2a0', 14); block.u.uLit.value = 0.4; })); }, '在聖山上': () => { bg(light.to(0.6, 2)); play('light'); } }, { hold: 2.4 });
  await tell(2, 3, { '錫安的門': () => { bg(gate.lift(1, 2.6)); play('horn'); }, '一切的住處': 'heart', '有榮耀的事': () => { bg(light.to(1.1, 2)); skyTo('glory', 3); petals(22, CENTRE, 16); tune([0, 2, 4, 7]); } }, { hold: 1.6, endHold: 1 }); await close();
}

async function thisOneWasBornThere() {
  // 天上展開一卷大冊子；各國的人一個一個被叫到名字，走進同一道光；泉水湧出，大家跳舞
  openGround({ ...SKY.morning, place: 'salem' }, { mood: 'psalm', hill: 0.9, grass: 620, flowers: 0.8, trees: P2() ? [[-10, -6, 'olive'], [29, -6, 'cypress']] : [[-1.4, -6, 'olive'], [22.4, -6, 'cypress']] }); const roll = new Actor('openscroll', CENTRE, -4.8, { y: P2() ? 5.6 : 4.2, scale: P2() ? 0.62 : 0.72, sink: 0, shadow: false, birth: 0.001 }), light = heaven(CENTRE, { z: -5.2, rest: 0.3, width: 1.8 }), called = [['拉哈伯', 'egyptw', 'linen'], ['巴比倫', 'counsellor', 'azure'], ['非利士', 'philistine', 'crimson'], ['泰爾', 'hiram', 'purple'], ['古實', 'cushite', 'saffron']], step = P2() ? 1.66 : 2.7, folk = people(called.map(([, kind, garb], index) => [kind, CENTRE + (index - 2) * step, -1.1, garb])), done = new Set(); folk.forEach(person => person.a.mat.color.set('#5c5870')); roll.u.uLit.value = 0.5; poses(folk, 'down'); await arrive(CENTRE, '走到各國的人中間', { up: [4.6, 3.8], reach: [6.5, 11.4, 9.6] });
  const call = index => { const person = folk[index]; if (done.has(index)) return; done.add(index); person.a.mat.color.set('#ffffff'); person.face('up'); glint(person.p.x, 1.8, -0.8, '#ffe2a0', 30); play('chime'); const flag = standards([called[index][0]], person.p.x, { z: -2.3, rows: 1, lift: 1, scale: P2() ? 0.7 : 0.9, colourOf: () => ['#3c7ca8', '#6c4ca0', '#a8443c', '#8c3c78', '#b08028'][index] }); flag.light(0); };
  await tell(4, 4, { '拉哈伯和巴比倫人': () => { bg(roll.birth(1)); play('scribble'); call(0); later(0.8, () => call(1)); }, '認識我之中': 'light', '非利士和泰爾': () => { call(2); later(0.7, () => call(3)); play('scribble'); }, '古實人': () => { call(4); play('scribble'); }, '個個生在那裡': () => { bg(light.to(0.6, 2)); tune([0, 2, 4, 5, 7]); } }, { hold: 1.2 });
  await tell(5, 6, { '這一個': () => { folk[0].face('down'); glint(folk[0].p.x, 2, -0.8, '#ffffff', 16); play('star'); }, '那一個': () => { folk[3].face('down'); glint(folk[3].p.x, 2, -0.8, '#ffffff', 16); play('star'); }, '親自堅立這城': () => { quake(0.06, 1); play('horn'); }, '記錄萬民': () => { glint(CENTRE, roll.p.y + 1.6, -4.4, '#ffe2a0', 44); play('scribble'); }, '6:生在那裡': () => { poses(folk, 'up'); play('chime'); } }, { hold: 1.2 });
  await tell(7, 7, { '歌唱的': () => { tune([0, 2, 4, 5, 7]); play('flute'); }, '跳舞的': () => { dance(folk); play('drum'); }, '我的泉源': () => { (P2() ? [-2.6, 2.6] : [-4, 0, 4]).forEach((dx, index) => { const jet = gush(CENTRE + dx, -1.9, { y: 0.8, strength: 0.6 }); later(index * 0.3, () => { jet.open(1, 1); new Actor('puddle', CENTRE + dx, -1.8, { scale: 1.2, shadow: false }); play('splash'); }); }); petals(28, CENTRE, 18); flock('dove', 6, { y: 8, z: -8 }); } }, { hold: 3, endHold: 5 }); await close(1.8);
}

export const SCENES = [foundedOnTheHolyMountain, thisOneWasBornThere];
