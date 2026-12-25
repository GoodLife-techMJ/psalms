// 詩篇第一百一十篇：耶和華對我主說：你坐在我的右邊；你是照著麥基洗德的等次永遠為祭司
import { Actor, P2, bg, flock, glint, later, people, petals, play } from './kit.js';
import { sunrise, way, zionAfar } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { lineOfLight } from './wonders.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function sitAtMyRightHand() {
  // 天上的寶座是空的，只有光；一道光像杖一樣從錫安伸出去；清晨，穿白衣的人像露水一樣多
  openGround({ ...SKY.night, stars: 1.4, place: 'salem' }, { mood: 'still', hill: 1, grass: 520, flowers: 0.3, trees: [[-10, -6, 'cypress'], [29, -6, 'cypress']], sun: null }); const high = P2() ? 6.4 : 5, seat = new Actor('throne', CENTRE, -9, { y: high, scale: P2() ? 0.8 : 0.96, sink: 0, shadow: false, birth: 0.001 }), step = new Actor('landmark', CENTRE, -8.8, { y: high - 0.7, scale: 0.7, sink: 0, shadow: false, birth: 0.001 }), light = heaven(CENTRE, { z: -8, rest: 0.001, width: 1.4 }), man = cast('大衛', CENTRE - (P2() ? 2 : 3), { z: -0.7 }), zion = zionAfar(CENTRE, -15, { y: 0.9, scale: P2() ? 0.44 : 0.6 }); seat.u.uLit.value = 0.4; man.face('up'); await arrive(CENTRE, '走到夜空底下', { up: [5, 4], reach: [6.6, 11.6, 10] });
  await tell(1, 2, { '（大衛的詩': 'harp', '我的右邊': () => { bg(seat.birth(1.4)); bg(light.to(0.8, 2)); play('light'); play('horn'); }, '作你的腳凳': () => { bg(step.birth(0.8)); play('thud'); }, '伸出能力的杖': () => { zion.shine(2); lineOfLight([[CENTRE, 3], [CENTRE + (P2() ? 5 : 11), 3]], { z: -7, seconds: 1.6 }); lineOfLight([[CENTRE, 3], [CENTRE - (P2() ? 5 : 11), 3]], { z: -7, seconds: 1.6 }); play('rise'); }, '你仇敵中掌權': 'drum' }, { hold: 1.2 });
  const young = people((P2() ? [-1, 0, 1, 2, 3] : [-1.8, -0.7, 0.4, 1.5, 2.6, 3.7, 4.8]).map((dx, index) => [['youth', 'maid', 'youth', 'singer', 'maid', 'youth', 'maid'][index], CENTRE + dx, -0.9 - index % 2 * 0.3, 'linen'])); young.forEach(person => { person.a.mesh.visible = false; });
  await tell(3, 3, { '掌權的日子': () => { skyTo('dawn', 3); sunrise(4); play('horn'); }, '聖潔的妝飾': () => { young.forEach((person, index) => later(index * 0.2, () => { person.a.mesh.visible = true; person.face('up'); glint(person.p.x, 1.2, -0.6, '#ffffff', 12); play('pop'); })); }, '清晨的甘露': () => { for (let i = 0; i < 30; i++) later(i * 0.06, () => glint(CENTRE + (Math.sin(i * 7.3)) * (P2() ? 4 : 9), 0.9 + i % 3 * 0.2, -0.4 - i % 4 * 0.5, '#d8f4ff', 3)); play('chime'); tune([4, 7, 9, 12]); } }, { hold: 2, endHold: 1 }); await close();
}

async function aPriestForEver() {
  // 餅和酒擺在桌上，像麥基洗德那一天；影子一般的王退後；路旁有一條小河，光照在水上
  openGround({ ...SKY.dawn, place: 'jabbok' }, { mood: 'light', hill: 0.8, grass: 460, flowers: 0.4, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const table = new Actor('goldtable', CENTRE + (P2() ? 0.2 : 0.4), -1.4, { scale: 0.7 }), light = heaven(table.p.x, { z: -2.4, rest: 0.3, width: 1 }), folk = people((P2() ? [-1.8] : [-3, -1.8]).map((dx, index) => [['father', 'mother'][index], CENTRE + dx, -0.7, ['ochre', 'teal'][index]])), rulers = shades((P2() ? [2, 3.2] : [3, 4.3, 5.6]).map((dx, index) => [['northking', 'pharaoh', 'king'][index], CENTRE + dx, -1.2, ['plum', 'dim', 'crimson'][index]])), brook = way(t => [CENTRE - 14 + t * 28, 0.8 + Math.sin(t * 8) * 0.3], { wide: 1.1, shown: 0, colour: '#3478a8', gold: '#c8f0ff' }); new Actor('bread', table.p.x - 0.4, -1.2, { y: 1.9, scale: 0.6, sink: 0, shadow: false }); new Actor('greatcup', table.p.x + 0.5, -1.2, { y: 1.8, scale: 0.3, sink: 0, shadow: false }); poses(folk, 'up'); rulers.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到擺著餅和酒的桌子前面');
  await tell(4, 4, { '起了誓': () => { play('horn'); quake(0.06, 1); }, '麥基洗德的等次': () => { bg(light.to(0.9, 2)); play('light'); glint(table.p.x, 2.4, -1, '#fff0c0', 30); }, '永遠為祭司': () => { poses(folk, 'pray'); play('heart'); tune([0, 4, 7]); } }, { hold: 1.2 });
  await tell(5, 6, { '發怒的日子': () => { skyTo('storm', 1.6); play('thunder'); }, '打傷列王': () => { tremble(rulers, 0.08); poses(rulers, 'bow'); play('low'); }, '打破仇敵': () => { bolt(CENTRE + (P2() ? 3.4 : 8), { z: -10 }); play('thunder'); rulers.forEach(person => bg(walkTo(person, CENTRE + 16, person.p.z))); play('step'); } }, { hold: 1 });
  await tell(7, 7, { '路旁的河水': () => { skyTo('morning', 2.4); bg(brook.unroll(1, 2)); bg(brook.lit(0.8, 2)); play('splash'); }, '抬起頭來': () => { sunrise(3); bg(light.to(1.1, 2)); poses(folk, 'up'); play('horn'); flock('dove', 6, { y: 8, z: -8 }); petals(20, CENTRE, 16); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [sitAtMyRightHand, aPriestForEver];
