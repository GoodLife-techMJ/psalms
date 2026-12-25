// 詩篇第九十九篇：他坐在二基路伯上；他在雲柱中對他們說話；他本為聖
import { Actor, P2, bg, flock, glint, later, people, petals, play } from './kit.js';
import { zionAfar } from './psalmland.js';
import { poses, tune } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { goldenHall } from './temple.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function enthronedUponTheCherubim() {
  // 至聖所：兩個金基路伯，中間只有光；地動了，祭司俯伏
  goldenHall({ inner: true, ark: true, centre: CENTRE, mood: 'still', light: 0.8 }); const light = heaven(CENTRE, { z: -3.4, rest: 0.2, width: 0.9 }), priest = people([['priest', CENTRE - (P2() ? 1.2 : 2), -0.7, 'linen']])[0]; priest.face('up'); await arrive(CENTRE, '走進安靜的內殿');
  await tell(1, 1, { '萬民當戰抖': () => { play('low'); priest.face('bow'); }, '坐在二基路伯上': () => { bg(light.to(0.8, 2)); play('light'); glint(CENTRE, 2.6, -2.6, '#fff0c0', 40); }, '地當動搖': () => { quake(0.18, 2); play('rumble'); } }, { hold: 1.4 });
  const mount = await changeScene(() => { openGround({ ...SKY.glory, place: 'upland' }, { mood: 'psalm', hill: 1.1, grass: 560, flowers: 0.6, trees: [[-10, -6, 'olive'], [29, -6, 'cypress']] }); const zion = zionAfar(CENTRE + (P2() ? 0 : 1.6), -14, { y: 1, scale: P2() ? 0.56 : 0.76 }), folk = people((P2() ? [-2.4, -1.2, 0, 1.2, 2.4] : [-4, -2.6, -1.3, 0, 1.3, 2.6, 4]).map((dx, index) => [['father', 'egyptw', 'elder', 'mother', 'merchant', 'youth', 'widow'][index], CENTRE + dx, -0.8, ['ochre', 'linen', 'wool', 'teal', 'plum', 'moss', 'sack'][index]])); zion.shine(1); poses(folk, 'up'); standBy(CENTRE, { up: [4.4, 3.6] }); return { zion, folk }; });
  await tell(2, 3, { '在錫安為大': () => { mount.zion.shine(2); play('horn'); }, '大而可畏的名': () => { poses(mount.folk, 'pray'); play('low'); }, '他本為聖': () => { play('chime'); tune([0, 4, 7]); glint(CENTRE, 6, -8, '#ffffff', 40); } }, { hold: 1 });
  await tell(4, 5, { '堅立公正': () => { const scale = new Actor('scales', CENTRE, -2.4, { y: P2() ? 4.4 : 3.8, scale: 0.9, sink: 0, shadow: false, birth: 0.001 }); scale.u.uLit.value = 0.8; bg(scale.birth(0.8)); play('light'); }, '施行公平和公義': 'horn', '腳凳前下拜': () => { poses(mount.folk, 'bow'); play('low'); }, '他本為聖': () => { play('chime'); tune([2, 5, 9]); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function heSpokeInThePillarOfCloud() {
  // 會幕前，雲柱立在門口；三個求告他名的人一個接一個出現
  openGround({ ...SKY.dawn, place: 'paran' }, { mood: 'still', hill: 0.8, grass: 80, trees: [[-10, -6, 'broomtree'], [29, -6, 'rock:1']] }); new Actor('tabernacle', CENTRE + (P2() ? 1.4 : 2.6), -3.4, { scale: P2() ? 0.64 : 0.8 }); const cloud = [0, 1, 2, 3, 4, 5].map(index => { const puff = new Actor('cloud:' + (1 + index % 3), CENTRE + (P2() ? -1.2 : -1.8) + (index % 2 ? 0.16 : -0.16), -3.8 + index * 0.02, { y: 0.4 + index * 1.5, scale: 0.4 + index * 0.05, sink: 0, shadow: false, birth: 0.001 }); return puff; }), light = heaven(CENTRE - (P2() ? 1.2 : 1.8), { z: -3.9, rest: 0.001, width: 0.7 }), callers = people((P2() ? [-2.4, -0.6, 1.4] : [-3.6, -1, 1.6]).map((dx, index) => [['elder', 'priest', 'priestb'][index], CENTRE + dx, -0.8, ['wool', 'purple', 'linen'][index]])); callers.forEach(person => { person.a.mesh.visible = false; }); await arrive(CENTRE, '走到會幕前面', { up: [4.4, 3.6] });
  const appear = index => { callers[index].a.mesh.visible = true; if (index === 0) holding(callers[0], 'staff', { dx: 0.46, dy: 0, scale: 0.88 }); callers[index].face('pray'); glint(callers[index].p.x, 1.4, -0.5, '#ffe2a0', 24); play('chime'); };
  await tell(6, 6, { '有摩西和亞倫': () => { appear(0); later(0.7, () => appear(1)); }, '有撒母耳': () => appear(2), '他就應允他們': () => { play('light'); bg(light.to(0.6, 2)); play('horn'); } }, { hold: 1 });
  await tell(7, 8, { '他在雲柱中': () => { cloud.forEach((puff, index) => later(index * 0.2, () => bg(puff.birth(0.6)))); play('wind'); poses(callers, 'up'); }, '所賜給他們的律例': () => { const slab = new Actor('tablets', CENTRE - (P2() ? 1.2 : 1.8), -2.4, { y: 2.4, scale: 0.7, sink: 0, shadow: false, birth: 0.001 }); slab.u.uLit.value = 0.6; bg(slab.birth(0.8)); play('chime'); }, '赦免他們的': () => { bg(light.to(1, 2)); play('heart'); tune([0, 2, 4]); }, '報應他們': 'thunder' }, { hold: 1.2 });
  await tell(9, 9, { '在他的聖山下拜': () => { poses(callers, 'bow'); play('low'); }, '本為聖！': () => { poses(callers, 'up'); play('horn'); tune([0, 4, 7, 12]); flock('dove', 6, { y: 8, z: -8 }); petals(24, CENTRE, 18); } }, { hold: 2.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [enthronedUponTheCherubim, heSpokeInThePillarOfCloud];
